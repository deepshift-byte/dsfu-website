import Link from "next/link";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import Img from "@/components/site/Img";
import { PageHero } from "@/components/site/bits";
import { cv } from "@/components/site/icons";

export const metadata = { title: "Our team" };

export default async function Team() {
  const [home, team] = await Promise.all([getSetting("home"), db.teamMember.findMany({ where: { published: true }, orderBy: [{ leader: "desc" }, { order: "asc" }] })]);
  const card = (t: (typeof team)[number]) => (
    <li key={t.id} style={cv(t.colour)}>
      <Link className="person" href={`/team/${t.slug}`}><div className="pic">{t.image ? <Img src={t.image} alt={t.name} w={600} h={600} /> : null}</div><h3>{t.name}</h3><p>{t.role}</p></Link>
    </li>
  );
  const leaders = team.filter(t => t.leader), rest = team.filter(t => !t.leader);
  return (
    <>
      <PageHero title={home.teamTitle} lead={home.teamText} crumbs={[["About us", "/about"], ["Team"]]} />
      <section className="sec"><div className="wrap">
        {leaders.length ? <><div className="sec-head"><h2>Leadership</h2></div><ul className="people-grid">{leaders.map(card)}</ul></> : null}
        {rest.length ? <><div className="sec-head" style={{ marginTop: 64 }}><h2>Staff and volunteers</h2></div><ul className="people-grid">{rest.map(card)}</ul></> : null}
      </div></section>
    </>
  );
}
