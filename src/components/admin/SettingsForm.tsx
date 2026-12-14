"use client";
import { useActionState } from "react";
import { saveSettings, type ActionState } from "@/app/admin/actions";
import type { SField } from "@/lib/admin/settings-fields";
import ImageField from "./ImageField";

export default function SettingsForm({ sectionKey, fields, values, library }: { sectionKey: string; fields: SField[]; values: Record<string, unknown>; library: string[] }) {
  const [s, act, pending] = useActionState<ActionState, FormData>(saveSettings, {});
  return (
    <form action={act} className="ad-card fm" style={{ maxWidth: 820 }}>
      <input type="hidden" name="_key" value={sectionKey} />
      {fields.map(f => {
        const v = values[f.key];
        const help = f.help ? <span className="help">{f.help}</span> : null;
        if (f.type === "bool") return <label key={f.key} className="chk"><input type="checkbox" name={f.key} defaultChecked={Boolean(v)} /> {f.label}</label>;
        if (f.type === "image") return <ImageField key={f.key} name={f.key} label={f.label} value={String(v || "")} library={library} />;
        if (f.type === "textarea") return <label key={f.key}>{f.label}{help}<textarea name={f.key} defaultValue={String(v ?? "")} /></label>;
        if (f.type === "lines") return <label key={f.key}>{f.label}{help}<textarea name={f.key} defaultValue={Array.isArray(v) ? v.join("\n") : ""} /></label>;
        return <label key={f.key}>{f.label}{help}<input type={f.type === "email" ? "email" : "text"} name={f.key} defaultValue={String(v ?? "")} /></label>;
      })}
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
      <div><button className="ad-btn" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button></div>
    </form>
  );
}
