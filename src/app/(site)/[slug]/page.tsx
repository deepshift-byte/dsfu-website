import Gallery from "@/components/site/Gallery";
import { photosFor } from "@/lib/photos";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { md } from "@/lib/markdown";
import { PageHero, Prose } from "@/components/site/bits";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const p = await db.page.findUnique({ where: { slug: (await params).slug } });
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CustomPage({ params }: P) {
  const { slug } = await params;
  const p = await db.page.findUnique({ where: { slug } });
  if (!p || !p.published || slug === "about") notFound();
  const photos = await photosFor(p.gallery);
  return (
    <>
      <PageHero title={p.title} lead={p.summary} image={p.image || undefined} crumbs={[[p.title]]} />
      <section className="sec"><div className="wrap"><Prose html={md(p.body)} />{photos.length ? <section className="pset" aria-labelledby="pset-h"><h2 id="pset-h">Photos</h2><Gallery photos={photos} filters={false} columns="3 200px" /></section> : null}</div></section>
    </>
  );
}
