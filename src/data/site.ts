/**
 * Canonical site origin used for metadata, sitemap and robots.
 * Override with NEXT_PUBLIC_SITE_URL in production (e.g. https://your-domain.tld).
 * The `.example` TLD is reserved and only a safe placeholder for local/demo builds.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://provenance.example"
).replace(/\/+$/, "");
