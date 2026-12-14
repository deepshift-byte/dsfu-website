import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { getResource } from "@/lib/admin/resources";
import { deleteItem, moveItem, togglePublished } from "@/app/admin/actions";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import BulkUpload from "@/components/admin/BulkUpload";

type P = { params: Promise<{ res: string }>; searchParams: Promise<{ saved?: string; deleted?: string; q?: string }> };
export async function generateMetadata({ params }: P) { return { title: getResource((await params).res)?.label || "Content" }; }

const fmt = (v: unknown) => v instanceof Date ? v.toLocaleDateString("en-GB", { dateStyle: "medium" }) : String(v ?? "");

export default async function List({ params, searchParams }: P) {
  await requireUser();
  const { res: key } = await params;
  const sp = await searchParams;
  const res = getResource(key);
  if (!res) notFound();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let items: Record<string, any>[] = await (db as any)[res.model].findMany({ orderBy: res.orderBy });
  const q = (sp.q || "").toLowerCase();
  if (q) items = items.filter(x => String(x[res.title] || "").toLowerCase().includes(q));
  const boolCols = res.columns.filter(c => res.fields.find(f => f.name === c)?.type === "bool");
  return (
    <>
      <div className="ad-top">
        <div><h1>{res.label}</h1><p>{res.intro}</p></div>
        <div className="ad-row"><Link className="ad-btn" href={`/admin/content/${res.key}/new`}>Add {res.singular}</Link></div>
      </div>
      {sp.saved ? <p className="note note--ok" role="status" style={{ marginBottom: 16 }}>Saved. The website now shows your changes.</p> : null}
      {sp.deleted ? <p className="note note--ok" role="status" style={{ marginBottom: 16 }}>Deleted.</p> : null}
      {res.key === "photos" ? <BulkUpload /> : null}
      <form className="ad-row" style={{ marginBottom: 14 }} role="search">
        <input name="q" defaultValue={sp.q} placeholder={`Search ${res.label.toLowerCase()}`} aria-label={`Search ${res.label.toLowerCase()}`} style={{ font: "inherit", padding: "10px 12px", border: "2px solid var(--line)", borderRadius: 10, minHeight: 44, minWidth: 260 }} />
        <button className="ad-btn ad-btn--line">Search</button>
        <span style={{ color: "var(--ink-2)" }}>{items.length} {items.length === 1 ? res.singular : res.label.toLowerCase()}</span>
      </form>
      {items.length ? (
        <table className="ad-table">
          <thead><tr>{res.image ? <th style={{ width: 80 }}><span className="sr">Picture</span></th> : null}<th>{res.fields.find(f => f.name === res.title)?.label}</th>{res.columns.map(c => <th key={c} className="hide-s">{res.fields.find(f => f.name === c)?.label || c}</th>)}<th style={{ textAlign: "right" }}>Actions</th></tr></thead>
          <tbody>
            {items.map((x, i) => {
              const href = res.publicPath?.(x);
              return (
                <tr key={x.id}>
                  {res.image ? <td>{x[res.image] ? /* eslint-disable-next-line @next/next/no-img-element */ <img className="thumb" src={x[res.image]} alt="" loading="lazy" style={res.key === "partners" ? { objectFit: "contain" } : undefined} /> : <span className="thumb" style={{ display: "block" }} />}</td> : null}
                  <td><Link className="ttl" href={`/admin/content/${res.key}/${x.id}`}>{fmt(x[res.title]) || "Untitled"}</Link></td>
                  {res.columns.map(c => (
                    <td key={c} className="hide-s">
                      {boolCols.includes(c) ? (
                        <form action={togglePublished}><input type="hidden" name="_res" value={res.key} /><input type="hidden" name="_id" value={x.id} /><input type="hidden" name="field" value={c} />
                          <button className={`tag ${x[c] ? "tag--on" : "tag--off"}`} style={{ border: 0, cursor: "pointer" }} title="Click to change">{x[c] ? "Yes" : "No"}</button></form>
                      ) : <span style={{ fontSize: 15 }}>{fmt(x[c])}</span>}
                    </td>
                  ))}
                  <td>
                    <div className="acts">
                      {res.sortable && !q ? (
                        <>
                          <form action={moveItem}><input type="hidden" name="_res" value={res.key} /><input type="hidden" name="_id" value={x.id} /><input type="hidden" name="dir" value="up" /><button className="ico" aria-label="Move up" disabled={i === 0}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 10l4-4 4 4" /></svg></button></form>
                          <form action={moveItem}><input type="hidden" name="_res" value={res.key} /><input type="hidden" name="_id" value={x.id} /><input type="hidden" name="dir" value="down" /><button className="ico" aria-label="Move down" disabled={i === items.length - 1}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6l4 4 4-4" /></svg></button></form>
                        </>
                      ) : null}
                      {href ? <a className="ad-btn ad-btn--soft ad-btn--sm" href={href} target="_blank" rel="noopener">View</a> : null}
                      <Link className="ad-btn ad-btn--line ad-btn--sm" href={`/admin/content/${res.key}/${x.id}`}>Edit</Link>
                      <ConfirmDelete action={deleteItem} fields={{ _res: res.key, _id: x.id }} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : <div className="ad-card"><p>Nothing here yet. <Link href={`/admin/content/${res.key}/new`}>Add the first {res.singular}</Link>.</p></div>}
    </>
  );
}
