"use client";
import { useState } from "react";
export default function CopyUrl({ url }: { url: string }) {
  const [ok, setOk] = useState(false);
  return <button type="button" className="ad-btn ad-btn--soft ad-btn--sm" onClick={async () => { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 1500); }}>{ok ? "Copied" : "Copy link"}</button>;
}
