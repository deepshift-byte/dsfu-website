import Gallery from "@/components/site/Gallery";
import { photosFor } from "@/lib/photos";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { md } from "@/lib/markdown";
import { HelpBox, PageHero, Pager, Prose, StoryCard } from "@/components/site/bits";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const s = await db.story.findUnique({ where: { slug: (await params).slug } });
  return s ? { title: s.title, description: s.summary, openGraph: { images: [s.image] } } : {};
}

export default async function StoryPage({ params }: P) {
  const { slug } = await params;
  const all = await db.story.findMany({ where: { published: true }, orderBy: { order: "asc" } });
  const i = all.findIndex(s => s.slug === slug);
  if (i < 0) notFound();
  const s = all[i];
  const photos = await photosFor(s.gallery, s.image);
  return (
    <>
      <PageHero title={s.title} lead={s.summary} image={s.image} colour={s.colour} tag={s.category} crumbs={[["Stories", "/stories"], [s.title]]} />
      <section className="sec"><div className="wrap detail">
        <article>
          <Prose html={md(s.body || s.summary)} />
          {photos.length ? (
            <section className="pset" aria-labelledby="pset-h">
              <h2 id="pset-h">Photos from this story</h2>
              <Gallery photos={photos} filters={false} columns="3 200px" />
            </section>
          ) : null}
          <Pager base="/stories" prev={all[i - 1]} next={all[i + 1]} />
        </article>
        <aside>
          <HelpBox title="Help write the next story" text="A gift today pays for check-ups, school support and days of play." href="/donate" label="Donate" />
          <HelpBox title="Share your family’s story" text="Parents, tell us about your child. We would love to hear from you." href="/contact" label="Write to us" />
        </aside>
      </div></section>
      {all.length > 1 ? (
        <section className="sec sec--paper"><div className="wrap">
          <div className="sec-head"><h2>More stories</h2></div>
          <div className="grid3">{all.filter(x => x.slug !== slug).slice(0, 3).map(x => <StoryCard key={x.id} href={`/stories/${x.slug}`} image={x.image} tag={x.category} colour={x.colour} title={x.title} text={x.summary} />)}</div>
        </div></section>
      ) : null}
    </>
  );
}
