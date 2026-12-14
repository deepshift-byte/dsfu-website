import "server-only";
import { readdir } from "fs/promises";
import path from "path";
import { db } from "@/lib/db";

// All images an editor can pick: uploads first, then the photos imported from the old website.
export async function imageLibrary(): Promise<string[]> {
  const uploads = await db.media.findMany({ orderBy: { createdAt: "desc" }, select: { url: true } });
  let builtIn: string[] = [];
  for (const dir of ["img", "img/team", "img/partners"]) {
    try {
      const files = await readdir(path.join(/* turbopackIgnore: true */ process.cwd(), "public", dir));
      builtIn = builtIn.concat(files.filter(f => /\.(webp|png|jpe?g)$/i.test(f)).map(f => `/${dir}/${f}`));
    } catch { /* folder missing on some hosts */ }
  }
  return [...new Set([...uploads.map(u => u.url), ...builtIn])];
}
