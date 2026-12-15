import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { listMessages, mailboxReady } from "@/lib/mailbox";
import { getSetting } from "@/lib/settings";

export const metadata = { title: "Email inbox" };
export const dynamic = "force-dynamic";
type P = { searchParams: Promise<{ folder?: string; page?: string; q?: string; moved?: string }> };

const MOVED: Record<string, string> = { trash: "Moved to the bin.", archive: "Moved to the archive.", inbox: "Moved back to the inbox." };
const when = (d: string) => {
  const t = new Date(d), now = new Date();
  const same = t.toLocaleDateString("en-GB", { timeZone: "Africa/Kampala" }) === now.toLocaleDateString("en-GB", { timeZone: "Africa/Kampala" });
  return t.toLocaleString("en-GB", same ? { timeStyle: "short", timeZone: "Africa/Kampala" } : { day: "numeric", month: "short", year: t.getFullYear() === now.getFullYear() ? undefined : "numeric", timeZone: "Africa/Kampala" });
};

export default async function Mail({ searchParams }: P) {
  await requireUser();
  const sp = await searchParams;
  const smtp = await getSetting("smtp");
  const head = (
    <div className="ad-top">
      <div><h1>Email inbox</h1><p>The {smtp.user || "info@"} mailbox, the same emails you see in webmail.</p></div>
      <div className="ad-row"><Link className="ad-btn" href="/admin/compose">Write an email</Link></div>
    </div>
  );
  if (!(await mailboxReady())) {
    return <>{head}<p className="note note--info">The mailbox is not connected yet. <Link href="/admin/settings/email">Fill in the email settings</Link>, including the username and password.</p></>;
  }
  const page = Math.max(1, Number(sp.page) || 1), q = (sp.q || "").trim().slice(0, 100);
  let data: Awaited<ReturnType<typeof listMessages>>;
  try {
    data = await listMessages(sp.folder || "INBOX", page, q);
  } catch (e) {
    return <>{head}<p className="note note--bad">Could not open the mailbox: {e instanceof Error ? e.message : String(e)}. Check the <Link href="/admin/settings/email">email settings</Link>, then reload this page.</p></>;
  }
  const { folders, folder, rows, total, pages } = data;
  const link = (o: { folder?: string; page?: number; q?: string }) => {
    const u = new URLSearchParams();
    const f = o.folder ?? folder.path; if (f !== "INBOX") u.set("folder", f);
    if (o.page && o.page > 1) u.set("page", String(o.page));
    if (o.q) u.set("q", o.q);
    const s = u.toString(); return `/admin/mail${s ? `?${s}` : ""}`;
  };
  const isSent = folder.role === "sent" || folder.role === "drafts";
  return (
    <>
      {head}
      {sp.moved && MOVED[sp.moved] ? <p className="note note--ok" style={{ marginBottom: 14 }}>{MOVED[sp.moved]}</p> : null}
      <nav className="tabs" aria-label="Folders">
        {folders.map(f => <Link key={f.path} href={link({ folder: f.path })} aria-current={f.path === folder.path ? "page" : undefined}>{f.name}{f.unseen && f.role !== "trash" && f.role !== "junk" ? ` (${f.unseen})` : ""}</Link>)}
      </nav>
      <form className="ad-row" style={{ marginBottom: 14 }} role="search">
        {folder.path !== "INBOX" ? <input type="hidden" name="folder" value={folder.path} /> : null}
        <input name="q" defaultValue={q} placeholder="Search by sender, subject or words" aria-label="Search emails" style={{ font: "inherit", padding: "10px 12px", border: "2px solid var(--line)", borderRadius: 10, minHeight: 44, minWidth: 280 }} />
        <button className="ad-btn ad-btn--line">Search</button>
        {q ? <Link href={link({ q: "" })}>Clear search</Link> : null}
      </form>
      {rows.length ? (
        <table className="ad-table">
          <thead><tr><th>{isSent ? "To" : "From"}</th><th className="hide-s">Subject</th><th style={{ textAlign: "right" }}>Date</th></tr></thead>
          <tbody>
            {rows.map(r => {
              const href = `/admin/mail/${r.uid}?folder=${encodeURIComponent(folder.path)}`;
              return (
                <tr key={r.uid} className={r.seen ? "" : "unread"}>
                  <td><Link className="ttl" href={href}>{(isSent ? r.to : r.from) || r.fromEmail || "Unknown"}</Link><span className="show-s" style={{ display: "block", fontSize: 14, color: "var(--ink-2)" }}>{r.subject}</span></td>
                  <td className="hide-s"><Link href={href} style={{ color: "inherit", textDecoration: "none", fontWeight: r.seen ? 400 : 700 }}>{r.subject}</Link>{r.hasAttachments ? <span className="tag" style={{ marginLeft: 8 }}>Attachment</span> : null}{r.flagged ? <span className="tag tag--warn" style={{ marginLeft: 8 }}>Starred</span> : null}</td>
                  <td style={{ textAlign: "right", color: "var(--ink-2)", fontSize: 14, whiteSpace: "nowrap" }}>{when(r.date)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : <div className="ad-card"><p>{q ? "No emails match that search." : "No emails in this folder."}</p></div>}
      {pages > 1 ? (
        <div className="ad-row" style={{ marginTop: 16, justifyContent: "space-between" }}>
          <span style={{ color: "var(--ink-2)" }}>Page {page} of {pages}, {total} emails</span>
          <span className="ad-row">
            {page > 1 ? <Link className="ad-btn ad-btn--line ad-btn--sm" href={link({ page: page - 1, q })}>Newer</Link> : null}
            {page < pages ? <Link className="ad-btn ad-btn--line ad-btn--sm" href={link({ page: page + 1, q })}>Older</Link> : null}
          </span>
        </div>
      ) : null}
    </>
  );
}
