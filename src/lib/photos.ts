import { db } from "@/lib/db";

// Turns a page's list of photo addresses into photos with captions taken from the gallery library.
export async function photosFor(list: string[], skip?: string) {
  const urls = list.filter(u => u !== skip);
  if (!urls.length) return [];
  const known = await db.photo.findMany({ where: { image: { in: urls } } });
  return urls.map((u, i) => {
    const k = known.find(p => p.image === u);
    return { id: `${i}-${u}`, image: u, caption: k?.caption ?? "", category: k?.category ?? "families" };
  });
}
