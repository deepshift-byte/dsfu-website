"use client";
import { useActionState } from "react";
import { replyTo, type ActionState } from "@/app/admin/actions";

export default function ComposeForm({ to = "", subject = "", body = "", submissionId = "", disabled }: { to?: string; subject?: string; body?: string; submissionId?: string; disabled?: boolean }) {
  const [s, act, pending] = useActionState<ActionState, FormData>(replyTo, {});
  return (
    <form action={act} className="fm">
      <input type="hidden" name="submissionId" value={submissionId} />
      <label>To<input name="to" type="email" defaultValue={to} required /></label>
      <label>Subject<input name="subject" defaultValue={subject} required /></label>
      <label>Message<textarea name="body" defaultValue={body} style={{ minHeight: 240 }} required /></label>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
      <div><button className="ad-btn" disabled={pending || disabled}>{pending ? "Sending…" : "Send email"}</button></div>
    </form>
  );
}
