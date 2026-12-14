"use client";
import { useActionState } from "react";
import { uploadMedia, type ActionState } from "@/app/admin/actions";

export default function BulkUpload({ gallery = true }: { gallery?: boolean }) {
  const [s, act, pending] = useActionState<ActionState, FormData>(uploadMedia, {});
  return (
    <form className="ad-card fm" action={act} style={{ marginBottom: 18 }}>
      <h2 style={{ margin: 0 }}>{gallery ? "Upload photos to the gallery" : "Upload photos"}</h2>
      <label>Choose photos<span className="help">You can pick many at once. They are resized and made lighter automatically.</span>
        <input type="file" name="files" accept="image/*" multiple required /></label>
      <div className="fm-2">
        <label className="chk"><input type="checkbox" name="gallery" defaultChecked={gallery} /> Add them to the gallery</label>
        <label>Gallery category<select name="category" defaultValue="families"><option value="awareness">Awareness days</option><option value="sport">Sport and talent</option><option value="health">Health</option><option value="families">Families</option><option value="partners">Partners</option></select></label>
      </div>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
      <div><button className="ad-btn" disabled={pending}>{pending ? "Uploading…" : "Upload"}</button></div>
    </form>
  );
}
