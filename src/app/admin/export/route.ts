import { db } from "@/lib/db";
import { getUser } from "@/lib/auth";

// Download form messages as a spreadsheet file (CSV). /admin/export?f=newsletter for the email list.
export async function GET(req: Request) {
  if (!(await getUser())) return new Response("Please sign in.", { status: 401 });
  const f = new URL(req.url).searchParams.get("f") || "";
  const where: Record<string, unknown> = { archived: f === "archived" };
  if (["contact", "volunteer", "partner", "donate", "newsletter"].includes(f)) where.kind = f;
  const rows = await db.submission.findMany({ where, orderBy: { createdAt: "desc" } });
  const cell = (v: unknown) => {
    let s = v instanceof Date ? v.toISOString().slice(0, 16).replace("T", " ") : String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formulas
    return `"${s.replace(/"/g, '""')}"`;
  };
  const head = ["Received", "Type", "Name", "Email", "Phone", "About", "Message", "Read"];
  const body = rows.map(r => [r.createdAt, r.kind, r.name, r.email, r.phone, r.topic, r.message, r.read ? "yes" : "no"].map(cell).join(","));
  const name = `dosfu-${f || "messages"}-${new Date().toISOString().slice(0, 10)}.csv`;
  return new Response("﻿" + [head.join(","), ...body].join("\r\n"), {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${name}"`, "cache-control": "no-store" },
  });
}
