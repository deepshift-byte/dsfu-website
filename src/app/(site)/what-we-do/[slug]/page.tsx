import Gallery from "@/components/site/Gallery";
import { asList, photosFor } from "@/lib/photos";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { md } from "@/lib/markdown";
import { HelpBox, PageHero, Pager, ProgrammeCard, Prose } from "@/components/site/bits";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const p = await db.programme.findUnique({ where: { slug: (await params).slug } });
  return p ? { title: p.title, description: p.summary, openGraph: { images: [p.image] } } : {};
}

export default async function Programme({ params }: P) {
  const { slug } = await params;
  const all = await db.programme.findMany({ where: { published: true }, orderBy: { order: "asc" } });
  const i = all.findIndex(p => p.slug === slug);
  if (i < 0) notFound();
  const p = all[i];
  const photos = asList(p.gallery).length ? await photosFor(p.gallery, p.image) : await db.photo.findMany({ where: { category: { in: slugToCats(slug) }, caption: { not: "" } }, orderBy: [{ featured: "desc" }, { order: "asc" }], take: 6 });
  return (
    <>
      <PageHero title={p.title} lead={p.summary} image={p.image} colour={p.colour} tag="Programme" crumbs={[["What we do", "/what-we-do"], [p.title]]} />
      <section className="sec"><div className="wrap detail">
        <article>
          <Prose html={md(p.body || p.summary)} />
          {photos.length ? (
            <section className="pset" aria-labelledby="pset-h">
              <h2 id="pset-h">Photos from this work</h2>
              <Gallery photos={photos} filters={false} columns="3 200px" />
            </section>
          ) : null}
          <Pager base="/what-we-do" prev={all[i - 1]} next={all[i + 1]} />
        </article>
        <aside>
          <HelpBox title="Back this programme" text="Your gift goes straight to this work: care, school, skills and play for children and families." href="/donate" label="Donate" />
          <HelpBox title="Need help for your child?" text="Call, WhatsApp or write to us. We will tell you what support is near you." href="/contact" label="Contact us" />
        </aside>
      </div></section>
      <section className="sec sec--mist"><div className="wrap">
        <div className="sec-head"><h2>More of what we do</h2></div>
        <div className="pgrid">{all.filter(x => x.slug !== slug).slice(0, 3).map(x => <ProgrammeCard key={x.id} p={x} i={all.indexOf(x)} />)}</div>
      </div></section>
    </>
  );
}

function slugToCats(slug: string) {
  return ({ health: ["health"], awareness: ["awareness"], advocacy: ["awareness", "partners"], sports: ["sport"], education: ["families"], skills: ["families"] } as Record<string, string[]>)[slug] || ["families"];
}
