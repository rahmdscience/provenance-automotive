import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getCmsConfig } from "./store";
import {
  ADMIN_COOKIE,
  SESSION_TTL_SECONDS,
  base64UrlToBytes,
  bytesToBase64Url,
  createAdminSessionToken,
  verifyAdminSessionToken,
  type AdminSession,
} from "./session-token";

export { ADMIN_COOKIE };
export type { AdminSession };

// Cloudflare Workers WebCrypto caps PBKDF2 at 100,000 iterations; anything
// higher throws inside deriveBits, which used to make production logins fail.
const PBKDF2_ITERATIONS = 100_000;

/* ------------------------------ Encoding utils ----------------------------- */

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

const encoder = new TextEncoder();

async function derivePasswordHash(
  password: string,
  salt: Uint8Array,
  iterations: number,
): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: salt as unknown as BufferSource,
      iterations,
    },
    key,
    256,
  );
  return new Uint8Array(bits);
}

/**
 * Generates a storable password hash (`pbkdf2:sha256:iterations:salt:hash`).
 * Colon separators avoid `$` so `.env` loaders cannot expand `$sha256` etc.
 */
export async function hashAdminPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePasswordHash(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2:sha256:${PBKDF2_ITERATIONS}:${bytesToBase64Url(salt)}:${bytesToBase64Url(hash)}`;
}

async function verifyAdminPassword(password: string, stored: string): Promise<boolean> {
  // Accept legacy `$`-separated hashes as well as the env-safe `:` format.
  const parts = stored.split(/[$:]/);
  if (parts.length !== 5 || parts[0] !== "pbkdf2" || parts[1] !== "sha256") return false;
  const iterations = Number(parts[2]);
  if (!Number.isFinite(iterations) || iterations < 10_000) return false;
  try {
    const salt = base64UrlToBytes(parts[3]);
    const expected = base64UrlToBytes(parts[4]);
    const actual = await derivePasswordHash(password, salt, iterations);
    return timingSafeEqual(new Uint8Array(actual), new Uint8Array(expected));
  } catch {
    return false;
  }
}

/* ------------------------------- Login throttle ---------------------------- */

interface ThrottleEntry {
  failures: number;
  resetAt: number;
}

const throttleStore: Map<string, ThrottleEntry> =
  ((globalThis as unknown as { __cmsLoginThrottle?: Map<string, ThrottleEntry> }).__cmsLoginThrottle ??=
    new Map());

const MAX_FAILURES = 8;
const THROTTLE_WINDOW_MS = 10 * 60 * 1000;

/* ------------------------------- Public helpers ---------------------------- */

export function isAdminAuthConfigured(): boolean {
  const email = getCmsConfig("ADMIN_EMAIL");
  const hash = getCmsConfig("ADMIN_PASSWORD_HASH");
  const secret = getCmsConfig("AUTH_SECRET");
  return Boolean(email && hash && secret && secret.length >= 24);
}

async function secureCookieForRequest(): Promise<boolean> {
  try {
    const headerList = await headers();
    const proto = headerList.get("x-forwarded-proto")?.split(",")[0]?.trim();
    if (proto) return proto === "https";
    const host = headerList.get("host") ?? "";
    return !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host);
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  return verifyAdminSessionToken(token);
}

/** Cached per-request variant for layouts/pages. */
export const getCurrentAdmin = cache(async (): Promise<AdminSession | null> => getAdminSession());

export async function requireAdminPage(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function requireAdminAction(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) throw new Error("Sesi admin tidak valid atau sudah berakhir. Silakan masuk kembali.");
  return session;
}

export async function getAdminSessionForRoute(): Promise<AdminSession | null> {
  return getAdminSession();
}

export async function loginAdmin(
  emailInput: string,
  password: string,
  clientKey = "admin",
): Promise<{ ok: true; email: string } | { ok: false; error: string }> {
  if (!isAdminAuthConfigured()) {
    return {
      ok: false,
      error:
        "CMS belum dikonfigurasi. Atur ADMIN_EMAIL, ADMIN_PASSWORD_HASH, dan AUTH_SECRET di .env.local atau secret Worker.",
    };
  }
  const email = emailInput.trim().toLowerCase();
  const key = `${email || "kosong"}|${clientKey}`;
  const now = Date.now();
  const entry = throttleStore.get(key);
  if (entry && entry.resetAt > now && entry.failures >= MAX_FAILURES) {
    return { ok: false, error: "Terlalu banyak percobaan masuk. Coba lagi beberapa menit lagi." };
  }

  const configuredEmail = (getCmsConfig("ADMIN_EMAIL") ?? "").trim().toLowerCase();
  const configuredHash = getCmsConfig("ADMIN_PASSWORD_HASH") ?? "";
  let valid = false;
  if (email === configuredEmail && password.length > 0) {
    valid = await verifyAdminPassword(password, configuredHash);
  } else if (password.length > 0) {
    // Perform equivalent work for unknown emails to keep timing uniform.
    await verifyAdminPassword(password, configuredHash);
  }
  if (!valid) {
    const current = throttleStore.get(key);
    const base = current && current.resetAt > now ? current : { failures: 0, resetAt: now + THROTTLE_WINDOW_MS };
    throttleStore.set(key, { failures: base.failures + 1, resetAt: base.resetAt });
    return { ok: false, error: "Email atau kata sandi tidak cocok." };
  }

  throttleStore.delete(key);
  const token = await createAdminSessionToken(email);
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: await secureCookieForRequest(),
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  return { ok: true, email };
}

export async function logoutAdmin(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}
