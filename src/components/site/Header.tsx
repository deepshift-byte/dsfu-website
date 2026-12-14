import { getSetting } from "@/lib/settings";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const [nav, site, ann] = await Promise.all([getSetting("nav"), getSetting("site"), getSetting("announcement")]);
  const tel = site.phone.replace(/[^+\d]/g, "");
  return (
    <>
      {ann.enabled && ann.text ? (
        <aside className="topbar" aria-label="Announcement">
          <div className="wrap">
            <p className="live"><span>{ann.text} {ann.linkLabel && ann.linkHref ? <a href={ann.linkHref}>{ann.linkLabel}</a> : null}</span></p>
            {site.phone ? <p className="call">Call or WhatsApp <a href={`tel:${tel}`}>{site.phone}</a></p> : null}
          </div>
        </aside>
      ) : null}
      <HeaderClient nav={nav} site={{ name: site.name, logo: site.logo, phone: site.phone, tel, email: site.email, whatsapp: site.whatsapp }} />
    </>
  );
}
