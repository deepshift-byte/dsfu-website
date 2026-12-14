import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteUser } from "@/app/admin/actions";
import UserForm from "@/components/admin/UserForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";

export const metadata = { title: "Users" };

export default async function Users() {
  const me = await requireUser("admin");
  const users = await db.user.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <>
      <div className="ad-top"><div><h1>Users</h1><p>People who can sign in. Editors manage content and the inbox. Administrators can also manage users and email settings.</p></div></div>
      <table className="ad-table" style={{ marginBottom: 20 }}>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
        <tbody>{users.map(u => (
          <tr key={u.id}><td><b>{u.name}</b>{u.id === me.id ? " (you)" : ""}</td><td>{u.email}</td><td><span className="tag">{u.role === "admin" ? "Administrator" : "Editor"}</span></td>
            <td><div className="acts">{u.id !== me.id ? <ConfirmDelete action={deleteUser} fields={{ id: u.id }} label="Remove" /> : null}</div></td></tr>
        ))}</tbody>
      </table>
      <div className="ad-card" style={{ maxWidth: 720 }}><h2>Add a user</h2><UserForm /></div>
    </>
  );
}
