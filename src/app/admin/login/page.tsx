import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Sign in" };

export default async function Login() {
  if (await getUser()) redirect("/admin");
  return (
    <main className="login">
      <div className="ad-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/logo-sm.png" alt="" width={56} height={51} />
        <h1>Website admin</h1>
        <p style={{ color: "var(--ink-2)", marginBottom: 22 }}>Down Syndrome Foundation Uganda</p>
        <LoginForm />
      </div>
    </main>
  );
}
