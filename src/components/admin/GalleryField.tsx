"use client";
import { useEffect, useState } from "react";

// A list of photos for one page. Saved as repeated hidden inputs (fd.getAll(name)),
// plus any new files under `${name}__files`.
export default function GalleryField({ name, label, value, library, help, error }: { name: string; label: string; value: string[]; library: string[]; help?: string; error?: string }) {
  const [list, setList] = useState<string[]>(value);
  const [pick, setPick] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [files, setFiles] = useState<string[]>([]);

  useEffect(() => {
    if (!pick) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setPick(false); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [pick]);

  const move = (i: number, d: number) => setList(l => {
    const j = i + d; if (j < 0 || j >= l.length) return l;
    const n = [...l]; [n[i], n[j]] = [n[j], n[i]]; return n;
  });
  const shown = library.filter(u => !list.includes(u) && (!q || u.toLowerCase().includes(q.toLowerCase()))).slice(0, 300);

  return (
    <div className="lbl galf">
      <span id={`${name}-l`}>{label}</span>
      {help ? <span className="help">{help}</span> : null}
      {list.map(u => <input key={u} type="hidden" name={name} value={u} />)}
      {list.length ? (
        <ol className="galf-list">
          {list.map((u, i) => (
            <li key={u}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" loading="lazy" />
              <div className="galf-acts">
                <button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move photo ${i + 1} earlier`}>←</button>
                <button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => move(i, 1)} disabled={i === list.length - 1} aria-label={`Move photo ${i + 1} later`}>→</button>
                <button type="button" className="ad-btn ad-btn--soft ad-btn--sm" onClick={() => setList(l => l.filter(x => x !== u))} aria-label={`Remove photo ${i + 1}`}>Remove</button>
              </div>
            </li>
          ))}
        </ol>
      ) : <p className="help" style={{ margin: "6px 0" }}>No photos yet. Add some so visitors can see the work.</p>}
      {files.length ? <p className="help">{files.length} new photo{files.length > 1 ? "s" : ""} will be added when you save: {files.join(", ")}</p> : null}
      <div className="imgf-bar">
        <label className="ad-btn ad-btn--line ad-btn--sm" style={{ cursor: "pointer" }}>
          Upload photos
          <input type="file" name={`${name}__files`} accept="image/*" multiple aria-labelledby={`${name}-l`} onChange={e => setFiles(Array.from(e.target.files || []).map(f => f.name))} />
        </label>
        <button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => { setChosen([]); setPick(true); }}>Add from library</button>
      </div>
      {error ? <span className="err">{error}</span> : null}
      {pick ? (
        <div className="picker" role="dialog" aria-modal="true" aria-label="Add photos" onClick={e => { if (e.target === e.currentTarget) setPick(false); }}>
          <div className="picker-in">
            <div className="picker-head">
              <b>Tap photos to add them</b>
              <input autoFocus placeholder="Search by file name" value={q} onChange={e => setQ(e.target.value)} aria-label="Search photos" style={{ font: "inherit", padding: "8px 12px", border: "2px solid var(--line)", borderRadius: 10 }} />
              <button type="button" className="ad-btn ad-btn--sm" disabled={!chosen.length} onClick={() => { setList(l => [...l, ...chosen]); setPick(false); }}>Add {chosen.length || ""} photo{chosen.length === 1 ? "" : "s"}</button>
              <button type="button" className="ad-btn ad-btn--line ad-btn--sm" onClick={() => setPick(false)}>Close</button>
            </div>
            <div className="picker-grid">
              {shown.map(u => {
                const on = chosen.includes(u);
                return (
                  <button type="button" key={u} title={u} aria-pressed={on} className={on ? "on" : ""} onClick={() => setChosen(c => on ? c.filter(x => x !== u) : [...c, u])}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={u} alt={u.split("/").pop()} loading="lazy" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
