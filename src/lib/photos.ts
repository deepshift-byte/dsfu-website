import { db } from "@/lib/db";

// Turns a page's list of photo addresses into photos with captions taken from the gallery library.
// Gallery lists are stored as JSON arrays of photo addresses.
export function asList(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
}

export async function photosFor(list: unknown, skip?: string) {
  const urls = asList(list).filter(u => u !== skip);
  if (!urls.length) return [];
  const known = await db.photo.findMany({ where: { image: { in: urls } } });
  return urls.map((u, i) => {
    const k = known.find(p => p.image === u);
    return { id: `${i}-${u}`, image: u, caption: k?.caption ?? "", category: k?.category ?? "families" };
  });
}
