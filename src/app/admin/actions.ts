"use server";
import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { createSession, destroySession, requireUser } from "@/lib/auth";
import { limited } from "@/lib/ratelimit";
import { saveImage } from "@/lib/storage";
import { encrypt } from "@/lib/crypto";
import { getSetting, setSetting, DEFAULTS, type Settings } from "@/lib/settings";
import { sendMail, verifySmtp } from "@/lib/mail";
import { testMailbox, setFlag, moveTo } from "@/lib/mailbox";
import { getResource, slugify, type Field } from "@/lib/admin/resources";

export type ActionState = { ok?: boolean; message?: string; errors?: Record<string, string> };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const model = (name: string) => (db as any)[name];
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const refresh = () => revalidatePath("/", "layout");

/* ---------- sign in ---------- */
export async function login(_p: ActionState, fd: FormData): Promise<ActionState> {
  const email = str(fd, "email").toLowerCase(), password = String(fd.get("password") || "");
  const ip = ((await headers()).get("x-forwarded-for") || "local").split(",")[0].trim();
  if (await limited(`login:${ip}`, 8, 15)) return { message: "Too many attempts. Wait 15 minutes and try again." };
  const u = await db.user.findUnique({ where: { email } });
  if (!u || !(await bcrypt.compare(password, u.passwordHash))) return { message: "That email and password do not match an account." };
  await createSession({ id: u.id, email: u.email, name: u.name, role: u.role });
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- content ---------- */
async function readField(f: Field, fd: FormData): Promise<unknown> {
  switch (f.type) {
    case "bool": return fd.get(f.name) === "on";
    case "number": return Number(fd.get(f.name) || 0) || 0;
    case "date": { const v = str(fd, f.name); return v ? new Date(v) : f.name === "publishedAt" ? new Date() : null; }
    case "image": {
      const file = fd.get(`${f.name}__file`);
      if (file instanceof File && file.size > 0) {
        const saved = await saveImage(file);
        await db.media.create({ data: { url: saved.url, name: file.name, width: saved.width, height: saved.height, size: saved.size } });
        return saved.url;
      }
      return str(fd, f.name);
    }
    case "gallery": {
      const urls = fd.getAll(f.name).map(String).filter(Boolean);
      for (const file of fd.getAll(`${f.name}__files`)) {
        if (!(file instanceof File) || file.size === 0) continue;
        const saved = await saveImage(file);
        await db.media.create({ data: { url: saved.url, name: file.name, width: saved.width, height: saved.height, size: saved.size } });
        urls.push(saved.url);
      }
      return [...new Set(urls)];
    }
    default: return str(fd, f.name);
  }
}

export async function saveItem(_p: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser();
  const res = getResource(str(fd, "_res"));
  if (!res) return { message: "Unknown content type." };
  const id = str(fd, "_id");
  const data: Record<string, unknown> = {};
  const errors: Record<string, string> = {};
  for (const f of res.fields) {
    try { data[f.name] = await readField(f, fd); }
    catch (e) { errors[f.name] = e instanceof Error ? e.message : "Upload failed."; }
    if (f.type === "slug") data[f.name] = slugify(String(data[f.name] || "") || str(fd, f.from || "title"));
    if (f.required && (data[f.name] === "" || data[f.name] === null)) errors[f.name] = `${f.label} is needed.`;
    if (f.type === "url" && data[f.name] && !/^(\/|https?:\/\/|mailto:|tel:|#)/.test(String(data[f.name]))) errors[f.name] = "Start with / for a page on this site, or https:// for another website.";
  }
  if (Object.keys(errors).length) return { message: "Some fields need attention.", errors };
  try {
    if (id) await model(res.model).update({ where: { id }, data });
    else {
      if (res.sortable && res.fields.some(f => f.name === "order") && !fd.get("order")) data.order = await model(res.model).count();
      await model(res.model).create({ data });
    }
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return { message: "Another item already uses that web address. Change it and save again.", errors: { slug: "Already in use." } };
    return { message: "Could not save. " + (e instanceof Error ? e.message.split("\n").pop() : "") };
  }
  refresh();
  redirect(`/admin/content/${res.key}?saved=1`);
}

export async function duplicateItem(fd: FormData) {
  await requireUser();
  const res = getResource(str(fd, "_res"));
  if (!res) return;
  const item = await model(res.model).findUnique({ where: { id: str(fd, "_id") } });
  if (!item) return;
  const data: Record<string, unknown> = {};
  for (const f of res.fields) data[f.name] = item[f.name];
  const t = res.fields.find(f => f.name === res.title) ? res.title : null;
  if (t && typeof data[t] === "string") data[t] = `${data[t]} (copy)`;
  if ("published" in data) data.published = false;
  if ("featured" in data) data.featured = false;
  const slugF = res.fields.find(f => f.type === "slug");
  if (slugF) data[slugF.name] = `${item[slugF.name]}-copy-${Date.now().toString(36)}`;
  if (res.fields.some(f => f.name === "order")) data.order = await model(res.model).count();
  const copy = await model(res.model).create({ data });
  refresh();
  redirect(`/admin/content/${res.key}/${copy.id}?copied=1`);
}

export async function deleteItem(fd: FormData) {
  await requireUser();
  const res = getResource(str(fd, "_res"));
  if (!res) return;
  await model(res.model).delete({ where: { id: str(fd, "_id") } });
  refresh();
  redirect(`/admin/content/${res.key}?deleted=1`);
}

export async function moveItem(fd: FormData) {
  await requireUser();
  const res = getResource(str(fd, "_res"));
  if (!res?.sortable) return;
  const items: { id: string }[] = await model(res.model).findMany({ orderBy: res.orderBy, select: { id: true } });
  const i = items.findIndex(x => x.id === str(fd, "_id"));
  const j = i + (str(fd, "dir") === "up" ? -1 : 1);
  if (i < 0 || j < 0 || j >= items.length) return;
  [items[i], items[j]] = [items[j], items[i]];
  await db.$transaction(items.map((x, k) => model(res.model).update({ where: { id: x.id }, data: { order: k } })));
  refresh();
}

export async function togglePublished(fd: FormData) {
  await requireUser();
  const res = getResource(str(fd, "_res"));
  const field = str(fd, "field");
  if (!res || !res.fields.some(f => f.name === field && f.type === "bool")) return;
  const id = str(fd, "_id");
  const cur = await model(res.model).findUnique({ where: { id } });
  await model(res.model).update({ where: { id }, data: { [field]: !cur[field] } });
  refresh();
}

/* ---------- media ---------- */
export async function uploadMedia(_p: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser();
  const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) return { message: "Choose one or more photos first." };
  const toGallery = fd.get("gallery") === "on", category = str(fd, "category") || "families";
  let n = 0; const failed: string[] = [];
  for (const file of files) {
    try {
      const s = await saveImage(file);
      await db.media.create({ data: { url: s.url, name: file.name, width: s.width, height: s.height, size: s.size } });
      if (toGallery) await db.photo.create({ data: { image: s.url, caption: "", category, order: 999 } });
      n++;
    } catch { failed.push(file.name); }
  }
  refresh();
  return { ok: n > 0, message: `${n} photo${n === 1 ? "" : "s"} uploaded${toGallery ? " and added to the gallery" : ""}.${failed.length ? ` Could not upload: ${failed.join(", ")}.` : ""}` };
}

export async function deleteMedia(fd: FormData) {
  await requireUser();
  await db.media.delete({ where: { id: str(fd, "id") } });
  revalidatePath("/admin/media");
}

/* ---------- settings ---------- */
type SettingsKey = keyof Settings;
export async function saveSettings(_p: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser();
  const key = str(fd, "_key") as SettingsKey;
  if (!(key in DEFAULTS) || key === "smtp") return { message: "Unknown settings section." };
  if (key === "nav" || key === "footer") {
    try {
      const value = JSON.parse(str(fd, "json"));
      if (key === "nav" && !Array.isArray(value)) throw new Error();
      await setSetting(key, value);
    } catch { return { message: "Could not read the menu. Reload the page and try again." }; }
  } else {
    const cur = (await getSetting(key)) as Record<string, unknown>;
    const next: Record<string, unknown> = { ...cur };
    for (const [k, v] of Object.entries(DEFAULTS[key] as Record<string, unknown>)) {
      if (!fd.has(k) && typeof v !== "boolean") continue;
      if (typeof v === "boolean") next[k] = fd.get(k) === "on";
      else if (typeof v === "number") next[k] = Number(fd.get(k)) || 0;
      else if (Array.isArray(v)) next[k] = str(fd, k).split("\n").map(s => s.trim()).filter(Boolean).map(s => (typeof v[0] === "number" ? Number(s.replace(/[^\d.]/g, "")) : s)).filter(x => x !== 0);
      else next[k] = str(fd, k);
      const file = fd.get(`${k}__file`);
      if (file instanceof File && file.size > 0) {
        const s = await saveImage(file);
        await db.media.create({ data: { url: s.url, name: file.name, width: s.width, height: s.height, size: s.size } });
        next[k] = s.url;
      }
    }
    await setSetting(key, next as never);
  }
  refresh();
  return { ok: true, message: "Saved. The website now shows your changes." };
}

export async function saveSmtp(_p: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("admin");
  const cur = await getSetting("smtp");
  const pass = String(fd.get("password") || "");
  const next = {
    host: str(fd, "host"), port: Number(fd.get("port")) || 587, secure: fd.get("secure") === "on", user: str(fd, "user"),
    passwordEnc: pass ? encrypt(pass) : fd.get("clearPassword") === "on" ? "" : cur.passwordEnc,
    fromName: str(fd, "fromName"), fromEmail: str(fd, "fromEmail"), notifyTo: str(fd, "notifyTo"),
    imapHost: str(fd, "imapHost"), imapPort: Number(fd.get("imapPort")) || 993,
  };
  await setSetting("smtp", next);
  if (fd.get("_test") === "2") {
    try { const r = await testMailbox(); return { ok: true, message: `Saved. The mailbox is connected: ${r.messages} emails in the inbox, ${r.unseen} unread.` }; }
    catch (e) { return { ok: false, message: `Saved, but the mailbox refused the connection: ${e instanceof Error ? e.message : e}` }; }
  }
  if (fd.get("_test") === "1") {
    try { await verifySmtp(); } catch (e) { return { ok: false, message: `Saved, but the mail server refused the connection: ${e instanceof Error ? e.message : e}` }; }
    const u = await requireUser();
    const r = await sendMail({ to: next.notifyTo || u.email, subject: "Test email from your website", text: "This is a test from the Down Syndrome Foundation Uganda website admin. Email is working.", sentBy: u.email });
    return r.ok ? { ok: true, message: `Saved. A test email was sent to ${next.notifyTo || u.email}.` } : { ok: false, message: `Saved, but sending failed: ${r.error}` };
  }
  return { ok: true, message: "Email settings saved." };
}

/* ---------- mailbox (info@ over IMAP) ---------- */
export async function mailboxAction(fd: FormData) {
  await requireUser();
  const folder = str(fd, "folder"), uid = Number(fd.get("uid")), op = str(fd, "op");
  const back = `/admin/mail?folder=${encodeURIComponent(folder)}`;
  if (op === "seen" || op === "unseen" || op === "flag" || op === "unflag") {
    await setFlag(folder, uid, op);
    if (op === "unseen") redirect(back);
    revalidatePath("/admin/mail", "layout");
    return;
  }
  if (op === "trash" || op === "archive" || op === "inbox") {
    await moveTo(folder, uid, op);
    redirect(`${back}&moved=${op}`);
  }
}

/* ---------- inbox ---------- */
export async function replyTo(_p: ActionState, fd: FormData): Promise<ActionState> {
  const u = await requireUser();
  const to = str(fd, "to"), cc = str(fd, "cc"), subject = str(fd, "subject"), body = str(fd, "body"), submissionId = str(fd, "submissionId") || undefined;
  const okAddr = (x: string) => x.split(",").map(a => a.trim()).filter(Boolean).every(a => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(a) || /<[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>$/.test(a));
  if (!to || !okAddr(to)) return { message: "Enter a valid email address to send to. Separate several with commas." };
  if (cc && !okAddr(cc)) return { message: "Check the Copy to addresses. Separate several with commas." };
  if (!subject || !body) return { message: "Write a subject and a message." };
  const r = await sendMail({ to, cc: cc || undefined, subject, text: body, submissionId, sentBy: u.email, inReplyTo: str(fd, "inReplyTo") || undefined, references: str(fd, "references") || undefined });
  revalidatePath("/admin", "layout");
  return r.ok ? { ok: true, message: `Sent to ${to}.` } : { message: `Not sent: ${r.error}` };
}

export async function updateSubmission(fd: FormData) {
  await requireUser();
  const id = str(fd, "id"), op = str(fd, "op");
  if (op === "delete") { await db.submission.delete({ where: { id } }); revalidatePath("/admin", "layout"); redirect("/admin/inbox?deleted=1"); }
  const data = op === "read" ? { read: true } : op === "unread" ? { read: false } : op === "archive" ? { archived: true } : op === "restore" ? { archived: false } : null;
  if (data) await db.submission.update({ where: { id }, data });
  revalidatePath("/admin", "layout");
}

export async function markAllRead() {
  await requireUser();
  await db.submission.updateMany({ where: { read: false }, data: { read: true } });
  revalidatePath("/admin", "layout");
}

/* ---------- users ---------- */
export async function createUser(_p: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("admin");
  const email = str(fd, "email").toLowerCase(), name = str(fd, "name"), password = String(fd.get("password") || ""), role = str(fd, "role") === "admin" ? "admin" : "editor";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { message: "Enter a name and a valid email." };
  if (password.length < 10) return { message: "Use a password of at least 10 characters." };
  if (await db.user.findUnique({ where: { email } })) return { message: "Someone already uses that email." };
  await db.user.create({ data: { email, name, role, passwordHash: await bcrypt.hash(password, 12) } });
  revalidatePath("/admin/users");
  return { ok: true, message: `${name} can now sign in.` };
}

export async function deleteUser(fd: FormData) {
  const me = await requireUser("admin");
  const id = str(fd, "id");
  if (id === me.id) return;
  if ((await db.user.count({ where: { role: "admin" } })) <= 1 && (await db.user.findUnique({ where: { id } }))?.role === "admin") return;
  await db.user.delete({ where: { id } });
  revalidatePath("/admin/users");
}

export async function changePassword(_p: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser();
  const u = await db.user.findUnique({ where: { id: me.id } });
  if (!u || !(await bcrypt.compare(String(fd.get("current") || ""), u.passwordHash))) return { message: "Your current password is not right." };
  const next = String(fd.get("next") || "");
  if (next.length < 10) return { message: "Use a new password of at least 10 characters." };
  await db.user.update({ where: { id: u.id }, data: { passwordHash: await bcrypt.hash(next, 12), name: str(fd, "name") || u.name } });
  return { ok: true, message: "Password changed." };
}
