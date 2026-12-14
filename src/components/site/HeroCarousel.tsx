"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow, LArrow, cv } from "./icons";

type Slide = { id: string; tag: string; title: string; text: string; image: string; colour: string; ctaLabel: string; ctaHref: string };
const DUR = 6500;

export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const x0 = useRef<number | null>(null);
  const n = slides.length;
  const show = useCallback((i: number) => setCur(((i % n) + n) % n), [n]);

  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  useEffect(() => {
    if (paused || hold || n < 2) return;
    const t = setTimeout(() => show(cur + 1), DUR);
    return () => clearTimeout(t);
  }, [cur, paused, hold, n, show]);

  if (!n) return null;
  return (
    <section className={`hero${paused || hold ? " paused" : ""}`} id="top" aria-roledescription="carousel" aria-label="Highlights" style={{ "--dur": `${DUR}ms` } as React.CSSProperties}
      onFocus={() => setHold(true)} onBlur={() => setHold(false)}
      onTouchStart={e => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={e => { if (x0.current === null) return; const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0.current = null; }}>
      <div className="hs-stage">
        {slides.map((s, i) => {
          const on = i === cur;
          const H = i === 0 ? "h1" : "h2";
          return (
            <div key={s.id} className={`hs${on ? " on" : ""}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} style={cv(s.colour)} aria-hidden={!on}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="hs-img" src={s.image} alt="" width={1600} height={1200} loading={i <= 1 || i === (cur + 1) % n ? "eager" : "lazy"} decoding="async" />
              <div className="wrap hs-wrap">
                <div className="hs-card">
                  <p className="hs-tag">{s.tag}</p>
                  <H className="hs-h">{s.title}</H>
                  <p className="hs-p">{s.text}</p>
                  <div className="acts">
                    <Link className="btn btn--blue" href={s.ctaHref} tabIndex={on ? 0 : -1}>{s.ctaLabel}</Link>
                    <Link className="btn btn--soft" href="/donate" tabIndex={on ? 0 : -1}>Donate</Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {n > 1 ? (
        <div className="wrap hero-ctrl">
          <div className="hdots">
            {slides.map((s, i) => (
              <button key={s.id} type="button" className={`hd${i === cur ? " on" : ""}${i < cur ? " done" : ""}`} aria-label={`Show slide ${i + 1}: ${s.tag}`} aria-current={i === cur} onClick={() => show(i)}><span key={i === cur ? `on${cur}` : "off"} /></button>
            ))}
          </div>
          <div className="hbtns">
            <button type="button" className="cbtn cbtn--glass" aria-label="Previous slide" onClick={() => show(cur - 1)}><LArrow /></button>
            <button type="button" className="cbtn cbtn--glass" aria-label="Next slide" onClick={() => show(cur + 1)}><Arrow /></button>
            <button type="button" className="cbtn cbtn--glass cbtn--txt" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
