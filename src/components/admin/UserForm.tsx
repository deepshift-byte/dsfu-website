"use client";
import { useActionState } from "react";
import { createUser, type ActionState } from "@/app/admin/actions";
export default function UserForm() {
  const [s, act, pending] = useActionState<ActionState, FormData>(createUser, {});
  return (
    <form action={act} className="fm">
      <div className="fm-2"><label>Name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label></div>
      <div className="fm-2"><label>Starting password<span className="help">At least 10 characters. Share it privately; they can change it under My account.</span><input name="password" type="text" autoComplete="off" required minLength={10} /></label>
        <label>Role<select name="role" defaultValue="editor"><option value="editor">Editor</option><option value="admin">Administrator</option></select></label></div>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
      <div><button className="ad-btn" disabled={pending}>{pending ? "Adding…" : "Add user"}</button></div>
    </form>
  );
}
