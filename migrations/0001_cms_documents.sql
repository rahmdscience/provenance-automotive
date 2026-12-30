-- PROVENANCE Editorial Desk (CMS) schema for Cloudflare D1.
-- Apply with:
--   wrangler d1 migrations apply CMS_DB --local
--   wrangler d1 migrations apply CMS_DB --remote
-- (The app also creates these objects lazily on first query.)

CREATE TABLE IF NOT EXISTS cms_documents (
  kind TEXT NOT NULL,
  id TEXT NOT NULL,
  slug TEXT,
  status TEXT,
  scheduled_at TEXT,
  updated_at TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (kind, id)
);

CREATE INDEX IF NOT EXISTS idx_cms_documents_kind_slug
  ON cms_documents (kind, slug);
