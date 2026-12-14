import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import { PageHero, ProgrammeCard } from "@/components/site/bits";

export const metadata = { title: "What we do" };

export default async function Programmes() {
  const [home, programmes] = await Promise.all([getSetting("home"), db.programme.findMany({ where: { published: true }, orderBy: { order: "asc" } })]);
  return (
    <>
      <PageHero title={home.programmesTitle} lead={home.programmesText} image="/img/dsc01572.webp" crumbs={[["What we do"]]} />
      <section className="sec sec--mist"><div className="wrap"><div className="pgrid">{programmes.map((p, i) => <ProgrammeCard key={p.id} p={p} i={i} />)}</div></div></section>
    </>
  );
}
