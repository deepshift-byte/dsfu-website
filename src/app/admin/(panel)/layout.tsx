import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import Sidebar from "@/components/admin/Sidebar";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const unread = await db.submission.count({ where: { read: false, archived: false, kind: { not: "newsletter" } } });
  return (
    <div className="ad">
      <Sidebar user={{ name: user.name, email: user.email, role: user.role }} unread={unread} />
      <main className="ad-main" id="main">{children}</main>
    </div>
  );
}
