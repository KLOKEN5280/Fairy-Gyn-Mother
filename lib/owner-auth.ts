import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const OWNER_COOKIE = "fgm_owner";
const MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

function secret(): string {
  const s = process.env.OWNER_SESSION_SECRET;
  if (!s) throw new Error("OWNER_SESSION_SECRET is not set");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(candidate: string): boolean {
  const real = process.env.OWNER_PASSWORD;
  if (!real) return false;
  return safeEqual(sign(candidate), sign(real));
}

export function makeSessionToken(): { value: string; maxAge: number } {
  const expires = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const payload = `owner.${expires}`;
  return { value: `${payload}.${sign(payload)}`, maxAge: MAX_AGE_SECONDS };
}

export async function isOwner(): Promise<boolean> {
  const token = (await cookies()).get(OWNER_COOKIE)?.value;
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [who, exp, sig] = parts;
  if (who !== "owner" || Number(exp) < Date.now() / 1000) return false;
  try {
    return safeEqual(sig, sign(`${who}.${exp}`));
  } catch {
    return false;
  }
}
