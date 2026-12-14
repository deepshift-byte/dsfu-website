"use client";
import { useActionState, useState } from "react";
import { saveSettings, type ActionState } from "@/app/admin/actions";
import type { Settings } from "@/lib/settings";

type F = Settings["footer"];
export default function FooterBuilder({ initial }: { initial: F }) {
  const [f, setF] = useState<F>(initial);
  const [s, act, pending] = useActionState<ActionState, FormData>(saveSettings, {});
  const setCol = (i: number, patch: Partial<F["columns"][number]>) => setF({ ...f, columns: f.columns.map((c, k) => (k === i ? { ...c, ...patch } : c)) });
  return (
    <form action={act} className="fm" style={{ maxWidth: 900 }}>
      <input type="hidden" name="_key" value="footer" />
      <input type="hidden" name="json" value={JSON.stringify(f)} />
      <div className="ad-card fm">
        <label>Newsletter sign-up heading<input value={f.newsletterTitle} onChange={e => setF({ ...f, newsletterTitle: e.target.value })} /></label>
        <label>Copyright name<input value={f.copyright} onChange={e => setF({ ...f, copyright: e.target.value })} /></label>
      </div>
      {f.columns.map((c, i) => (
        <div className="nb" key={i}>
          <div className="nb-head">
            <input aria-label="Column heading" value={c.title} onChange={e => setCol(i, { title: e.target.value })} placeholder="Column heading" />
            <button type="button" className="ad-btn ad-btn--danger ad-btn--sm" onClick={() => setF({ ...f, columns: f.columns.filter((_, k) => k !== i) })}>Remove column</button>
          </div>
          <div className="nb-kids">
            {c.links.map((l, j) => (
              <div className="nb-kid" key={j} style={{ gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr) auto" }}>
                <input aria-label="Link name" value={l.label} onChange={e => setCol(i, { links: c.links.map((x, k) => (k === j ? { ...x, label: e.target.value } : x)) })} placeholder="Link name" />
                <input aria-label="Link goes to" value={l.href} onChange={e => setCol(i, { links: c.links.map((x, k) => (k === j ? { ...x, href: e.target.value } : x)) })} placeholder="/page" />
                <button type="button" className="ico" aria-label="Remove link" onClick={() => setCol(i, { links: c.links.filter((_, k) => k !== j) })}>✕</button>
              </div>
            ))}
            <div><button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => setCol(i, { links: [...c.links, { label: "", href: "" }] })}>Add a link</button></div>
          </div>
        </div>
      ))}
      <div className="ad-row">
        {f.columns.length < 4 ? <button type="button" className="ad-btn ad-btn--line" onClick={() => setF({ ...f, columns: [...f.columns, { title: "", links: [] }] })}>Add a column</button> : null}
        <button className="ad-btn" disabled={pending}>{pending ? "Saving…" : "Save footer"}</button>
      </div>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
    </form>
  );
}
