"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow, LArrow } from "./icons";

// Scroll-snap carousel. Auto-advances every 4 s while visible, pauses on hover, focus, touch, or the Pause button.
export default function Carousel({ label, children, chips }: { label: string; children: React.ReactNode; chips?: { key: string; label: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(false);
  const [prog, setProg] = useState(10);
  const [cat, setCat] = useState("all");
  const hold = useRef(false);
  const vis = useRef(false);

  const items = () => [...(track.current?.children || [])].filter(c => !(c as HTMLElement).hidden) as HTMLElement[];
  const step = () => (items()[0]?.getBoundingClientRect().width || 300) + 18;
  const go = (d: number) => {
    const t = track.current; if (!t) return;
    if (d > 0 && t.scrollLeft + t.clientWidth >= t.scrollWidth - 8) t.scrollTo({ left: 0 });
    else t.scrollBy({ left: d * step() });
  };
  const upd = () => { const t = track.current; if (t) setProg(Math.max(10, ((t.scrollLeft + t.clientWidth) / t.scrollWidth) * 100)); };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setStop(true);
    const io = new IntersectionObserver(es => { vis.current = es[0].isIntersecting; });
    if (ref.current) io.observe(ref.current);
    upd();
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const id = setInterval(() => { if (!stop && !hold.current && vis.current && !document.hidden) go(1); }, 4000);
    return () => clearInterval(id);
  });
  useEffect(() => {
    track.current?.querySelectorAll<HTMLElement>("[data-cat]").forEach(el => { el.hidden = cat !== "all" && el.dataset.cat !== cat; });
    track.current?.scrollTo({ left: 0 });
    setTimeout(upd, 300);
  }, [cat]);

  return (
    <>
      {chips ? (
        <div className="chips" role="group" aria-label="Filter photos">
          {chips.map(c => <button key={c.key} type="button" className={`chip${cat === c.key ? " on" : ""}`} aria-pressed={cat === c.key} onClick={() => setCat(c.key)}>{c.label}</button>)}
        </div>
      ) : null}
      <div className="car" ref={ref} role="region" aria-roledescription="carousel" aria-label={label}
        onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}
        onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}>
        <div className="car-track" ref={track} tabIndex={0} aria-label={`${label}, scroll sideways`} onScroll={upd}
          onPointerDown={() => { hold.current = true; setTimeout(() => { hold.current = false; }, 6000); }}>
          {children}
        </div>
        <div className="car-ctrl">
          <button type="button" className="cbtn" aria-label="Previous" onClick={() => go(-1)}><LArrow /></button>
          <button type="button" className="cbtn" aria-label="Next" onClick={() => go(1)}><Arrow /></button>
          <div className="car-bar" aria-hidden="true"><span style={{ width: `${prog}%` }} /></div>
          <button type="button" className="cbtn cbtn--txt" aria-pressed={stop} onClick={() => setStop(!stop)}>{stop ? "Play" : "Pause"}</button>
        </div>
      </div>
    </>
  );
}
