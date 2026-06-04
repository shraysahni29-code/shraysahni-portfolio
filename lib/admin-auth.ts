import crypto from "node:crypto";
import { cookies } from "next/headers";

const ADMIN_COOKIE = "portfolio_admin_session";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "shraysahni29@gmail.com";
const ADMIN_PHONE = process.env.ADMIN_PHONE ?? "9899808888";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "1234567";
const ADMIN_SECRET = process.env.ADMIN_SECRET ?? "change-this-admin-secret";

function sign(value: string): string {
  return crypto.createHmac("sha256", ADMIN_SECRET).update(value).digest("hex");
}

export function validateAdminCredentials(email: string, phone: string, password: string): boolean {
  return email === ADMIN_EMAIL && phone === ADMIN_PHONE && password === ADMIN_PASSWORD;
}

export async function createAdminSession(): Promise<void> {
  const issuedAt = Date.now().toString();
  const payload = `admin:${issuedAt}`;
  const token = `${payload}.${sign(payload)}`;
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!token) return false;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  const expected = sign(payload);
  if (expected !== signature) return false;
  return payload.startsWith("admin:");
}

