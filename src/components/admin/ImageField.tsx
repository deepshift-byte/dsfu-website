"use client";
import { useEffect, useRef, useState } from "react";

export default function ImageField({ name, label, value, library, help, error, onChange, noUpload }: { name: string; label: string; value: string; library: string[]; help?: string; error?: string; onChange?: (url: string) => void; noUpload?: boolean }) {
  const [url, setUrlState] = useState(value);
  const setUrl = (u: string) => { setUrlState(u); onChange?.(u); };
  const [preview, setPreview] = useState(value);
  const [pick, setPick] = useState(false);
  const [q, setQ] = useState("");
  const file = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!pick) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setPick(false); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [pick]);
  const list = library.filter(u => !q || u.toLowerCase().includes(q.toLowerCase())).slice(0, 300);
  return (
    <div className="lbl imgf">
      <span id={`${name}-l`}>{label}</span>
      {help ? <span className="help">{help}</span> : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {preview ? <img className="imgf-prev" src={preview} alt="" /> : <div className="imgf-prev" style={{ display: "grid", placeItems: "center", color: "var(--ink-2)", fontWeight: 400 }}>No photo yet</div>}
      {noUpload ? null : <input type="hidden" name={name} value={url} />}
      <div className="imgf-bar">
        {noUpload ? null : (
          <label className="ad-btn ad-btn--line ad-btn--sm" style={{ cursor: "pointer" }}>
            Upload a photo
            <input ref={file} type="file" name={`${name}__file`} accept="image/*" aria-labelledby={`${name}-l`} onChange={e => { const f = e.target.files?.[0]; if (f) setPreview(URL.createObjectURL(f)); }} />
          </label>
        )}
        <button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => setPick(true)}>Choose from library</button>
        {preview ? <button type="button" className="ad-btn ad-btn--soft ad-btn--sm" onClick={() => { setUrl(""); setPreview(""); if (file.current) file.current.value = ""; }}>Remove</button> : null}
      </div>
      {error ? <span className="err">{error}</span> : null}
      {pick ? (
        <div className="picker" role="dialog" aria-modal="true" aria-label="Choose a photo" onClick={e => { if (e.target === e.currentTarget) setPick(false); }}>
          <div className="picker-in">
            <div className="picker-head">
              <b>Choose a photo</b>
              <input autoFocus placeholder="Search by file name" value={q} onChange={e => setQ(e.target.value)} aria-label="Search photos" style={{ font: "inherit", padding: "8px 12px", border: "2px solid var(--line)", borderRadius: 10 }} />
              <button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => setPick(false)}>Close</button>
            </div>
            <div className="picker-grid">
              {list.map(u => (
                <button type="button" key={u} title={u} onClick={() => { setUrl(u); setPreview(u); if (file.current) file.current.value = ""; setPick(false); }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={u} alt={u.split("/").pop()} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
