// Usage:
//   node scripts/hash-admin-password.mjs "kata-sandi-panjang-anda"
// Prints an ADMIN_PASSWORD_HASH value for .env.local / .dev.vars / Worker secrets.
// Uses the same PBKDF2-SHA256 parameters as src/lib/cms/auth.ts.

import { webcrypto as crypto } from "node:crypto";

const password = process.argv[2];
if (!password) {
  console.error('Pemakaian: node scripts/hash-admin-password.mjs "<kata-sandi>"');
  process.exit(1);
}
if (password.length < 12) {
  console.error("Kata sandi minimal 12 karakter untuk akun editorial.");
  process.exit(1);
}

// Cloudflare Workers WebCrypto supports at most 100,000 PBKDF2 iterations.
const ITERATIONS = 100_000;

function base64url(bytes) {
  return Buffer.from(bytes).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
  "deriveBits",
]);
const bits = await crypto.subtle.deriveBits(
  { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
  key,
  256,
);
// Colon separators avoid `$` so Next.js / dotenv never expands `$sha256` etc.
const hash = `pbkdf2:sha256:${ITERATIONS}:${base64url(salt)}:${base64url(new Uint8Array(bits))}`;

const secretBytes = crypto.getRandomValues(new Uint8Array(32));
const secret = base64url(secretBytes);

console.log("ADMIN_PASSWORD_HASH=" + hash);
console.log("AUTH_SECRET=" + secret);
console.log("");
console.log("Salin keduanya ke .env.local (next dev / next start) dan .dev.vars (wrangler preview),");
console.log("lalu atur ADMIN_EMAIL. Untuk produksi gunakan `wrangler secret put`.");
