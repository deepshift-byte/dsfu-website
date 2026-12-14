import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { db } from "./db";

const COOKIE = "dsfu_session";
const secret = () => new TextEncoder().encode((process.env.APP_SECRET || "") + ":session");

export type SessionUser = { id: string; email: string; name: string; role: string };

export async function createSession(user: SessionUser) {
  const token = await new SignJWT({ sub: user.id, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function getUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    const u = await db.user.findUnique({ where: { id: String(payload.sub) } });
    return u ? { id: u.id, email: u.email, name: u.name, role: u.role } : null;
  } catch {
    return null;
  }
}

// Call at the top of every admin page and every admin server action.
export async function requireUser(role?: "admin"): Promise<SessionUser> {
  const u = await getUser();
  if (!u) redirect("/admin/login");
  if (role === "admin" && u.role !== "admin") redirect("/admin?denied=1");
  return u;
}

export const SESSION_COOKIE = COOKIE;
