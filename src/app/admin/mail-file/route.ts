import { NextResponse, type NextRequest } from "next/server";
import { getUser } from "@/lib/auth";
import { getAttachment } from "@/lib/mailbox";

export const dynamic = "force-dynamic";

// Downloads one attachment of an email in the info@ mailbox. Signed-in admin users only.
export async function GET(req: NextRequest) {
  if (!(await getUser())) return NextResponse.redirect(new URL("/admin/login", req.url));
  const sp = req.nextUrl.searchParams;
  const a = await getAttachment(sp.get("folder") || "INBOX", Number(sp.get("uid")), Number(sp.get("i"))).catch(() => null);
  if (!a) return new NextResponse("Attachment not found.", { status: 404 });
  const name = a.filename.replace(/[\r\n"]/g, "");
  return new NextResponse(new Uint8Array(a.content), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${name.replace(/[^\x20-\x7e]/g, "_")}"; filename*=UTF-8''${encodeURIComponent(name)}`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
