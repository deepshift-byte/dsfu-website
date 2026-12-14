"use client";
import { useState } from "react";

type P = { id: string; name: string; logo: string; url: string };
export default function Marquee({ partners }: { partners: P[] }) {
  const [paused, setPaused] = useState(false);
  const h = Math.ceil(partners.length / 2);
  const row = (ls: P[], cls: string) => (
    <div className={`mq ${cls}`}>
      <ul>
        {ls.map(p => <li key={p.id}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.logo} alt={p.name} loading="lazy" /></li>)}
        {ls.map(p => <li key={p.id + "b"} aria-hidden="true">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.logo} alt="" loading="lazy" /></li>)}
      </ul>
    </div>
  );
  return (
    <>
      <div className={`mqs${paused ? " paused" : ""}`}>{row(partners.slice(0, h), "mq-l")}{row(partners.slice(h), "mq-r")}</div>
      <button type="button" className="cbtn cbtn--txt mq-pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Play logos" : "Pause logos"}</button>
    </>
  );
}
