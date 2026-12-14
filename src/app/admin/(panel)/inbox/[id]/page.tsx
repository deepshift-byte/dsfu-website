import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { smtpReady } from "@/lib/mail";
import { getSetting } from "@/lib/settings";
import { updateSubmission } from "@/app/admin/actions";
import ComposeForm from "@/components/admin/ComposeForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";

export const metadata = { title: "Message" };

export default async function Message({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const m = await db.submission.findUnique({ where: { id }, include: { replies: { orderBy: { createdAt: "asc" } } } });
  if (!m) notFound();
  if (!m.read) await db.submission.update({ where: { id }, data: { read: true } });
  const [ready, site] = await Promise.all([smtpReady(), getSetting("site")]);
  const op = (o: string, label: string, cls = "ad-btn--line") => (
    <form action={updateSubmission}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="op" value={o} /><button className={`ad-btn ${cls} ad-btn--sm`}>{label}</button></form>
  );
  const first = m.name.split(" ")[0];
  return (
    <>
      <div className="ad-top">
        <div><p><Link href="/admin/inbox">Inbox</Link></p><h1>{m.topic || m.kind}</h1><p>From {m.name || m.email} on {m.createdAt.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" })}</p></div>
        <div className="ad-row">
          {op("unread", "Mark as unread")}
          {m.archived ? op("restore", "Move back to inbox") : op("archive", "Archive")}
          <ConfirmDelete action={updateSubmission} fields={{ id: m.id, op: "delete" }} />
        </div>
      </div>
      <div className="fm-layout">
        <div>
          <div className="ad-card"><div className="msg">{m.message || "(No message written.)"}</div></div>
          {m.replies.length ? (
            <div className="ad-card">
              <h2>Emails sent about this message</h2>
              {m.replies.map(r => (
                <div key={r.id} style={{ borderTop: "1px solid var(--line)", paddingTop: 12, marginTop: 12 }}>
                  <p style={{ fontSize: 14, color: "var(--ink-2)" }}>{r.createdAt.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })} to {r.to} <span className={`tag ${r.status === "sent" ? "tag--on" : "tag--bad"}`}>{r.status}</span></p>
                  <p style={{ fontWeight: 700 }}>{r.subject}</p>
                  <div className="msg" style={{ fontSize: 15 }}>{r.body}</div>
                  {r.error ? <p className="err" style={{ color: "#9A2B12" }}>{r.error}</p> : null}
                </div>
              ))}
            </div>
          ) : null}
          <div className="ad-card">
            <h2>Reply</h2>
            {!ready ? <p className="note note--info">Email is not set up, so replies cannot be sent yet. <Link href="/admin/settings/email">Add SMTP details</Link>, or reply by phone.</p> : null}
            {m.email ? <ComposeForm to={m.email} subject={`Re: ${m.topic || "your message"}`} body={`Dear ${first || "friend"},\n\nThank you for contacting ${site.name}.\n\n\n\nWith best wishes,\n${site.name}\n${site.phone}`} submissionId={m.id} disabled={!ready} /> : <p>This person did not leave an email address. Call or WhatsApp them on {m.phone}.</p>}
          </div>
        </div>
        <div className="fm-side">
          <div className="ad-card">
            <h2>Details</h2>
            <dl className="meta-list">
              <dt>Name</dt><dd>{m.name || "None given"}</dd>
              <dt>Email</dt><dd>{m.email ? <a href={`mailto:${m.email}`}>{m.email}</a> : "None given"}</dd>
              <dt>Phone</dt><dd>{m.phone ? <a href={`tel:${m.phone.replace(/[^+\d]/g, "")}`}>{m.phone}</a> : "None given"}</dd>
              <dt>Form</dt><dd>{m.kind}</dd>
              {m.meta && typeof m.meta === "object" ? Object.entries(m.meta as Record<string, string>).map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt>{k[0].toUpperCase() + k.slice(1)}</dt><dd>{v}</dd></div>) : null}
            </dl>
            {m.phone ? <p style={{ marginTop: 14 }}><a className="ad-btn ad-btn--soft ad-btn--sm" href={`https://wa.me/${m.phone.replace(/[^\d]/g, "")}`} target="_blank" rel="noopener">Open in WhatsApp</a></p> : null}
          </div>
        </div>
      </div>
    </>
  );
}
