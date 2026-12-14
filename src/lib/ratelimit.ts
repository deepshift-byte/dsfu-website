import { db } from "./db";

// Returns true when the bucket is over its limit within the window. Stored in Postgres, so it works on serverless hosts.
export async function limited(bucket: string, max: number, windowMinutes: number) {
  const since = new Date(Date.now() - windowMinutes * 60_000);
  const n = await db.rateLimit.count({ where: { bucket, createdAt: { gte: since } } });
  if (n >= max) return true;
  await db.rateLimit.create({ data: { bucket } });
  if (Math.random() < 0.05) await db.rateLimit.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 86_400_000) } } });
  return false;
}
