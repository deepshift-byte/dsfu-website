import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { md } from "@/lib/markdown";
import { HelpBox, PageHero, Pager, Prose } from "@/components/site/bits";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const e = await db.event.findUnique({ where: { slug: (await params).slug } });
  return e ? { title: e.title, description: e.summary, openGraph: { images: [e.image] } } : {};
}

export default async function EventPage({ params }: P) {
  const { slug } = await params;
  const all = await db.event.findMany({ where: { published: true }, orderBy: [{ featured: "desc" }, { order: "asc" }] });
  const i = all.findIndex(e => e.slug === slug);
  if (i < 0) notFound();
  const e = all[i];
  return (
    <>
      <PageHero title={e.title} lead={e.summary} image={e.image} colour={e.colour} tag={e.dateLabel} crumbs={[["Events", "/events"], [e.title]]} />
      <section className="sec"><div className="wrap detail">
        <article>
          <Prose html={md(e.body || e.summary)} />
          <Pager base="/events" prev={all[i - 1]} next={all[i + 1]} />
        </article>
        <aside>
          <div className="box">
            <h2>When and where</h2>
            <ul className="facts">
              <li><span>Date</span>{e.startsAt ? e.startsAt.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : e.dateLabel}</li>
              <li><span>Place</span>{e.location}</li>
            </ul>
          </div>
          <HelpBox title="Come with your family" text="Tell us you are coming, or ask how to volunteer on the day." href="/contact" label="Get in touch" />
        </aside>
      </div></section>
    </>
  );
}
