import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import { PageHero, StoryCard } from "@/components/site/bits";

export const metadata = { title: "Stories" };

export default async function Stories() {
  const [home, stories] = await Promise.all([getSetting("home"), db.story.findMany({ where: { published: true }, orderBy: { order: "asc" } })]);
  return (
    <>
      <PageHero title={home.storiesTitle} lead={home.storiesText} image="/img/dsc08103.webp" crumbs={[["Stories"]]} />
      <section className="sec"><div className="wrap">
        {stories.length ? <div className="grid3">{stories.map(s => <StoryCard key={s.id} href={`/stories/${s.slug}`} image={s.image} tag={s.category} colour={s.colour} title={s.title} text={s.summary} />)}</div> : <p className="empty">New stories are on the way.</p>}
      </div></section>
    </>
  );
}
