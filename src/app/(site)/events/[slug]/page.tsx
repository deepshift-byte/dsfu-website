import Link from "next/link";
import Gallery from "@/components/site/Gallery";
import { photosFor } from "@/lib/photos";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { md } from "@/lib/markdown";
import { EventTile, HelpBox, PageHero, Pager, Prose } from "@/components/site/bits";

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
  const photos = await photosFor(e.gallery, e.image);
  return (
    <>
      <PageHero title={e.title} lead={e.summary} image={e.image} colour={e.colour} tag={e.dateLabel} crumbs={[["Events", "/events"], [e.title]]} />
      <section className="sec"><div className="wrap detail">
        <article>
          <Prose html={md(e.body || e.summary)} />
          {photos.length ? (
            <section className="pset" aria-labelledby="pset-h">
              <h2 id="pset-h">Photos from past years</h2>
              <Gallery photos={photos} filters={false} columns="3 200px" />
            </section>
          ) : null}
          <Pager base="/events" prev={all[i - 1]} next={all[i + 1]} />
        </article>
        <aside>
          <div className="box">
            <h2>When and where</h2>
            <ul className="facts">
              <li><span>Date</span>{e.startsAt ? e.startsAt.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : e.dateLabel}</li>
              <li><span>Place</span>{e.location}</li>
              <li><span>Questions</span><Link href="/contact">Call, WhatsApp or write to us</Link></li>
            </ul>
          </div>
          <HelpBox title="Come with your family" text="Tell us you are coming, or ask how to volunteer on the day." href="/contact" label="Get in touch" />
        </aside>
      </div></section>
      {all.length > 1 ? (
        <section className="sec sec--mist"><div className="wrap">
          <div className="sec-head"><h2>Other dates for the calendar</h2></div>
          <div className="grid3">{all.filter(x => x.slug !== slug).slice(0, 3).map(x => <EventTile key={x.id} e={x} />)}</div>
        </div></section>
      ) : null}
    </>
  );
}
