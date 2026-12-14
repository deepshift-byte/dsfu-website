import { requireUser } from "@/lib/auth";
import PasswordForm from "@/components/admin/PasswordForm";

export const metadata = { title: "My account" };

export default async function Account() {
  const me = await requireUser();
  return (
    <>
      <div className="ad-top"><div><h1>My account</h1><p>Signed in as {me.email}.</p></div></div>
      <div className="ad-card" style={{ maxWidth: 620 }}><PasswordForm name={me.name} /></div>
    </>
  );
}
