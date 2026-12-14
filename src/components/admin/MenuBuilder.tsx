"use client";
import { useActionState, useState } from "react";
import { saveSettings, type ActionState } from "@/app/admin/actions";
import type { NavItem, NavLink } from "@/lib/settings";
import ImageField from "./ImageField";

const move = <T,>(a: T[], i: number, d: number) => { const b = [...a]; const j = i + d; if (j < 0 || j >= b.length) return b; [b[i], b[j]] = [b[j], b[i]]; return b; };

export default function MenuBuilder({ initial, library }: { initial: NavItem[]; library: string[] }) {
  const [items, setItems] = useState<NavItem[]>(initial);
  const [s, act, pending] = useActionState<ActionState, FormData>(saveSettings, {});
  const set = (i: number, patch: Partial<NavItem>) => setItems(items.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const setKid = (i: number, j: number, patch: Partial<NavLink>) => set(i, { children: (items[i].children || []).map((c, k) => (k === j ? { ...c, ...patch } : c)) });

  return (
    <form action={act} className="fm" style={{ maxWidth: 980 }}>
      <input type="hidden" name="_key" value="nav" />
      <input type="hidden" name="json" value={JSON.stringify(items)} />
      {items.map((it, i) => (
        <div className="nb" key={i}>
          <div className="nb-head">
            <input aria-label="Menu item name" value={it.label} onChange={e => set(i, { label: e.target.value })} placeholder="Name, for example About us" />
            <input aria-label="Link" value={it.href} onChange={e => set(i, { href: e.target.value })} placeholder="/about" />
            <button type="button" className="ico" aria-label="Move up" onClick={() => setItems(move(items, i, -1))}>↑</button>
            <button type="button" className="ico" aria-label="Move down" onClick={() => setItems(move(items, i, 1))}>↓</button>
            <button type="button" className="ad-btn ad-btn--danger ad-btn--sm" onClick={() => setItems(items.filter((_, k) => k !== i))}>Remove</button>
          </div>
          <div className="nb-kids">
            {(it.children || []).map((c, j) => (
              <div className="nb-kid" key={j}>
                <input aria-label="Link name" value={c.label} onChange={e => setKid(i, j, { label: e.target.value })} placeholder="Link name" />
                <input aria-label="Link goes to" value={c.href} onChange={e => setKid(i, j, { href: e.target.value })} placeholder="/page" />
                <input aria-label="Short description" value={c.text || ""} onChange={e => setKid(i, j, { text: e.target.value })} placeholder="Short description (optional)" />
                <div className="ad-row" style={{ gap: 4, flexWrap: "nowrap" }}>
                  <button type="button" className="ico" aria-label="Move up" onClick={() => set(i, { children: move(it.children || [], j, -1) })}>↑</button>
                  <button type="button" className="ico" aria-label="Move down" onClick={() => set(i, { children: move(it.children || [], j, 1) })}>↓</button>
                  <button type="button" className="ico" aria-label="Remove link" onClick={() => set(i, { children: (it.children || []).filter((_, k) => k !== j) })}>✕</button>
                </div>
              </div>
            ))}
            <div><button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => set(i, { children: [...(it.children || []), { label: "", href: "", text: "" }] })}>Add a link under {it.label || "this item"}</button></div>
            {it.children?.length ? (
              <details>
                <summary style={{ cursor: "pointer", fontWeight: 700 }}>Photo card in the large menu panel</summary>
                <div className="fm" style={{ marginTop: 12 }}>
                  <label>Card title<input value={it.feature?.title || ""} onChange={e => set(i, { feature: { image: "", text: "", href: it.href, ...it.feature, title: e.target.value } })} /></label>
                  <label>Introduction shown in the panel<input value={it.feature?.text || ""} onChange={e => set(i, { feature: { image: "", title: "", href: it.href, ...it.feature, text: e.target.value } })} /></label>
                  <FeatureImage value={it.feature?.image || ""} library={library} onChange={url => set(i, { feature: { title: "", text: "", href: it.href, ...it.feature, image: url } })} />
                </div>
              </details>
            ) : null}
          </div>
        </div>
      ))}
      <div className="ad-row">
        <button type="button" className="ad-btn ad-btn--line" onClick={() => setItems([...items, { label: "", href: "/" }])}>Add a menu item</button>
        <button className="ad-btn" disabled={pending}>{pending ? "Saving…" : "Save menu"}</button>
      </div>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
    </form>
  );
}

function FeatureImage({ value, library, onChange }: { value: string; library: string[]; onChange: (u: string) => void }) {
  return <ImageField name="feature" label="Card photo" value={value} library={library} onChange={onChange} noUpload help="Choose a photo from the library. Upload new photos in the Media library first." />;
}
