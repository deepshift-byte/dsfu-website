import Link from "next/link";
import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import { requireUser } from "@/lib/auth";
import { getMessage } from "@/lib/mailbox";
import { mailboxAction } from "@/app/admin/actions";

export const metadata = { title: "Email" };
export const dynamic = "force-dynamic";
type P = { params: Promise<{ uid: string }>; searchParams: Promise<{ folder?: string }> };

const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

function safeHtml(html: string) {
  const clean = sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "center", "font", "span", "div", "table", "thead", "tbody", "tfoot", "tr", "td", "th", "colgroup", "col", "u", "s", "small", "big", "hr"]),
    allowedAttributes: { "*": ["style", "align", "valign", "width", "height", "bgcolor", "color", "border", "cellpadding", "cellspacing", "colspan", "rowspan", "dir", "lang", "class"], a: ["href", "name", "title"], img: ["src", "alt", "width", "height", "style"], font: ["face", "size", "color"] },
    allowedSchemes: ["http", "https", "mailto", "tel", "data"],
    allowedSchemesByTag: { img: ["http", "https", "data"] },
    allowVulnerableTags: false,
  });
  return `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>body{font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#12204A;margin:16px;overflow-wrap:anywhere}img{max-width:100%;height:auto}</style></head><body>${clean}</body></html>`;
}

export default async function MailMessage({ params, searchParams }: P) {
  await requireUser();
  const [{ uid }, sp] = await Promise.all([params, searchParams]);
  const folderPath = sp.folder || "INBOX";
  let data: Awaited<ReturnType<typeof getMessage>>;
  try {
    data = await getMessage(folderPath, Number(uid));
  } catch (e) {
    return <><div className="ad-top"><div><p><Link href="/admin/mail">Email inbox</Link></p><h1>Email</h1></div></div><p className="note note--bad">Could not open this email: {e instanceof Error ? e.message : String(e)}</p></>;
  }
  if (!data) notFound();
  const { msg: m, folder } = data;
  const back = `/admin/mail${folder.path !== "INBOX" ? `?folder=${encodeURIComponent(folder.path)}` : ""}`;
  const q = `folder=${encodeURIComponent(folder.path)}`;
  const op = (o: string, label: string, cls = "ad-btn--line") => (
    <form action={mailboxAction}><input type="hidden" name="folder" value={folder.path} /><input type="hidden" name="uid" value={m.uid} /><input type="hidden" name="op" value={o} /><button className={`ad-btn ${cls} ad-btn--sm`}>{label}</button></form>
  );
  const date = new Date(m.date).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Africa/Kampala" });
  return (
    <>
      <div className="ad-top">
        <div><p><Link href={back}>{folder.name}</Link></p><h1 style={{ overflowWrap: "anywhere" }}>{m.subject}</h1><p>From {m.from}{m.fromEmail && m.from !== m.fromEmail ? ` (${m.fromEmail})` : ""} on {date}</p></div>
        <div className="ad-row">
          <Link className="ad-btn ad-btn--sm" href={`/admin/mail/${m.uid}/reply?${q}`}>Reply</Link>
          <Link className="ad-btn ad-btn--line ad-btn--sm" href={`/admin/mail/${m.uid}/reply?${q}&mode=all`}>Reply to all</Link>
          <Link className="ad-btn ad-btn--line ad-btn--sm" href={`/admin/mail/${m.uid}/reply?${q}&mode=forward`}>Forward</Link>
        </div>
      </div>
      <div className="fm-layout">
        <div>
          <div className="ad-card" style={{ padding: 8 }}>
            {m.html ? <iframe className="mail-frame" title="Email content" sandbox="allow-popups allow-popups-to-escape-sandbox" srcDoc={safeHtml(m.html)} /> : <div className="msg">{m.text || "(This email has no text.)"}</div>}
          </div>
          {m.attachments.length ? (
            <div className="ad-card">
              <h2>Attachments</h2>
              <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
                {m.attachments.map(a => <li key={a.index}><a href={`/admin/mail-file?${q}&uid=${m.uid}&i=${a.index}`}>{a.filename}</a> <span style={{ color: "var(--ink-2)", fontSize: 14 }}>{kb(a.size)}</span></li>)}
              </ul>
            </div>
          ) : null}
        </div>
        <div className="fm-side">
          <div className="ad-card">
            <h2>Details</h2>
            <dl className="meta-list">
              <dt>From</dt><dd>{m.fromEmail ? <a href={`/admin/compose?to=${encodeURIComponent(m.fromEmail)}`}>{m.fromEmail}</a> : m.from}</dd>
              <dt>To</dt><dd>{m.to || "None"}</dd>
              {m.cc ? <><dt>Copy</dt><dd>{m.cc}</dd></> : null}
              <dt>Folder</dt><dd>{folder.name}</dd>
            </dl>
            <div className="ad-row" style={{ marginTop: 16 }}>
              {op("unseen", "Mark as unread")}
              {m.flagged ? op("unflag", "Remove star") : op("flag", "Star")}
              {folder.role === "inbox" ? op("archive", "Archive") : null}
              {folder.role !== "inbox" && folder.role !== "sent" ? op("inbox", "Move to inbox") : null}
              {folder.role !== "trash" ? op("trash", "Move to bin", "ad-btn--line") : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
