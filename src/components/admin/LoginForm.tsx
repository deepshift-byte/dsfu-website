"use client";
import { useActionState } from "react";
import { login, type ActionState } from "@/app/admin/actions";

export default function LoginForm() {
  const [s, act, pending] = useActionState<ActionState, FormData>(login, {});
  return (
    <form className="fm" action={act}>
      <label>Email<input type="email" name="email" autoComplete="username" required /></label>
      <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
      {s.message ? <p className="note note--bad" role="alert">{s.message}</p> : null}
      <button className="ad-btn" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
