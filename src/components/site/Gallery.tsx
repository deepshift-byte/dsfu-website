"use client";
import { useEffect, useState } from "react";
import { Arrow, Close, COLOURS, LArrow, cv } from "./icons";

type Ph = { id: string; image: string; caption: string; category: string };
const CATS = [["all", "All"], ["awareness", "Awareness days"], ["sport", "Sport and talent"], ["health", "Health"], ["families", "Families"], ["partners", "Partners"]];

export default function Gallery({ photos, filters = true, columns }: { photos: Ph[]; filters?: boolean; columns?: string }) {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const list = photos.filter(p => cat === "all" || p.category === cat);
  const cur = open === null ? null : list[open];

  useEffect(() => {
    if (open === null) return;
    document.body.classList.add("locked");
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen(o => (o === null ? o : (o + 1) % list.length));
      if (e.key === "ArrowLeft") setOpen(o => (o === null ? o : (o - 1 + list.length) % list.length));
    };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); document.body.classList.remove("locked"); };
  }, [open, list.length]);

  return (
    <>
      {filters ? <div className="chips" role="group" aria-label="Filter photos">
        {CATS.filter(([k]) => k === "all" || photos.some(p => p.category === k)).map(([k, l]) => (
          <button key={k} type="button" className={`chip${cat === k ? " on" : ""}`} aria-pressed={cat === k} onClick={() => setCat(k)}>{l}</button>
        ))}
      </div> : null}
      <div className="masonry" style={columns ? { columns } : undefined}>
        {list.map((p, i) => (
          <figure key={p.id} style={cv(COLOURS[i % 6])}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.caption || "photo"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.caption} loading="lazy" decoding="async" />
            </button>
            {p.caption ? <figcaption>{p.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
      {cur ? (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={e => { if (e.target === e.currentTarget) setOpen(null); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cur.image} alt={cur.caption} />
          <div className="lb-bar">
            <button type="button" className="cbtn cbtn--glass" aria-label="Previous photo" onClick={() => setOpen((open! - 1 + list.length) % list.length)}><LArrow /></button>
            <p>{cur.caption} <span style={{ opacity: .7 }}>({open! + 1} of {list.length})</span></p>
            <button type="button" className="cbtn cbtn--glass" aria-label="Next photo" onClick={() => setOpen((open! + 1) % list.length)}><Arrow /></button>
            <button type="button" className="cbtn cbtn--glass" aria-label="Close" autoFocus onClick={() => setOpen(null)}><Close /></button>
          </div>
        </div>
      ) : null}
    </>
  );
}
