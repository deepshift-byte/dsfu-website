import Link from "next/link";
import Img from "./Img";
import { Arrow, cv } from "./icons";

export function PageHero({ title, lead, image, crumbs, tag, colour }: { title: string; lead?: string; image?: string; crumbs?: [string, string?][]; tag?: string; colour?: string }) {
  return (
    <section className={`phero${image ? "" : " phero--plain"}`} style={cv(colour)}>
      {image ? <Img src={image} className="phero-img" eager /> : null}
      <div className="wrap">
        {crumbs ? (
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              <li><Link href="/">Home</Link></li>
              {crumbs.map(([l, h], i) => <li key={i}>{h ? <Link href={h}>{l}</Link> : <span aria-current="page">{l}</span>}</li>)}
            </ol>
          </nav>
        ) : null}
        {tag ? <p className="pill">{tag}</p> : null}
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </section>
  );
}

export function StoryCard({ href, image, tag, colour, title, text, more = "Read the story" }: { href: string; image: string; tag?: string; colour: string; title: string; text: string; more?: string }) {
  return (
    <Link className="story" href={href} style={cv(colour)}>
      <div className="st-ph"><Img src={image} />{tag ? <span className="st-tag">{tag}</span> : null}</div>
      <div className="st-tx"><h3>{title}</h3><p>{text}</p><span className="st-more">{more} <Arrow /></span></div>
    </Link>
  );
}

export function ProgrammeCard({ p, i }: { p: { slug: string; title: string; summary: string; image: string; colour: string }; i: number }) {
  return (
    <Link className="pcard" href={`/what-we-do/${p.slug}`} style={cv(p.colour)}>
      <div className="pc-ph"><Img src={p.image} /></div>
      <div className="pc-tx"><span className="pc-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{p.title}</h3><p>{p.summary}</p><span className="pc-go">Learn more <Arrow /></span></div>
    </Link>
  );
}

export function EventTile({ e, big }: { e: { slug: string; title: string; summary: string; image: string; colour: string; dateLabel: string; dayLabel: string }; big?: boolean }) {
  const d = e.dayLabel || e.dateLabel;
  const small = e.dayLabel && e.dateLabel.startsWith(e.dayLabel + " ") ? e.dateLabel.slice(e.dayLabel.length + 1).split(",")[0] : "";
  return (
    <Link className={`ev${big ? " ev-big" : ""}`} href={`/events/${e.slug}`} style={cv(e.colour)}>
      <Img src={e.image} />
      <span className="date"><b>{d}</b>{small}</span>
      <div className="tx"><h3>{e.title}</h3><p>{e.summary}</p></div>
    </Link>
  );
}

export function Pager({ prev, next, base }: { prev?: { slug: string; title: string } | null; next?: { slug: string; title: string } | null; base: string }) {
  if (!prev && !next) return null;
  return (
    <nav className="pager" aria-label="More">
      {prev ? <Link href={`${base}/${prev.slug}`}><span>Previous</span><b>{prev.title}</b></Link> : <span />}
      {next ? <Link href={`${base}/${next.slug}`}><span>Next</span><b>{next.title}</b></Link> : null}
    </nav>
  );
}

export function Prose({ html }: { html: string }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function HelpBox({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <div className="box">
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="acts"><Link className="btn btn--blue" href={href}>{label}</Link></div>
    </div>
  );
}
