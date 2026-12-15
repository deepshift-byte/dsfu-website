import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getMessage } from "@/lib/mailbox";
import { smtpReady } from "@/lib/mail";
import { getSetting } from "@/lib/settings";
import ComposeForm from "@/components/admin/ComposeForm";

export const metadata = { title: "Reply" };
export const dynamic = "force-dynamic";
type P = { params: Promise<{ uid: string }>; searchParams: Promise<{ folder?: string; mode?: string }> };

const emails = (s: string) => (s.match(/[^\s<>,;"]+@[^\s<>,;"]+/g) || []).map(x => x.toLowerCase());

export default async function Reply({ params, searchParams }: P) {
  await requireUser();
  const [{ uid }, sp, ready, smtp] = await Promise.all([params, searchParams, smtpReady(), getSetting("smtp")]);
  const mode = sp.mode === "all" || sp.mode === "forward" ? sp.mode : "reply";
  const data = await getMessage(sp.folder || "INBOX", Number(uid)).catch(() => null);
  if (!data) notFound();
  const m = data.msg;
  const date = new Date(m.date).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Africa/Kampala" });
  const original = (m.text || "").trim();
  const mine = new Set([smtp.user, smtp.fromEmail].filter(Boolean).map(x => x.toLowerCase()));
  const strip = (s: string) => s.replace(/^((re|fwd?|aw|tr)\s*:\s*)+/i, "");

  let to = "", cc = "", subject = "", body = "";
  if (mode === "forward") {
    subject = `Fwd: ${strip(m.subject)}`;
    body = `\n\n---------- Forwarded email ----------\nFrom: ${m.from} <${m.fromEmail}>\nDate: ${date}\nSubject: ${m.subject}\nTo: ${m.to}\n\n${original}`;
  } else {
    to = m.replyTo || m.fromEmail;
    if (mode === "all") {
      const seen = new Set([to.toLowerCase(), ...mine]);
      cc = [...emails(m.to), ...emails(m.cc)].filter(a => !seen.has(a) && (seen.add(a), true)).join(", ");
    }
    subject = /^re\s*:/i.test(m.subject) ? m.subject : `Re: ${m.subject}`;
    body = `\n\n\nOn ${date}, ${m.from || m.fromEmail} wrote:\n${original.split("\n").map(l => `> ${l}`).join("\n")}`;
  }
  const refs = [m.references, m.messageId].filter(Boolean).join(" ");
  const label = mode === "forward" ? "Forward" : mode === "all" ? "Reply to all" : "Reply";
  return (
    <>
      <div className="ad-top"><div><p><Link href={`/admin/mail/${m.uid}?folder=${encodeURIComponent(data.folder.path)}`}>Back to the email</Link></p><h1>{label}</h1><p>{m.subject}</p></div></div>
      {!ready ? <p className="note note--info" style={{ marginBottom: 16 }}>Sending is not set up yet. <Link href="/admin/settings/email">Add your SMTP details</Link> first.</p> : null}
      {mode === "forward" && m.attachments.length ? <p className="note note--info" style={{ marginBottom: 16 }}>Attachments are not forwarded. Download them from the email and send them from webmail if they are needed.</p> : null}
      <div className="ad-card" style={{ maxWidth: 820 }}>
        <ComposeForm to={to} cc={cc} subject={subject} body={body} inReplyTo={mode === "forward" ? "" : m.messageId} references={mode === "forward" ? "" : refs} disabled={!ready} />
      </div>
    </>
  );
}
