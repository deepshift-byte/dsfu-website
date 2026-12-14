import Link from "next/link";
import { db } from "@/lib/db";
import { smtpReady } from "@/lib/mail";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Dashboard" };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requireUser();
  const sp = await searchParams;
  const [unread, total, subs, mailOk, counts, recent] = await Promise.all([
    db.submission.count({ where: { read: false, archived: false, kind: { not: "newsletter" } } }),
    db.submission.count({ where: { kind: { not: "newsletter" } } }),
    db.submission.count({ where: { kind: "newsletter" } }),
    smtpReady(),
    Promise.all([db.programme.count(), db.story.count(), db.event.count(), db.post.count(), db.photo.count(), db.teamMember.count(), db.partner.count(), db.page.count()]),
    db.submission.findMany({ where: { archived: false, kind: { not: "newsletter" } }, orderBy: { createdAt: "desc" }, take: 6 }),
  ]);
  const tiles: [string, number, string, string][] = [
    ["Programmes", counts[0], "/admin/content/programmes", "sun"], ["Stories", counts[1], "/admin/content/stories", "coral"],
    ["Events", counts[2], "/admin/content/events", "sky"], ["News posts", counts[3], "/admin/content/news", "mint"],
    ["Gallery photos", counts[4], "/admin/content/photos", "pink"], ["Team members", counts[5], "/admin/content/team", "tang"],
    ["Partners", counts[6], "/admin/content/partners", "sun"], ["Pages", counts[7], "/admin/content/pages", "sky"],
  ];
  return (
    <>
      <div className="ad-top"><div><h1>Hello, {user.name.split(" ")[0]}</h1><p>Here is what is happening on the website.</p></div>
        <div className="ad-row"><Link className="ad-btn" href="/admin/content/news/new">Add news</Link><Link className="ad-btn ad-btn--line" href="/admin/content/events/new">Add an event</Link><Link className="ad-btn ad-btn--line" href="/admin/media">Upload photos</Link></div></div>
      {sp.denied ? <p className="note note--bad" style={{ marginBottom: 16 }}>Only administrators can open that page.</p> : null}
      {!mailOk ? <p className="note note--info" style={{ marginBottom: 16 }}>Email is not set up yet, so messages from the website are saved here but nobody is emailed. <Link href="/admin/settings/email">Add your SMTP details</Link> to get email notifications and send replies.</p> : null}
      <div className="ad-grid" style={{ marginBottom: 18 }}>
        <Link className="ad-tile" href="/admin/inbox?f=unread" style={{ ["--c" as string]: "var(--coral)" }}><b>{unread}</b><span>Unread messages</span></Link>
        <Link className="ad-tile" href="/admin/inbox" style={{ ["--c" as string]: "var(--blue)" }}><b>{total}</b><span>Messages in total</span></Link>
        <Link className="ad-tile" href="/admin/inbox?f=newsletter" style={{ ["--c" as string]: "var(--mint)" }}><b>{subs}</b><span>Newsletter sign-ups</span></Link>
      </div>
      <div className="ad-card">
        <div className="ad-row" style={{ justifyContent: "space-between", marginBottom: 8 }}><h2 style={{ margin: 0 }}>Latest messages</h2><Link href="/admin/inbox">Open the inbox</Link></div>
        {recent.length ? (
          <table className="ad-table" style={{ boxShadow: "none" }}><tbody>
            {recent.map(r => (
              <tr key={r.id} className={r.read ? "" : "unread"}>
                <td><Link className="ttl" href={`/admin/inbox/${r.id}`}>{r.name || r.email || "No name"}</Link><br /><span style={{ color: "var(--ink-2)", fontSize: 14 }}>{r.topic}</span></td>
                <td className="hide-s"><span className="tag">{r.kind}</span></td>
                <td style={{ textAlign: "right", color: "var(--ink-2)", fontSize: 14 }}>{r.createdAt.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</td>
              </tr>
            ))}
          </tbody></table>
        ) : <p>No messages yet. When someone fills in a form on the website it appears here.</p>}
      </div>
      <div className="ad-card">
        <h2>Website content</h2>
        <div className="ad-grid">{tiles.map(([l, n, h, c]) => <Link key={h} className="ad-tile" href={h} style={{ ["--c" as string]: `var(--${c})` }}><b>{n}</b><span>{l}</span></Link>)}</div>
      </div>
    </>
  );
}
