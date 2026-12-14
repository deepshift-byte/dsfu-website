"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Scroll reveals and number counters. Content is visible without JS; the "js" class opts in to the effects.
export default function Enhance() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("js");
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".rise:not(.in),.rv:not(.in)").forEach(el => io.observe(el));
    const cio = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const el = e.target as HTMLElement, end = +(el.dataset.count || 0), start = end > 1000 ? end - 40 : 0, suf = el.dataset.suffix || "", t0 = performance.now();
      if (rm || !Number.isFinite(end)) return;
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));
    return () => { io.disconnect(); cio.disconnect(); };
  }, [path]);
  return null;
}
