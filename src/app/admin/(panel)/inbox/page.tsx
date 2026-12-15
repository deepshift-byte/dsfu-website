import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { markAllRead } from "@/app/admin/actions";

export const metadata = { title: "Inbox" };
type P = { searchParams: Promise<{ f?: string; q?: string; deleted?: string }> };
const FILTERS: [string, string][] = [["", "All messages"], ["unread", "Unread"], ["contact", "Contact"], ["volunteer", "Volunteers"], ["partner", "Partners"], ["donate", "Donation pledges"], ["newsletter", "Newsletter sign-ups"], ["archived", "Archived"]];

export default async function Inbox({ searchParams }: P) {
  await requireUser();
  const { f = "", q = "", deleted } = await searchParams;
  const where: Record<string, unknown> = f === "archived" ? { archived: true } : { archived: false };
  if (f === "unread") where.read = false;
  else if (["contact", "volunteer", "partner", "donate", "newsletter"].includes(f)) where.kind = f;
  if (!f || f === "unread") where.kind = { not: "newsletter" };
  if (q) where.OR = ["name", "email", "phone", "message", "topic"].map(k => ({ [k]: { contains: q } }));
  const rows = await db.submission.findMany({ where, orderBy: { createdAt: "desc" }, take: 300 });
  return (
    <>
      <div className="ad-top">
        <div><h1>Website messages</h1><p>Everything people send through the website forms. Emails sent to info@ are under Email inbox. New messages are also emailed to you once email is set up.</p></div>
        <div className="ad-row"><Link className="ad-btn" href="/admin/compose">Write an email</Link><a className="ad-btn ad-btn--line" href={`/admin/export${f ? `?f=${f}` : ""}`} download>{f === "newsletter" ? "Download email list" : "Download as spreadsheet"}</a><form action={markAllRead}><button className="ad-btn ad-btn--line">Mark all as read</button></form></div>
      </div>
      {deleted ? <p className="note note--ok" style={{ marginBottom: 14 }}>Message deleted.</p> : null}
      <nav className="tabs" aria-label="Filter messages">{FILTERS.map(([k, l]) => <Link key={k} href={k ? `/admin/inbox?f=${k}` : "/admin/inbox"} aria-current={f === k ? "page" : undefined}>{l}</Link>)}</nav>
      <form className="ad-row" style={{ marginBottom: 14 }} role="search">
        {f ? <input type="hidden" name="f" value={f} /> : null}
        <input name="q" defaultValue={q} placeholder="Search by name, email or words" aria-label="Search messages" style={{ font: "inherit", padding: "10px 12px", border: "2px solid var(--line)", borderRadius: 10, minHeight: 44, minWidth: 280 }} />
        <button className="ad-btn ad-btn--line">Search</button>
      </form>
      {rows.length ? (
        <table className="ad-table">
          <thead><tr><th>From</th><th className="hide-s">About</th><th className="hide-s">Type</th><th style={{ textAlign: "right" }}>Received</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className={r.read ? "" : "unread"}>
                <td><Link className="ttl" href={`/admin/inbox/${r.id}`}>{r.name || r.email || r.phone || "No name"}</Link><br /><span style={{ color: "var(--ink-2)", fontSize: 14 }}>{r.email}{r.email && r.phone ? ", " : ""}{r.phone}</span></td>
                <td className="hide-s"><b style={{ fontSize: 15 }}>{r.topic}</b><br /><span style={{ color: "var(--ink-2)", fontSize: 14 }}>{r.message.slice(0, 90)}{r.message.length > 90 ? "…" : ""}</span></td>
                <td className="hide-s"><span className="tag">{r.kind}</span></td>
                <td style={{ textAlign: "right", color: "var(--ink-2)", fontSize: 14, whiteSpace: "nowrap" }}>{r.createdAt.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <div className="ad-card"><p>No messages here.</p></div>}
    </>
  );
}
