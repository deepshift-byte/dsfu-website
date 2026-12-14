"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/settings";
import { Arrow, Chevron, Close, COLOURS, cv } from "./icons";

type SiteBits = { name: string; logo: string; phone: string; tel: string; email: string; whatsapp: string };

function isCurrent(path: string, href: string) {
  const h = href.split("#")[0];
  if (!h || h === "/") return path === "/";
  return path === h || path.startsWith(h + "/");
}

export default function HeaderClient({ nav, site }: { nav: NavItem[]; site: SiteBits }) {
  const path = usePathname();
  const [open, setOpen] = useState<number | null>(null); // desktop mega panel
  const [drawer, setDrawer] = useState(false);
  const [acc, setAcc] = useState<number | null>(null); // mobile accordion
  const [solid, setSolid] = useState(false);
  const hdr = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hoverT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverAt = useRef(0);
  const [x, setX] = useState<number | null>(null);
  // keep each panel under its own menu button, without running off the screen
  useEffect(() => {
    if (open === null || !hdr.current) return;
    const btn = hdr.current.querySelector<HTMLElement>(`[data-top="${open}"]`);
    const panel = hdr.current.querySelector<HTMLElement>(`#mega${open}`);
    if (!btn || !panel) return;
    const r = btn.getBoundingClientRect(), half = panel.offsetWidth / 2;
    const w = hdr.current.querySelector<HTMLElement>(".wrap")!.getBoundingClientRect();
    setX(Math.min(Math.max(r.left + r.width / 2, w.left + half), w.right - half));
  }, [open]);

  const closeAll = useCallback(() => { setOpen(null); setDrawer(false); }, []);

  // close everything on route change
  useEffect(() => { closeAll(); setAcc(null); }, [path, closeAll]);

  useEffect(() => {
    const onS = () => setSolid(scrollY > 10);
    onS();
    addEventListener("scroll", onS, { passive: true });
    return () => removeEventListener("scroll", onS);
  }, []);

  // Esc and outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (drawer) { setDrawer(false); burger.current?.focus(); }
      if (open !== null) {
        const btn = hdr.current?.querySelector<HTMLButtonElement>(`[data-top="${open}"]`);
        setOpen(null); btn?.focus();
      }
    };
    const onClick = (e: MouseEvent) => { if (hdr.current && !hdr.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [drawer, open]);

  // drawer: lock scroll, move focus in, keep Tab inside
  useEffect(() => {
    document.body.classList.toggle("locked", drawer);
    if (!drawer) return;
    const el = drawerRef.current!;
    const t = setTimeout(() => el.querySelector<HTMLElement>("button,a")?.focus(), 60);
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const f = [...el.querySelectorAll<HTMLElement>("a,button")].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    el.addEventListener("keydown", trap);
    return () => { clearTimeout(t); el.removeEventListener("keydown", trap); document.body.classList.remove("locked"); };
  }, [drawer]);

  const hoverOpen = (i: number | null) => {
    if (hoverT.current) clearTimeout(hoverT.current);
    if (!matchMedia("(hover: hover) and (min-width: 1201px)").matches) return;
    hoverT.current = setTimeout(() => { if (i !== null) hoverAt.current = Date.now(); setOpen(i); }, i === null ? 180 : 90);
  };

  return (
    <>
      <header id="hdr" ref={hdr} className={solid || open !== null ? "solid" : ""} onMouseLeave={() => hoverOpen(null)}>
        <a className="skip" href="#main">Skip to content</a>
        <div className="wrap">
          <Link className="mark" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo} alt="" width={46} height={42} />
            <span>Down Syndrome<br />Foundation Uganda</span>
          </Link>
          <nav aria-label="Main" className="nav">
            <ul>
              {nav.map((item, i) => (
                <li key={i} onMouseEnter={() => hoverOpen(item.children?.length ? i : null)}>
                  {item.children?.length ? (
                    <button type="button" className={`nav-top${isCurrent(path, item.href) ? " cur" : ""}`} data-top={i} aria-expanded={open === i} aria-controls={`mega${i}`}
                      onClick={e => { e.stopPropagation(); const justHovered = Date.now() - hoverAt.current < 800; setOpen(open === i && !justHovered ? null : i); }}>
                      {item.label}<Chevron />
                    </button>
                  ) : (
                    <Link className="nav-top" href={item.href} aria-current={isCurrent(path, item.href) ? "page" : undefined}>{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="hdr-acts">
            <Link className="btn btn--blue" href="/donate">Donate</Link>
            <button type="button" className="burger" ref={burger} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(true)}>
              <i aria-hidden="true"><span /></i>Menu
            </button>
          </div>
        </div>
        {nav.map((item, i) => item.children?.length ? (
          <div key={i} id={`mega${i}`} className={`mega${open === i ? " open" : ""}${item.children.length <= 3 || !item.feature?.image ? " mega--sm" : ""}`} onMouseEnter={() => hoverOpen(i)} aria-hidden={open !== i} style={open === i && x !== null ? { left: x } : undefined}>
            <div className="mega-in">
              <div className="mega-grid">
                <div className="mega-col">
                  <ul className="mega-links">
                    {item.children.map((c, j) => (
                      <li key={j} style={cv(COLOURS[j % COLOURS.length])}>
                        <Link href={c.href} tabIndex={open === i ? 0 : -1}>
                          <span className="dot" aria-hidden="true" />
                          <b>{c.label}</b>
                          <span>{c.text || ""}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link className="mega-all" href={item.href} tabIndex={open === i ? 0 : -1}>All of {item.label.toLowerCase()} <Arrow /></Link>
                </div>
                {item.children.length > 3 && item.feature?.image ? (
                  <Link className="mega-feat" href={item.feature.href || item.href} tabIndex={open === i ? 0 : -1}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.feature.image} alt="" loading="lazy" />
                    <div><h3>{item.feature.title}</h3>{item.feature.text ? <p>{item.feature.text}</p> : null}</div>
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        ) : null)}
      </header>
      <div className={`scrim${open !== null || drawer ? " on" : ""}${drawer ? " dr" : ""}`} aria-hidden="true" onClick={closeAll} />
      <div id="drawer" ref={drawerRef} className={`drawer${drawer ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!drawer}>
        <div className="dr-head">
          <Link className="mark" href="/" tabIndex={drawer ? 0 : -1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo} alt="" width={40} height={36} />
            <span>Down Syndrome<br />Foundation Uganda</span>
          </Link>
          <button type="button" className="cbtn" aria-label="Close menu" tabIndex={drawer ? 0 : -1} onClick={() => { setDrawer(false); burger.current?.focus(); }}><Close /></button>
        </div>
        <nav className="dr-body" aria-label="Mobile">
          <ul className="dr-list">
            {nav.map((item, i) => (
              <li key={i}>
                {item.children?.length ? (
                  <>
                    <button type="button" className="dr-row" aria-expanded={acc === i} aria-controls={`acc${i}`} tabIndex={drawer ? 0 : -1} onClick={() => setAcc(acc === i ? null : i)}>
                      {item.label}<Chevron />
                    </button>
                    <div id={`acc${i}`} className={`dr-sub${acc === i ? " open" : ""}`}>
                      <div>
                        <ul>
                          <li style={cv("blue")}><Link href={item.href} tabIndex={drawer && acc === i ? 0 : -1}><b>All of {item.label.toLowerCase()}</b></Link></li>
                          {item.children.map((c, j) => (
                            <li key={j} style={cv(COLOURS[j % COLOURS.length])}>
                              <Link href={c.href} tabIndex={drawer && acc === i ? 0 : -1}><b>{c.label}</b>{c.text ? <span>{c.text}</span> : null}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link className="dr-row" href={item.href} tabIndex={drawer ? 0 : -1} aria-current={isCurrent(path, item.href) ? "page" : undefined}>{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="dr-foot">
          <Link className="btn btn--blue" href="/donate" tabIndex={drawer ? 0 : -1}>Donate</Link>
          {site.phone ? <p>Call or WhatsApp <a href={`tel:${site.tel}`} tabIndex={drawer ? 0 : -1}>{site.phone}</a></p> : null}
          {site.email ? <p><a href={`mailto:${site.email}`} tabIndex={drawer ? 0 : -1}>{site.email}</a></p> : null}
        </div>
      </div>
    </>
  );
}
