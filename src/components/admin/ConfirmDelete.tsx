"use client";
import { useState } from "react";

// Two-step delete: the first press asks, the second press deletes. No browser pop-up.
export default function ConfirmDelete({ action, fields, label = "Delete" }: { action: (fd: FormData) => void | Promise<void>; fields: Record<string, string>; label?: string }) {
  const [ask, setAsk] = useState(false);
  if (!ask) return <button type="button" className="ad-btn ad-btn--danger ad-btn--sm" onClick={() => setAsk(true)}>{label}</button>;
  return (
    <form action={action} className="ad-row" style={{ gap: 6, flexWrap: "nowrap" }}>
      {Object.entries(fields).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <button className="ad-btn ad-btn--danger ad-btn--sm" autoFocus>Yes, delete</button>
      <button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => setAsk(false)}>Keep</button>
    </form>
  );
}
