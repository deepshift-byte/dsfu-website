import Link from "next/link";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import Img from "@/components/site/Img";
import { PageHero } from "@/components/site/bits";
import { Arrow, cv } from "@/components/site/icons";

export const metadata = { title: "Events" };

export default async function Events() {
  const [home, events, posts] = await Promise.all([
    getSetting("home"),
    db.event.findMany({ where: { published: true }, orderBy: [{ featured: "desc" }, { order: "asc" }] }),
    db.post.count({ where: { published: true } }),
  ]);
  return (
    <>
      <PageHero title={home.eventsTitle} lead={home.eventsText} image="/img/dsc01120.webp" crumbs={[["Events"]]} />
      <section className="sec"><div className="wrap">
        {events.length ? (
          <div className="ev-list">
            {events.map(e => (
              <Link key={e.id} className="ev-row" href={`/events/${e.slug}`} style={cv(e.colour)}>
                <div className="ph"><Img src={e.image} /></div>
                <div className="tx">
                  <span className="pill" style={{ marginBottom: 4 }}>{e.dateLabel}</span>
                  <h2>{e.title}</h2>
                  <p className="meta">{e.location}</p>
                  <p>{e.summary}</p>
                  <span className="st-more">Event details <Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        ) : <p className="empty">New dates will be posted here soon.</p>}
        {posts ? <p style={{ marginTop: 40 }}><Link className="btn btn--soft" href="/news">Read the latest news</Link></p> : null}
      </div></section>
    </>
  );
}
