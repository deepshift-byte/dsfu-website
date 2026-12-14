import Link from "next/link";
import { getSetting } from "@/lib/settings";
import { NewsletterForm } from "./Forms";

export default async function Footer() {
  const [footer, site] = await Promise.all([getSetting("footer"), getSetting("site")]);
  const tel = site.phone.replace(/[^+\d]/g, "");
  const social = ([["Facebook", site.facebook], ["Instagram", site.instagram], ["X", site.x], ["LinkedIn", site.linkedin], ["YouTube", site.youtube ? `https://www.youtube.com/watch?v=${site.youtube}` : ""]] as [string, string][]).filter(([, u]) => u);
  return (
    <footer>
      <div className="wrap">
        <div className="f-top">
          <div className="f-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo} alt="" width={56} height={51} />
            <p><b>{site.name}</b><br />{site.tagline}</p>
            <NewsletterForm title={footer.newsletterTitle} />
          </div>
          {footer.columns.map((c, i) => (
            <nav key={i} aria-label={c.title}>
              <h2>{c.title}</h2>
              {c.links.map((l, j) => <Link key={j} href={l.href}>{l.label}</Link>)}
            </nav>
          ))}
          <div>
            <h2>Visit and call</h2>
            <p>{site.address}</p>
            <p>{site.phone ? <><a href={`tel:${tel}`}>{site.phone}</a><br /></> : null}{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : null}</p>
            {social.length ? <p style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 14 }}>{social.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener">{n}</a>)}</p> : null}
          </div>
        </div>
        <p className="base"><span>© {new Date().getFullYear()} {footer.copyright}</span><span><Link href="/privacy">Privacy</Link> &nbsp; <a href="#top">Back to top</a></span></p>
      </div>
    </footer>
  );
}
