"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "@/app/admin/actions";

const GROUPS: [string, [string, string][]][] = [
  ["", [["Dashboard", "/admin"], ["Email inbox (info@)", "/admin/mail"], ["Website messages", "/admin/inbox"], ["Write an email", "/admin/compose"], ["Sent emails", "/admin/sent"]]],
  ["Website content", [["Homepage slides", "/admin/content/slides"], ["Programmes", "/admin/content/programmes"], ["Stories", "/admin/content/stories"], ["Events", "/admin/content/events"], ["News", "/admin/content/news"], ["Gallery photos", "/admin/content/photos"], ["Team", "/admin/content/team"], ["Partners", "/admin/content/partners"], ["Our journey", "/admin/content/milestones"], ["Numbers", "/admin/content/stats"], ["Pages", "/admin/content/pages"], ["Media library", "/admin/media"]]],
  ["Settings", [["Site details", "/admin/settings/site"], ["Header menu", "/admin/settings/nav"], ["Footer", "/admin/settings/footer"], ["Announcement bar", "/admin/settings/announcement"], ["Homepage text", "/admin/settings/home"], ["About page", "/admin/settings/about"], ["Donations", "/admin/settings/donate"], ["Email (SMTP)", "/admin/settings/email"]]],
  ["Account", [["Users", "/admin/users"], ["My account", "/admin/account"]]],
];

export default function Sidebar({ user, unread }: { user: { name: string; email: string; role: string }; unread: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const cur = (h: string) => (h === "/admin" ? path === h : path === h || path.startsWith(h + "/"));
  return (
    <>
      <button type="button" className="ad-btn ad-menu" aria-expanded={open} aria-controls="adside" onClick={() => setOpen(!open)}>{open ? "Close menu" : "Admin menu"}</button>
      <aside className={`ad-side${open ? " open" : ""}`} id="adside">
        <Link className="ad-brand" href="/admin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-sm.png" alt="" />
          <span>DoSFU admin</span>
        </Link>
        <Link href="/" target="_blank" style={{ marginBottom: 6 }}>View the website</Link>
        {GROUPS.map(([g, links]) => (
          <div key={g || "main"}>
            {g ? <h2>{g}</h2> : null}
            <nav aria-label={g || "Main"}>
              {links.filter(([, h]) => h !== "/admin/users" || user.role === "admin").map(([l, h]) => (
                <Link key={h} href={h} aria-current={cur(h) ? "page" : undefined}>
                  {l}{h === "/admin/inbox" && unread ? <span className="ad-count" aria-label={`${unread} unread`}>{unread}</span> : null}
                </Link>
              ))}
            </nav>
          </div>
        ))}
        <div className="ad-me">
          <div><b style={{ color: "#fff" }}>{user.name}</b><br />{user.email}</div>
          <form action={logout}><button>Sign out</button></form>
        </div>
      </aside>
    </>
  );
}
