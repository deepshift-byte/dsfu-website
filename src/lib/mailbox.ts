import "server-only";
import { ImapFlow, type ListResponse } from "imapflow";
import { simpleParser, type AddressObject } from "mailparser";
import { decrypt } from "./crypto";
import { getSetting } from "./settings";

// Reads the info@ mailbox over IMAP. Every call opens one connection and closes it again:
// nothing runs in the background, which keeps the app inside the host's thread limit.

export type Folder = { path: string; name: string; role: "inbox" | "sent" | "drafts" | "trash" | "junk" | "archive" | "other"; unseen?: number };
export type Summary = { uid: number; from: string; fromEmail: string; to: string; subject: string; date: string; seen: boolean; flagged: boolean; hasAttachments: boolean };
export type Attachment = { index: number; filename: string; contentType: string; size: number };
export type FullMessage = Summary & { cc: string; replyTo: string; messageId: string; references: string; text: string; html: string; attachments: Attachment[] };

export async function mailboxReady() {
  const s = await getSetting("smtp");
  return Boolean((s.imapHost || s.host) && s.user && s.passwordEnc);
}

async function connect() {
  const s = await getSetting("smtp");
  const host = s.imapHost || s.host;
  if (!host || !s.user || !s.passwordEnc) throw new Error("The mailbox is not connected yet. Fill in the email settings, including the username and password.");
  const port = Number(s.imapPort) || 993;
  const client = new ImapFlow({
    host, port, secure: port === 993, auth: { user: s.user, pass: decrypt(s.passwordEnc) },
    logger: false, emitLogs: false, connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 60000,
    tls: { servername: host },
  });
  client.on("error", () => {});
  await client.connect();
  return client;
}

async function withClient<T>(fn: (c: ImapFlow) => Promise<T>): Promise<T> {
  const c = await connect();
  try { return await fn(c); } finally { await c.logout().catch(() => c.close()); }
}

function roleOf(f: ListResponse): Folder["role"] {
  const u = (f.specialUse || "").toLowerCase();
  const n = f.path.toLowerCase();
  if (n === "inbox") return "inbox";
  if (u === "\\sent" || /^(inbox\.)?sent( items| messages)?$/.test(n)) return "sent";
  if (u === "\\drafts" || /^(inbox\.)?drafts$/.test(n)) return "drafts";
  if (u === "\\trash" || /^(inbox\.)?(trash|deleted( items| messages)?)$/.test(n)) return "trash";
  if (u === "\\junk" || /^(inbox\.)?(junk|spam)$/.test(n)) return "junk";
  if (u === "\\archive" || /^(inbox\.)?archive$/.test(n)) return "archive";
  return "other";
}

const LABEL: Record<Folder["role"], string> = { inbox: "Inbox", sent: "Sent", drafts: "Drafts", trash: "Bin", junk: "Spam", archive: "Archive", other: "" };
const ORDER: Folder["role"][] = ["inbox", "sent", "drafts", "archive", "junk", "trash", "other"];

async function folders(c: ImapFlow): Promise<Folder[]> {
  const list = await c.list({ statusQuery: { unseen: true } });
  const out: Folder[] = list
    .filter(f => !f.flags?.has("\\Noselect"))
    .map(f => { const role = roleOf(f); return { path: f.path, name: LABEL[role] || f.name, role, unseen: f.status?.unseen }; });
  // Two folders with the same label (a mailbox can have both "Junk" and "INBOX.spam"): show their own names instead.
  const dup = new Set(out.map(f => f.name).filter((n, i, a) => a.indexOf(n) !== i));
  for (const f of out) {
    if (dup.has(f.name)) { const own = list.find(l => l.path === f.path)?.name || f.path; f.name = own.charAt(0).toUpperCase() + own.slice(1); }
  }
  return out
    .sort((a, b) => ORDER.indexOf(a.role) - ORDER.indexOf(b.role) || a.name.localeCompare(b.name));
}

// New folders go where this mailbox keeps its standard ones (top level, or under "INBOX.").
const prefixed = (all: Folder[]) => {
  const std = all.find(f => f.role === "sent" || f.role === "trash" || f.role === "drafts");
  return std ? std.path.startsWith("INBOX.") : all.some(f => f.path.startsWith("INBOX."));
};

const addr = (a?: AddressObject | AddressObject[]) => (Array.isArray(a) ? a.map(x => x.text).join(", ") : a?.text || "");
const envName = (l?: { name?: string; address?: string }[]) => (l || []).map(x => x.name || x.address || "").join(", ");

export async function listMessages(path: string, page: number, q: string) {
  const size = 30;
  return withClient(async c => {
    const all = await folders(c);
    const folder = all.find(f => f.path === path) || all[0];
    const lock = await c.getMailboxLock(folder.path, { readOnly: true });
    try {
      let uids: number[];
      if (q) uids = ((await c.search({ or: [{ subject: q }, { from: q }, { to: q }, { body: q }] }, { uid: true })) || []) as number[];
      else uids = ((await c.search({ all: true }, { uid: true })) || []) as number[];
      uids.sort((a, b) => b - a);
      const total = uids.length;
      const pick = uids.slice((page - 1) * size, page * size);
      const rows: Summary[] = [];
      if (pick.length) {
        for await (const m of c.fetch(pick.join(","), { uid: true, envelope: true, flags: true, bodyStructure: true, internalDate: true }, { uid: true })) {
          const e = m.envelope;
          const hasAtt = JSON.stringify(m.bodyStructure || {}).includes('"disposition":"attachment"');
          rows.push({
            uid: m.uid, from: envName(e?.from), fromEmail: e?.from?.[0]?.address || "", to: envName(e?.to),
            subject: e?.subject || "(no subject)", date: (e?.date || m.internalDate || new Date(0)).toString(),
            seen: m.flags?.has("\\Seen") || false, flagged: m.flags?.has("\\Flagged") || false, hasAttachments: hasAtt,
          });
        }
      }
      rows.sort((a, b) => b.uid - a.uid);
      return { folders: all, folder, rows, total, page, pages: Math.max(1, Math.ceil(total / size)) };
    } finally { lock.release(); }
  });
}

