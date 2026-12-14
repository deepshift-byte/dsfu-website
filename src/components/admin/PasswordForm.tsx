"use client";
import { useActionState } from "react";
import { changePassword, type ActionState } from "@/app/admin/actions";
export default function PasswordForm({ name }: { name: string }) {
  const [s, act, pending] = useActionState<ActionState, FormData>(changePassword, {});
  return (
    <form action={act} className="fm">
      <label>Your name<input name="name" defaultValue={name} /></label>
      <label>Current password<input name="current" type="password" autoComplete="current-password" required /></label>
      <label>New password<span className="help">At least 10 characters.</span><input name="next" type="password" autoComplete="new-password" required minLength={10} /></label>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
      <div><button className="ad-btn" disabled={pending}>{pending ? "Saving…" : "Save"}</button></div>
    </form>
  );
}
