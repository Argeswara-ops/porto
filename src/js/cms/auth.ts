import type { AstroCookies } from "astro";
import { ADMIN_PASSWORD } from "astro:env/server";

import { kvDelete, kvGet, kvPut } from "./store";

const SESSION_COOKIE = "porto_admin_session";
const SESSION_PREFIX = "cms:session:";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function getConfiguredAdminPassword(): string | null {
  if (ADMIN_PASSWORD && ADMIN_PASSWORD.trim().length > 0) {
    return ADMIN_PASSWORD.trim();
  }
  // Convenient local-only default during `pnpm dev`; production requires setting ADMIN_PASSWORD.
  if (import.meta.env.DEV) {
    return "argeswara2026";
  }
  return null;
}

export function verifyAdminPassword(input: string): { ok: boolean; error?: string } {
  const expected = getConfiguredAdminPassword();
  if (!expected) {
    return {
      ok: false,
      error:
        "ADMIN_PASSWORD belum diatur di Cloudflare Worker Settings → Variables and Secrets (tambahkan secret bernama ADMIN_PASSWORD).",
    };
  }
  if (!safeEqual(input, expected)) {
    return { ok: false, error: "Password admin salah." };
  }
  return { ok: true };
}

export async function createAdminSession(cookies: AstroCookies, isHttps: boolean): Promise<void> {
  const token = crypto.randomUUID() + crypto.randomUUID().replaceAll("-", "");
  await kvPut(`${SESSION_PREFIX}${token}`, "1", SESSION_TTL_SECONDS);
  cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: isHttps,
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function isAdminAuthenticated(cookies: AstroCookies): Promise<boolean> {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (!token || token.length < 20) return false;
  const val = await kvGet(`${SESSION_PREFIX}${token}`);
  return val === "1";
}

export async function clearAdminSession(cookies: AstroCookies): Promise<void> {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    await kvDelete(`${SESSION_PREFIX}${token}`);
  }
  cookies.delete(SESSION_COOKIE, { path: "/" });
}
