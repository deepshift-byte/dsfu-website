import Link from "next/link";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import HeroCarousel from "@/components/site/HeroCarousel";
import Carousel from "@/components/site/Carousel";
import Marquee from "@/components/site/Marquee";
import Img from "@/components/site/Img";
import { ContactForm } from "@/components/site/Forms";
import { EventTile, ProgrammeCard, StoryCard } from "@/components/site/bits";
import { Arrow, COLOURS, Play, cv } from "@/components/site/icons";

const CATS = [{ key: "all", label: "All" }, { key: "awareness", label: "Awareness days" }, { key: "sport", label: "Sport and talent" }, { key: "health", label: "Health" }, { key: "families", label: "Families" }];

export default async function Home() {
  const pub = { published: true };
  const [slides, site, home, donate, stats, programmes, milestones, stories, events, photos, team, partners] = await Promise.all([
    db.heroSlide.findMany({ where: pub, orderBy: { order: "asc" } }),
    getSetting("site"), getSetting("home"), getSetting("donate"),
    db.stat.findMany({ orderBy: { order: "asc" } }),
    db.programme.findMany({ where: pub, orderBy: { order: "asc" } }),
    db.milestone.findMany({ orderBy: { order: "asc" } }),
    db.story.findMany({ where: pub, orderBy: { order: "asc" } }),
    db.event.findMany({ where: pub, orderBy: [{ featured: "desc" }, { order: "asc" }], take: 3 }),
    db.photo.findMany({ where: { featured: true }, orderBy: { order: "asc" }, take: 24 }),
    db.teamMember.findMany({ where: { ...pub, leader: true }, orderBy: { order: "asc" }, take: 4 }),
    db.partner.findMany({ orderBy: { order: "asc" } }),
  ]);
  const tel = site.phone.replace(/[^+\d]/g, "");
  const gifts = ["health", "education", "skills"].map(s => programmes.find(p => p.slug === s)).filter(Boolean) as typeof programmes;
  const involved = [
    { c: "coral", t: "Donate", d: "Your gift pays for check-ups, school support and skills for mothers.", a: "Give today", h: "/donate" },
    { c: "sky", t: "Volunteer", d: "Doctors, teachers, coaches and helpers on event days are always welcome.", a: "Offer your time", h: "/get-involved#volunteer" },
    { c: "mint", t: "Partner with us", d: "Hospitals, schools, companies and foundations: let’s work together.", a: "Start a partnership", h: "/get-involved#partner" },
    { c: "sun", t: "Join a parents’ group", d: "Meet other families in Kampala and Gulu who understand.", a: "Find a group", h: "/contact" },
  ];

  return (
    <>
      <HeroCarousel slides={slides} />

      <div className="give-wrap"><div className="wrap">
        <form className="give" action="/donate" method="get">
          <div><h2>{donate.title}</h2><p>{donate.text}</p></div>
          <fieldset><legend>Choose how often and how much to give</legend>
            <span className="seg">
              <label><input type="radio" name="f" value="Once" defaultChecked /><span>Once</span></label>
              <label><input type="radio" name="f" value="Monthly" /><span>Monthly</span></label>
            </span>
            {donate.amounts.map((a, i) => (
              <label className="amt" key={a}><input type="radio" name="a" value={a} defaultChecked={i === 1} /><span>{donate.currency} {a.toLocaleString("en-GB")}</span></label>
            ))}
            <label className="amt"><input type="radio" name="a" value="other" /><span>Other</span></label>
          </fieldset>
          <button className="btn btn--blue" type="submit">Donate now</button>
        </form>
      </div></div>

      <section className="about" id="about" aria-labelledby="about-h"><div className="wrap about-grid">
        <div className="about-tx rise">
          <h2 id="about-h">{home.aboutTitle}</h2>
          <p className="lead">{home.aboutText}</p>
          <div className="mv">
            <article className="mv-card" style={cv("sun")}><h3>Our mission</h3><p>{site.mission}</p></article>
            <article className="mv-card" style={cv("sky")}><h3>Our vision</h3><p>{site.vision}</p></article>
          </div>
          <ul className="values" aria-label="What we stand for">
            {site.values.map((v, i) => <li key={v} style={cv(["coral", "mint", "pink", "tang", "sky", "sun"][i % 6])}>{v}</li>)}
          </ul>
          <div className="acts"><Link className="btn btn--blue" href="/about">Read our full story</Link><Link className="btn btn--soft" href="/team">Meet the team</Link></div>
        </div>
        <div className="about-pics">
          <figure className="ap ap1 rv"><Img src="/img/dsc01582.webp" alt="A mother smiles with her young daughter at the foundation" /></figure>
          <figure className="ap ap2 rv"><Img src="/img/ds1.webp" alt="Children and parents in blue T-shirts wave at a learning centre" /></figure>
          {site.youtube ? (
            <a className="ap ap3 video" href={`https://www.youtube.com/watch?v=${site.youtube}`} target="_blank" rel="noopener">
              <Img src="/img/dsc01491.webp" />
              <span className="play" aria-hidden="true"><Play /></span><span className="vlabel">Watch our story on YouTube</span>
            </a>
          ) : null}
        </div>
      </div></section>

      {stats.length ? (
        <section className="stats" aria-label="Our work in numbers"><div className="wrap"><div className="stat-grid">
          {stats.map((s, i) => <div key={s.id} className={`stat s${(i % 4) + 1}`} style={{ background: `var(--${s.colour})` }}><b data-count={/^\d+$/.test(s.value) ? s.value : undefined} data-suffix={s.suffix}>{s.value}{s.suffix}</b><p>{s.label}</p></div>)}
        </div></div></section>
      ) : null}

      <section className="programmes" id="programmes" aria-labelledby="prog-h"><div className="wrap">
        <div className="intro-row rise"><h2 id="prog-h">{home.programmesTitle}</h2><p className="lead">{home.programmesText}</p></div>
        <div className="pgrid">{programmes.map((p, i) => <ProgrammeCard key={p.id} p={p} i={i} />)}</div>
      </div></section>

      {milestones.length ? (
        <section className="journey" aria-labelledby="jr-h"><div className="wrap">
          <div className="intro-row rise"><h2 id="jr-h">{home.journeyTitle}</h2><div><p className="lead">{home.journeyText}</p><Link className="btn btn--soft" href="/about#journey">Read our story</Link></div></div>
          <ol className="tline" tabIndex={0} aria-label="Timeline, scroll sideways on small screens">
            {milestones.map(m => <li key={m.id} className="tl" style={cv(m.colour)}><div className="tl-ph"><Img src={m.image} /></div><p className="tl-y">{m.year}</p><h3>{m.title}</h3><p>{m.text}</p></li>)}
          </ol>
        </div></section>
      ) : null}

      <section className="stories" id="stories" aria-labelledby="st-h"><div className="wrap">
        <div className="intro-row rise"><h2 id="st-h">{home.storiesTitle}</h2><div><p className="lead">{home.storiesText}</p><Link className="btn btn--soft" href="/stories">All stories</Link></div></div>
        <Carousel label="Family stories">
          {stories.map(s => <StoryCard key={s.id} href={`/stories/${s.slug}`} image={s.image} tag={s.category} colour={s.colour} title={s.title} text={s.summary} />)}
        </Carousel>
      </div></section>

      {gifts.length ? (
        <section className="gifts" aria-labelledby="gifts-h"><div className="wrap">
          <div className="intro-row rise"><h2 id="gifts-h">What your gift makes possible</h2><p className="lead">Choose the work you want to back, or give where the need is greatest right now.</p></div>
          <div className="gift-grid">
            {gifts.map(g => (
              <Link key={g.id} className="gift" href={`/what-we-do/${g.slug}`} style={cv(g.colour)}>
                <div className="ph"><Img src={g.image} /><span className="badge">{g.title}</span></div>
                <div className="tx"><h3>{g.title}</h3><p>{g.summary}</p><span className="go">See how your gift helps</span></div>
              </Link>
            ))}
          </div>
        </div></section>
      ) : null}

      {events.length ? (
        <section className="events" id="events" aria-labelledby="ev-h"><div className="wrap">
          <div className="intro-row rise"><h2 id="ev-h">{home.eventsTitle}</h2><div><p className="lead">{home.eventsText}</p><Link className="btn btn--soft" href="/events">See all events</Link></div></div>
          <div className="ev-grid">{events.map((e, i) => <EventTile key={e.id} e={e} big={i === 0} />)}</div>
        </div></section>
      ) : null}

      {photos.length ? (
        <section className="gallery" id="gallery" aria-labelledby="gal-h"><div className="wrap">
          <div className="intro-row rise"><h2 id="gal-h">{home.galleryTitle}</h2><div><p className="lead">{home.galleryText}</p><Link className="btn btn--soft" href="/gallery">Open the full gallery</Link></div></div>
          <Carousel label="Photo gallery" chips={CATS}>
            {photos.map((p, i) => <figure key={p.id} className="gs" data-cat={p.category} style={cv(COLOURS[i % 6])}><Img src={p.image} alt={p.caption} /><figcaption>{p.caption}</figcaption></figure>)}
          </Carousel>
        </div></section>
      ) : null}

      {team.length ? (
        <section className="team" id="team" aria-labelledby="team-h"><div className="wrap">
          <div className="intro-row rise"><h2 id="team-h">{home.teamTitle}</h2><div><p className="lead">{home.teamText}</p><Link className="btn btn--glass" href="/team">Meet the whole team</Link></div></div>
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

      <section className="involved" id="give" aria-labelledby="inv-h"><div className="wrap">
        <div className="inv-head rise">
          <div className="inv-ph rv"><Img src={home.involvedImage} alt="Children, parents and volunteers together at a foundation gathering" /></div>
          <div><h2 id="inv-h">{home.involvedTitle}</h2><p className="lead">{home.involvedText}</p></div>
        </div>
        <div className="inv-grid">
          {involved.map(v => <Link key={v.t} className="inv" href={v.h} style={cv(v.c)}><h3>{v.t}</h3><p>{v.d}</p><span className="inv-go">{v.a} <Arrow /></span></Link>)}
        </div>
      </div></section>

      <section className="contact" id="contact" aria-labelledby="ct-h"><div className="wrap ct-grid">
        <div>
          <h2 id="ct-h">Talk to us</h2>
          <p className="lead">Call, WhatsApp or write. We answer every message, usually within two working days.</p>
          <ul className="ct-list">
            {site.phone ? <li><span>Phone and WhatsApp</span><a href={`tel:${tel}`}>{site.phone}</a></li> : null}
            {site.email ? <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li> : null}
            <li><span>Head office</span><a href={site.mapUrl} target="_blank" rel="noopener">{site.address}</a></li>
          </ul>
        </div>
        <ContactForm />
      </div></section>
    </>
  );
}