async function parsed(c: ImapFlow, uid: number) {
  const m = await c.fetchOne(String(uid), { uid: true, source: true, flags: true }, { uid: true });
  if (!m || !m.source) return null;
  return { mail: await simpleParser(m.source), flags: m.flags };
}

export async function getMessage(path: string, uid: number): Promise<{ msg: FullMessage; folders: Folder[]; folder: Folder } | null> {
  return withClient(async c => {
    const all = await folders(c);
    const folder = all.find(f => f.path === path);
    if (!folder) return null;
    const lock = await c.getMailboxLock(folder.path);
    try {
      const p = await parsed(c, uid);
      if (!p) return null;
      const { mail, flags } = p;
      if (!flags?.has("\\Seen")) await c.messageFlagsAdd(String(uid), ["\\Seen"], { uid: true });
      const from = Array.isArray(mail.from) ? mail.from[0] : mail.from;
      const refs = Array.isArray(mail.references) ? mail.references.join(" ") : mail.references || "";
      return {
        folders: all, folder,
        msg: {
          uid, from: from?.value?.[0]?.name || from?.value?.[0]?.address || "", fromEmail: from?.value?.[0]?.address || "",
          to: addr(mail.to), cc: addr(mail.cc), replyTo: mail.replyTo?.value?.[0]?.address || "",
          subject: mail.subject || "(no subject)", date: (mail.date || new Date()).toString(),
          seen: true, flagged: flags?.has("\\Flagged") || false,
          messageId: mail.messageId || "", references: refs,
          text: mail.text || "", html: typeof mail.html === "string" ? mail.html : "",
          hasAttachments: mail.attachments.length > 0,
          attachments: mail.attachments.map((a, index) => ({ index, filename: a.filename || `attachment-${index + 1}`, contentType: a.contentType, size: a.size })),
        },
      };
    } finally { lock.release(); }
  });
}

export async function getAttachment(path: string, uid: number, index: number) {
  return withClient(async c => {
    const lock = await c.getMailboxLock(path, { readOnly: true });
    try {
      const p = await parsed(c, uid);
      const a = p?.mail.attachments[index];
      return a ? { filename: a.filename || `attachment-${index + 1}`, contentType: a.contentType || "application/octet-stream", content: a.content } : null;
    } finally { lock.release(); }
  });
}

export async function setFlag(path: string, uid: number, op: "seen" | "unseen" | "flag" | "unflag") {
  return withClient(async c => {
    const lock = await c.getMailboxLock(path);
    try {
      const flag = op === "seen" || op === "unseen" ? "\\Seen" : "\\Flagged";
      if (op === "seen" || op === "flag") await c.messageFlagsAdd(String(uid), [flag], { uid: true });
      else await c.messageFlagsRemove(String(uid), [flag], { uid: true });
    } finally { lock.release(); }
  });
}

// Moves a message to another folder (the bin, the archive, back to the inbox). Never deletes for good.
export async function moveTo(path: string, uid: number, role: Folder["role"]) {
  return withClient(async c => {
    const all = await folders(c);
    let target = all.find(f => f.role === role);
    if (!target && (role === "trash" || role === "archive")) {
      const name = role === "trash" ? "Trash" : "Archive";
      const base = prefixed(all) ? `INBOX.${name}` : name;
      await c.mailboxCreate(base).catch(() => {});
      target = { path: base, name, role };
    }
    if (!target) throw new Error("That folder does not exist in this mailbox.");
    const lock = await c.getMailboxLock(path);
    try { await c.messageMove(String(uid), target.path, { uid: true }); } finally { lock.release(); }
    return target;
  });
}

// Keeps a copy of an email sent from the admin in the mailbox's Sent folder, so webmail shows it too.
export async function saveToSent(raw: Buffer) {
  if (!(await mailboxReady())) return;
  await withClient(async c => {
    const all = await folders(c);
    let sent = all.find(f => f.role === "sent");
    if (!sent) {
      const base = prefixed(all) ? "INBOX.Sent" : "Sent";
      await c.mailboxCreate(base).catch(() => {});
      sent = { path: base, name: "Sent", role: "sent" };
    }
    await c.append(sent.path, raw, ["\\Seen"]);
  });
}

export async function testMailbox() {
  return withClient(async c => {
    const s = await c.status("INBOX", { messages: true, unseen: true });
    return { messages: (s && s.messages) || 0, unseen: (s && s.unseen) || 0 };
  });
}

export async function unseenCount() {
  return withClient(async c => { const s = await c.status("INBOX", { unseen: true }); return (s && s.unseen) || 0; });
}
