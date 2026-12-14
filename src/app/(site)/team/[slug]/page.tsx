import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { md } from "@/lib/markdown";
import Img from "@/components/site/Img";
import { PageHero, Prose } from "@/components/site/bits";
import { cv } from "@/components/site/icons";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const t = await db.teamMember.findUnique({ where: { slug: (await params).slug } });
  return t ? { title: `${t.name}, ${t.role}` } : {};
}

export default async function Member({ params }: P) {
  const { slug } = await params;
  const t = await db.teamMember.findUnique({ where: { slug } });
  if (!t || !t.published) notFound();
  const others = await db.teamMember.findMany({ where: { published: true, NOT: { id: t.id } }, orderBy: [{ leader: "desc" }, { order: "asc" }] });
  return (
    <>
      <PageHero title={t.name} lead={t.role} colour={t.colour} crumbs={[["Team", "/team"], [t.name]]} />
      <section className="sec"><div className="wrap split">
        <div className="pic" style={{ ...cv(t.colour), maxWidth: 420, aspectRatio: "1", borderRadius: "50%", overflow: "hidden", border: `10px solid var(--${t.colour})` }}>{t.image ? <Img src={t.image} alt={t.name} w={600} h={600} eager /> : null}</div>
        <div>
          {t.bio ? <Prose html={md(t.bio)} /> : <p className="lead">{t.name} serves as {t.role} at Down Syndrome Foundation Uganda.</p>}
          <div className="acts" style={{ marginTop: 28 }}><Link className="btn btn--soft" href="/team">Back to the team</Link><Link className="btn btn--blue" href="/contact">Contact us</Link></div>
        </div>
      </div></section>
      {others.length ? (
        <section className="sec sec--mist"><div className="wrap">
          <div className="sec-head"><h2>Meet the rest of the team</h2></div>
          <ul className="people-grid">{others.map(o => (
            <li key={o.id} style={cv(o.colour)}>
              <Link className="person" href={`/team/${o.slug}`}><div className="pic">{o.image ? <Img src={o.image} alt={o.name} w={600} h={600} /> : null}</div><h3>{o.name}</h3><p>{o.role}</p></Link>
            </li>
          ))}</ul>
        </div></section>
      ) : null}
    </>
  );
}
