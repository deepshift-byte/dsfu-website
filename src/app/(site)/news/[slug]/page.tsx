import Gallery from "@/components/site/Gallery";
import { photosFor } from "@/lib/photos";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { md } from "@/lib/markdown";
import Img from "@/components/site/Img";
import { HelpBox, PageHero, Pager, Prose } from "@/components/site/bits";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const p = await db.post.findUnique({ where: { slug: (await params).slug } });
  return p ? { title: p.title, description: p.summary, openGraph: { images: p.image ? [p.image] : [] } } : {};
}

export default async function PostPage({ params }: P) {
  const { slug } = await params;
  const all = await db.post.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  const i = all.findIndex(p => p.slug === slug);
  if (i < 0) notFound();
  const p = all[i];
  const photos = await photosFor(p.gallery, p.image);
  return (
    <>
      <PageHero title={p.title} lead={p.summary} tag={p.publishedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} crumbs={[["News", "/news"], [p.title]]} />
      <section className="sec"><div className="wrap detail">
        <article>
          {p.image ? <div className="feat-img"><Img src={p.image} eager /></div> : null}
          <Prose html={md(p.body || p.summary)} />
          {photos.length ? (
            <section className="pset" aria-labelledby="pset-h">
              <h2 id="pset-h">Photos</h2>
              <Gallery photos={photos} filters={false} columns="3 200px" />
            </section>
          ) : null}
          <Pager base="/news" prev={all[i + 1]} next={all[i - 1]} />
        </article>
        <aside><HelpBox title="Stay in touch" text="Get our news by email, or follow the work on our events page." href="/events" label="See upcoming events" /></aside>
      </div></section>
    </>
  );
}
