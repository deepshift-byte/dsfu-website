import Link from "next/link";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import { md } from "@/lib/markdown";
import Img from "@/components/site/Img";
import { PageHero, Prose } from "@/components/site/bits";
import { cv } from "@/components/site/icons";
import Marquee from "@/components/site/Marquee";

export const metadata = { title: "About us" };

export default async function About() {
  const [site, home, about, page, milestones, team, partners] = await Promise.all([
    getSetting("site"), getSetting("home"), getSetting("about"),
    db.page.findUnique({ where: { slug: "about" } }),
    db.milestone.findMany({ orderBy: { order: "asc" } }),
    db.teamMember.findMany({ where: { published: true, leader: true }, orderBy: { order: "asc" }, take: 4 }),
    db.partner.findMany({ orderBy: { order: "asc" } }),
  ]);
  return (
    <>
      <PageHero title={page?.title || home.aboutTitle} lead={page?.summary || home.aboutText} image={page?.image || "/img/dsc01582.webp"} crumbs={[["About us"]]} />
      <section className="sec"><div className="wrap split">
        <div className="rise">
          <h2 style={{ marginBottom: 20 }}>Our story</h2>
          {page?.body ? <Prose html={md(page.body)} /> : <p className="lead">{home.aboutText}</p>}
        </div>
        <div className="photo-r rv" style={{ aspectRatio: "4/5" }}><Img src="/img/ds1.webp" alt="Children and parents in blue T-shirts wave at a learning centre" /></div>
      </div></section>
      <section className="sec sec--mist" id="mission"><div className="wrap">
        <div className="intro-row rise"><h2>Mission and vision</h2><p className="lead">What we work towards, every day, with every family.</p></div>
        <div className="mv" style={{ marginBottom: 28 }}>
          <article className="mv-card" style={{ ...cv("sun"), background: "#fff" }}><h3>Our mission</h3><p>{site.mission}</p></article>
          <article className="mv-card" style={{ ...cv("sky"), background: "#fff" }}><h3>Our vision</h3><p>{site.vision}</p></article>
        </div>
        <ul className="values" aria-label="What we stand for">
          {site.values.map((v, i) => <li key={v} style={cv(["coral", "mint", "pink", "tang", "sky", "sun"][i % 6])}>{v}</li>)}
        </ul>
      </div></section>
      <section className="sec msgs" id="messages" aria-labelledby="msg-h"><div className="wrap">
        <h2 id="msg-h" className="rise" style={{ marginBottom: 32 }}>{about.messagesTitle}</h2>
        <div className="msg-grid">
          {[
            { name: about.directorName, role: about.directorRole, photo: about.directorPhoto, text: about.directorMessage, c: "sky" },
            { name: about.patronName, role: about.patronRole, photo: about.patronPhoto, text: about.patronMessage, c: "sun" },
          ].filter(m => m.name).map(m => (
            <figure key={m.name} className="msg rise" style={cv(m.c)}>
              <div className="msg-who">
                {m.photo ? <div className="msg-pic"><Img src={m.photo} alt={m.name} w={300} h={300} /></div> : null}
                <figcaption><b>{m.name}</b><span>{m.role}</span></figcaption>
              </div>
              {m.text
                ? <blockquote><Prose html={md(m.text)} /></blockquote>
                : <p className="msg-soon">A message from our {m.role.toLowerCase()} is coming soon.</p>}
            </figure>
          ))}
        </div>
      </div></section>
      {milestones.length ? (
        <section className="journey" id="journey"><div className="wrap">
          <div className="intro-row rise"><h2>{home.journeyTitle}</h2><p className="lead">{home.journeyText}</p></div>
          <ol className="tline" tabIndex={0} aria-label="Timeline, scroll sideways on small screens">
            {milestones.map(m => <li key={m.id} className="tl" style={cv(m.colour)}><div className="tl-ph"><Img src={m.image} /></div><p className="tl-y">{m.year}</p><h3>{m.title}</h3><p>{m.text}</p></li>)}
          </ol>
        </div></section>
      ) : null}
      {team.length ? (
        <section className="team"><div className="wrap">
          <div className="intro-row rise"><h2>{home.teamTitle}</h2><div><p className="lead">{home.teamText}</p><Link className="btn btn--glass" href="/team">Meet the whole team</Link></div></div>
          <ul className="people">
            {team.map(t => <li key={t.id} style={cv(t.colour)}><Link className="person" href={`/team/${t.slug}`}><div className="pic"><Img src={t.image} alt={t.name} w={600} h={600} /></div><h3>{t.name}</h3><p>{t.role}</p></Link></li>)}
          </ul>
        </div></section>
      ) : null}
      {partners.length ? (
        <section className="partners" id="partners" aria-labelledby="pa-h"><div className="wrap">
          <div className="intro-row rise"><h2 id="pa-h">{home.partnersTitle}</h2><div><p className="lead">{home.partnersText}</p><Link className="btn btn--soft" href="/partners">All partners</Link></div></div>
          <Marquee partners={partners} />
        </div></section>
      ) : null}
      <section className="sec sec--mist" id="partner-with-us" aria-labelledby="pw-h"><div className="wrap split">
        <div className="rise">
          <h2 id="pw-h" style={{ marginBottom: 16 }}>{about.partnerTitle}</h2>
          <p className="lead" style={{ marginBottom: 20 }}>{about.partnerText}</p>
          {about.partnerWays.length ? <ul className="ways">{about.partnerWays.map((w, i) => <li key={w} style={cv(["coral", "mint", "sky", "sun", "pink", "tang"][i % 6])}>{w}</li>)}</ul> : null}
          <div className="acts" style={{ marginTop: 28 }}><Link className="btn btn--blue" href="/get-involved#partner">Become a partner</Link><Link className="btn btn--soft" href="/contact">Talk to us</Link></div>
        </div>
        <div className="photo-r rv" style={{ aspectRatio: "4/5" }}><Img src="/img/dsc00978.webp" alt="Children, parents and volunteers together at a foundation gathering" /></div>
      </div></section>
    </>
  );
}
