import "server-only";
import nodemailer from "nodemailer";
import MailComposer from "nodemailer/lib/mail-composer";
import { saveToSent } from "./mailbox";
import { db } from "./db";
import { decrypt } from "./crypto";
import { getSetting } from "./settings";

export async function smtpReady() {
  const s = await getSetting("smtp");
  return Boolean(s.host && s.fromEmail);
}

async function transport() {
  const s = await getSetting("smtp");
  if (!s.host || !s.fromEmail) throw new Error("Email is not set up yet. Add your SMTP details in Settings, Email.");
  const t = nodemailer.createTransport({
    host: s.host, port: Number(s.port) || 587, secure: Boolean(s.secure),
    auth: s.user ? { user: s.user, pass: decrypt(s.passwordEnc) } : undefined,
  });
  return { t, from: `"${s.fromName.replace(/"/g, "")}" <${s.fromEmail}>`, s };
}

const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function sendMail(opts: { to: string; cc?: string; subject: string; text: string; replyTo?: string; submissionId?: string; sentBy?: string; inReplyTo?: string; references?: string }) {
  try {
    const { t, from } = await transport();
    const mail = { from, to: opts.to, cc: opts.cc, subject: opts.subject, text: opts.text, replyTo: opts.replyTo,
      inReplyTo: opts.inReplyTo, references: opts.references,
      html: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#12204A">${esc(opts.text).replace(/\n/g, "<br>")}</div>` };
    const info = await t.sendMail(mail);
    // Keep a copy in the mailbox's Sent folder (people's own emails only, not system notifications).
    if (opts.sentBy !== "system") {
      try { await saveToSent(await new MailComposer({ ...mail, messageId: info.messageId, date: new Date() }).compile().build()); } catch { /* the email was still sent */ }
    }
    await db.emailLog.create({ data: { to: opts.cc ? `${opts.to}, ${opts.cc}` : opts.to, subject: opts.subject, body: opts.text, status: "sent", submissionId: opts.submissionId, sentBy: opts.sentBy || "" } });
    return { ok: true as const };
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    await db.emailLog.create({ data: { to: opts.cc ? `${opts.to}, ${opts.cc}` : opts.to, subject: opts.subject, body: opts.text, status: "failed", error, submissionId: opts.submissionId, sentBy: opts.sentBy || "" } });
    return { ok: false as const, error };
  }
}

export async function verifySmtp() {
  const { t } = await transport();
  await t.verify();
}

// Tells the team about a new website message. Silent when SMTP is not configured.
export async function notifyTeam(sub: { id: string; kind: string; name: string; email: string; phone: string; topic: string; message: string }) {
  if (!(await smtpReady())) return;
  const s = await getSetting("smtp");
  const to = s.notifyTo || s.fromEmail;
  const lines = [`New ${sub.kind} message from the website.`, "", `Name: ${sub.name}`, `Email: ${sub.email}`, `Phone: ${sub.phone}`, `Topic: ${sub.topic}`, "", sub.message, "", `Open it in the admin: ${process.env.SITE_URL || ""}/admin/inbox/${sub.id}`];
  await sendMail({ to, subject: `Website: ${sub.topic || sub.kind} from ${sub.name || sub.email}`, text: lines.join("\n"), replyTo: sub.email || undefined, submissionId: sub.id, sentBy: "system" });
}
