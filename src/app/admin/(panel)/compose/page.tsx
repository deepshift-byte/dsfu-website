import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { smtpReady } from "@/lib/mail";
import ComposeForm from "@/components/admin/ComposeForm";

export const metadata = { title: "Write an email" };

export default async function Compose({ searchParams }: { searchParams: Promise<{ to?: string }> }) {
  await requireUser();
  const [ready, sp] = await Promise.all([smtpReady(), searchParams]);
  return (
    <>
      <div className="ad-top"><div><h1>Write an email</h1><p>Sent from the address in your email settings. Every email is kept under Sent emails.</p></div></div>
      {!ready ? <p className="note note--info" style={{ marginBottom: 16 }}>Email is not set up yet. <Link href="/admin/settings/email">Add your SMTP details</Link> first.</p> : null}
      <div className="ad-card" style={{ maxWidth: 820 }}><ComposeForm to={sp.to || ""} disabled={!ready} /></div>
    </>
  );
}
