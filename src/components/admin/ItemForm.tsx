"use client";
import Link from "next/link";
import { useActionState } from "react";
import { saveItem, type ActionState } from "@/app/admin/actions";
import type { Field } from "@/lib/admin/resources";
import ImageField from "./ImageField";
import GalleryField from "./GalleryField";
import MarkdownField from "./MarkdownField";

type V = Record<string, string | boolean | number | string[]>;

function Input({ f, v, err }: { f: Field; v: string | boolean | number; err?: string }) {
  const common = { id: `f-${f.name}`, name: f.name, "aria-invalid": err ? true : undefined };
  const help = f.help ? <span className="help">{f.help}</span> : null;
  const e = err ? <span className="err">{err}</span> : null;
  switch (f.type) {
    case "bool": return <label className="chk"><input type="checkbox" name={f.name} defaultChecked={Boolean(v)} /> {f.label}</label>;
    case "textarea": return <label htmlFor={common.id}>{f.label}{help}<textarea {...common} defaultValue={String(v)} />{e}</label>;
    case "select": return <label htmlFor={common.id}>{f.label}{help}<select {...common} defaultValue={String(v)}>{f.options?.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>{e}</label>;
    case "colour": return (
      <fieldset style={{ border: 0, padding: 0 }} className="lbl"><legend style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{f.label}</legend>
        <div className="sw">{f.options?.map(([k, l]) => <label key={k} style={{ ["--c" as string]: `var(--${k})` }}><input type="radio" name={f.name} value={k} defaultChecked={v === k} /><span>{l}</span></label>)}</div>
      </fieldset>
    );
    case "number": return <label htmlFor={common.id}>{f.label}{help}<input {...common} type="number" defaultValue={String(v)} />{e}</label>;
    case "date": return <label htmlFor={common.id}>{f.label}{help}<input {...common} type="date" defaultValue={String(v)} />{e}</label>;
    case "slug": return <label htmlFor={common.id}>{f.label}<span className="help">The end of the page’s address. Leave empty to make it from the title.</span><input {...common} type="text" defaultValue={String(v)} pattern="[a-z0-9]+(-[a-z0-9]+)*" />{e}</label>;
    default: return <label htmlFor={common.id}>{f.label}{help}<input {...common} type="text" defaultValue={String(v)} required={f.required} />{e}</label>;
  }
}

export default function ItemForm({ res, id, fields, values, library }: { res: string; id: string; fields: Field[]; values: V; library: string[] }) {
  const [s, act, pending] = useActionState<ActionState, FormData>(saveItem, {});
  const main = fields.filter(f => !["bool", "colour", "number", "image", "date", "select"].includes(f.type));
  const side = fields.filter(f => ["bool", "colour", "number", "image", "date", "select"].includes(f.type));
  return (
    <form action={act} className="fm-layout">
      <input type="hidden" name="_res" value={res} />
      <input type="hidden" name="_id" value={id} />
      <div className="ad-card fm">
        {main.map(f => f.type === "gallery"
          ? <GalleryField key={f.name} name={f.name} label={f.label} value={Array.isArray(values[f.name]) ? values[f.name] as string[] : []} library={library} help={f.help} error={s.errors?.[f.name]} />
          : f.type === "markdown"
          ? <MarkdownField key={f.name} name={f.name} label={f.label} value={String(values[f.name] ?? "")} help={f.help} error={s.errors?.[f.name]} />
          : <Input key={f.name} f={f} v={values[f.name] as string} err={s.errors?.[f.name]} />)}
      </div>
      <div className="fm-side">
        <div className="ad-card fm">
          {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="alert">{s.message}</p> : null}
          <div className="ad-row"><button className="ad-btn" disabled={pending}>{pending ? "Saving…" : "Save"}</button><Link className="ad-btn ad-btn--line" href={`/admin/content/${res}`}>Cancel</Link></div>
        </div>
        <div className="ad-card fm">
          {side.map(f => f.type === "image"
            ? <ImageField key={f.name} name={f.name} label={f.label} value={String(values[f.name] ?? "")} library={library} help={f.help} error={s.errors?.[f.name]} />
            : <Input key={f.name} f={f} v={values[f.name] as string} err={s.errors?.[f.name]} />)}
        </div>
      </div>
    </form>
  );
}
