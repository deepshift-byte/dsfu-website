import "server-only";
import { randomBytes } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import sharp from "sharp";

// Saves an uploaded image as WebP (max 1800px wide) and returns its public URL.
// STORAGE_DRIVER=local writes to UPLOAD_DIR (default ./uploads) on a normal Node server or VPS, served by /uploads/[name].
// STORAGE_DRIVER=s3 writes to any S3-compatible bucket (Supabase Storage, Cloudflare R2, AWS S3).
export async function saveImage(file: File): Promise<{ url: string; width: number; height: number; size: number }> {
  if (!file.type.startsWith("image/")) throw new Error("Only image files can be uploaded");
  if (file.size > 12 * 1024 * 1024) throw new Error("Images must be under 12 MB");
  const input = Buffer.from(await file.arrayBuffer());
  const img = sharp(input).rotate().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 80 });
  const { data, info } = await img.toBuffer({ resolveWithObject: true });
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "image";
  const name = `${base}-${randomBytes(4).toString("hex")}.webp`;

  if ((process.env.STORAGE_DRIVER || "local") === "s3") {
    const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");
    const s3 = new S3Client({
      region: process.env.S3_REGION || "auto",
      endpoint: process.env.S3_ENDPOINT || undefined,
      forcePathStyle: true,
      credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID!, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY! },
    });
    const key = `uploads/${name}`;
    await s3.send(new PutObjectCommand({ Bucket: process.env.S3_BUCKET!, Key: key, Body: data, ContentType: "image/webp", CacheControl: "public, max-age=31536000" }));
    return { url: `${process.env.S3_PUBLIC_URL!.replace(/\/$/, "")}/${key}`, width: info.width, height: info.height, size: data.length };
  }
  const dir = uploadDir();
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), data);
  return { url: `/uploads/${name}`, width: info.width, height: info.height, size: data.length };
}

export function uploadDir() {
  return path.resolve(/* turbopackIgnore: true */ process.env.UPLOAD_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "uploads"));
}
