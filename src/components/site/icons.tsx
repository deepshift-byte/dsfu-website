export const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
);
export const LArrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" /></svg>
);
export const Chevron = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
);
export const Close = () => (
  <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Play = () => (
  <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
);
export const COLOURS = ["coral", "sun", "sky", "mint", "pink", "tang"] as const;
export const cv = (c?: string) => ({ "--c": `var(--${c || "sun"})` }) as React.CSSProperties;
