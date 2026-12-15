"use client";
import { useActionState } from "react";
import { replyTo, type ActionState } from "@/app/admin/actions";

export default function ComposeForm({ to = "", cc = "", subject = "", body = "", submissionId = "", inReplyTo = "", references = "", disabled }: { to?: string; cc?: string; subject?: string; body?: string; submissionId?: string; inReplyTo?: string; references?: string; disabled?: boolean }) {
  const [s, act, pending] = useActionState<ActionState, FormData>(replyTo, {});
  return (
    <form action={act} className="fm">
      <input type="hidden" name="submissionId" value={submissionId} />
      <input type="hidden" name="inReplyTo" value={inReplyTo} />
      <input type="hidden" name="references" value={references} />
      <label>To<span className="help">Separate several addresses with commas.</span><input name="to" defaultValue={to} required autoComplete="off" /></label>
      <label>Copy to (optional)<input name="cc" defaultValue={cc} autoComplete="off" /></label>
      <label>Subject<input name="subject" defaultValue={subject} required /></label>
      <label>Message<textarea name="body" defaultValue={body} style={{ minHeight: 240 }} required /></label>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
      <div><button className="ad-btn" disabled={pending || disabled}>{pending ? "Sending…" : "Send email"}</button></div>
    </form>
  );
}
