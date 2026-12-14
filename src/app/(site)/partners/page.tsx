import Link from "next/link";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import { PageHero } from "@/components/site/bits";

export const metadata = { title: "Partners" };

export default async function Partners() {
  const [home, partners] = await Promise.all([getSetting("home"), db.partner.findMany({ orderBy: { order: "asc" } })]);
  return (
    <>
      <PageHero title={home.partnersTitle} lead={home.partnersText} crumbs={[["About us", "/about"], ["Partners"]]} />
      <section className="sec"><div className="wrap">
        <ul className="logos">
          {partners.map(p => (
            <li key={p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.url ? <a href={p.url} target="_blank" rel="noopener"><img src={p.logo} alt={p.name} loading="lazy" /></a> : <img src={p.logo} alt={p.name} loading="lazy" />}
            </li>
          ))}
        </ul>
        <div className="box" style={{ marginTop: 56, display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div><h2>Work with us</h2><p>Hospitals, schools, companies and foundations: let’s talk about what we can do together.</p></div>
          <Link className="btn btn--blue" href="/get-involved#partner">Become a partner</Link>
        </div>
      </div></section>
    </>
  );
}
