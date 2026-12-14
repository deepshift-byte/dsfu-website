import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Sent emails" };

export default async function Sent() {
  await requireUser();
  const rows = await db.emailLog.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <div className="ad-top"><div><h1>Sent emails</h1><p>Replies, new emails and the notifications the website sent you. Failed emails show the reason.</p></div><Link className="ad-btn" href="/admin/compose">Write an email</Link></div>
      {rows.length ? (
        <table className="ad-table">
          <thead><tr><th>To</th><th>Subject</th><th className="hide-s">Status</th><th className="hide-s">Sent by</th><th style={{ textAlign: "right" }}>When</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.id}>
              <td>{r.to}</td>
              <td>{r.submissionId ? <Link className="ttl" href={`/admin/inbox/${r.submissionId}`}>{r.subject}</Link> : r.subject}{r.error ? <><br /><span style={{ color: "#9A2B12", fontSize: 14 }}>{r.error}</span></> : null}</td>
              <td className="hide-s"><span className={`tag ${r.status === "sent" ? "tag--on" : "tag--bad"}`}>{r.status}</span></td>
              <td className="hide-s" style={{ fontSize: 14 }}>{r.sentBy === "system" ? "Website notification" : r.sentBy}</td>
              <td style={{ textAlign: "right", fontSize: 14, color: "var(--ink-2)", whiteSpace: "nowrap" }}>{r.createdAt.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</td>
            </tr>
          ))}</tbody>
        </table>
      ) : <div className="ad-card"><p>No emails sent yet.</p></div>}
    </>
  );
}
