"use client";
import { useActionState } from "react";
import { saveSmtp, type ActionState } from "@/app/admin/actions";

type I = { host: string; port: number; secure: boolean; user: string; hasPassword: boolean; fromName: string; fromEmail: string; notifyTo: string; imapHost: string; imapPort: number };
export default function SmtpForm({ initial }: { initial: I }) {
  const [s, act, pending] = useActionState<ActionState, FormData>(saveSmtp, {});
  return (
    <form action={act} className="ad-card fm" style={{ maxWidth: 820 }}>
      <p className="note note--info">Your email provider gives you these details. For Gmail or Google Workspace use smtp.gmail.com, port 465 with “secure” ticked, and an app password. For most hosting mailboxes use mail.yourdomain.org, port 587 or 465.</p>
      <div className="fm-2">
        <label>Mail server (SMTP host)<input name="host" defaultValue={initial.host} placeholder="smtp.gmail.com" /></label>
        <label>Port<input name="port" type="number" defaultValue={initial.port} /></label>
      </div>
      <label className="chk"><input type="checkbox" name="secure" defaultChecked={initial.secure} /> Use a secure connection from the start (port 465)</label>
      <div className="fm-2">
        <label>Username<input name="user" defaultValue={initial.user} autoComplete="off" placeholder="info@downsyndromeuganda.org" /></label>
        <label>Password<span className="help">{initial.hasPassword ? "A password is saved. Leave empty to keep it." : "Stored encrypted."}</span><input name="password" type="password" autoComplete="new-password" /></label>
      </div>
      {initial.hasPassword ? <label className="chk"><input type="checkbox" name="clearPassword" /> Remove the saved password</label> : null}
      <div className="fm-2">
        <label>Send emails from (name)<input name="fromName" defaultValue={initial.fromName} /></label>
        <label>Send emails from (address)<input name="fromEmail" type="email" defaultValue={initial.fromEmail} /></label>
      </div>
      <label>Send new-message notifications to<span className="help">One address, or several separated by commas. Empty means the “from” address.</span><input name="notifyTo" defaultValue={initial.notifyTo} /></label>
      <h2 style={{ fontSize: 20, marginTop: 8 }}>Receiving email</h2>
      <p className="help" style={{ marginTop: -6 }}>The Email inbox page reads this mailbox with the same username and password. Most hosting mailboxes use the same server as above on port 993.</p>
      <div className="fm-2">
        <label>Incoming mail server (IMAP host)<span className="help">Empty means the same server as above.</span><input name="imapHost" defaultValue={initial.imapHost} placeholder={initial.host || "mail.yourdomain.org"} /></label>
        <label>Incoming port<input name="imapPort" type="number" defaultValue={initial.imapPort || 993} /></label>
      </div>
      {s.message ? <p className={`note ${s.ok ? "note--ok" : "note--bad"}`} role="status">{s.message}</p> : null}
      <div className="ad-row">
        <button className="ad-btn" name="_test" value="0" disabled={pending}>{pending ? "Working…" : "Save"}</button>
        <button className="ad-btn ad-btn--line" name="_test" value="1" disabled={pending}>Save and send a test email</button>
        <button className="ad-btn ad-btn--line" name="_test" value="2" disabled={pending}>Save and check the inbox</button>
      </div>
    </form>
  );
}
