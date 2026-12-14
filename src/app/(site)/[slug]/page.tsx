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
  return (
    <>
      <PageHero title={p.title} lead={p.summary} image={p.image || undefined} crumbs={[[p.title]]} />
      <section className="sec"><div className="wrap"><Prose html={md(p.body)} /></div></section>
    </>
  );
}
