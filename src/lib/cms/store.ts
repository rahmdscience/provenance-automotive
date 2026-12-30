import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Storage layer for the PROVENANCE Editorial Desk.
 *
 * - On Cloudflare Workers: D1 (`CMS_DB`) holds JSON documents; R2
 *   (`CMS_MEDIA`) holds uploaded media bytes.
 * - In local Node development / `next start`: JSON documents and media bytes
 *   live under `<project>/.cms/` (gitignored), so the CMS works without any
 *   Cloudflare account.
 *
 * The document table is intentionally generic (`kind`, `id`, `slug`, `status`,
 * `scheduled_at`, `data`) so articles, category overrides and media records
 * share one small, auditable store.
 */

export interface StoredDocument<T = unknown> {
  kind: string;
  id: string;
  slug: string | null;
  status: string | null;
  scheduledAt: string | null;
  updatedAt: string;
  data: T;
}

export const DOCUMENT_KINDS = {
  article: "article",
  category: "category",
  media: "media",
} as const;

/* -------------------------------------------------------------------------- */
/* Minimal structural types for the Cloudflare bindings                       */
/* -------------------------------------------------------------------------- */

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  run(): Promise<unknown>;
}

interface D1Database {
  prepare(sql: string): D1PreparedStatement;
}

interface R2ObjectBody {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpMetadata?: { contentType?: string };
}

interface R2Bucket {
  put(
    key: string,
    value: ArrayBuffer | ArrayBufferView,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<R2ObjectBody | null>;
  delete(key: string): Promise<void>;
}

interface CmsBindings {
  CMS_DB?: D1Database;
  CMS_MEDIA?: R2Bucket;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD_HASH?: string;
  AUTH_SECRET?: string;
}

function getBindings(): CmsBindings | null {
  try {
    const context = getCloudflareContext();
    return (context.env ?? null) as CmsBindings | null;
  } catch {
    return null;
  }
}

/** Reads a secret from Cloudflare bindings first, then from `process.env`. */
export function getCmsConfig(name: "ADMIN_EMAIL" | "ADMIN_PASSWORD_HASH" | "AUTH_SECRET"): string | undefined {
  const bindings = getBindings();
  const fromBindings = bindings?.[name];
  if (typeof fromBindings === "string" && fromBindings.trim()) return fromBindings.trim();
  const fromProcess = process.env[name];
  return fromProcess && fromProcess.trim() ? fromProcess.trim() : undefined;
}

/* -------------------------------------------------------------------------- */
/* Cloudflare D1 + R2 backend                                                 */
/* -------------------------------------------------------------------------- */

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS cms_documents (
    kind TEXT NOT NULL,
    id TEXT NOT NULL,
    slug TEXT,
    status TEXT,
    scheduled_at TEXT,
    updated_at TEXT NOT NULL,
    data TEXT NOT NULL,
    PRIMARY KEY (kind, id)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_cms_documents_kind_slug ON cms_documents (kind, slug)`,
];

const SCHEMA_PROMISE_KEY = "__provenanceCmsSchemaPromise";

interface D1Row {
  kind: string;
  id: string;
  slug: string | null;
  status: string | null;
  scheduled_at: string | null;
  updated_at: string;
  data?: string;
}

function rowToDocument<T>(row: D1Row): StoredDocument<T> {
  return {
    kind: row.kind,
    id: row.id,
    slug: row.slug ?? null,
    status: row.status ?? null,
    scheduledAt: row.scheduled_at ?? null,
    updatedAt: row.updated_at,
    data: row.data ? (JSON.parse(row.data) as T) : (null as T),
  };
}

function ensureD1Schema(db: D1Database): Promise<void> {
  const holder = globalThis as unknown as Record<string, Promise<void> | undefined>;
  if (!holder[SCHEMA_PROMISE_KEY]) {
    holder[SCHEMA_PROMISE_KEY] = (async () => {
      for (const sql of SCHEMA_STATEMENTS) {
        await db.prepare(sql).run();
      }
    })().catch((error) => {
      holder[SCHEMA_PROMISE_KEY] = undefined;
      throw error;
    });
  }
  return holder[SCHEMA_PROMISE_KEY]!;
}

async function d1ListDocuments<T>(db: D1Database, kind: string, withData: boolean): Promise<StoredDocument<T>[]> {
  await ensureD1Schema(db);
  const columns = withData
    ? "kind, id, slug, status, scheduled_at, updated_at, data"
    : "kind, id, slug, status, scheduled_at, updated_at";
  const { results } = await db
    .prepare(`SELECT ${columns} FROM cms_documents WHERE kind = ? ORDER BY updated_at DESC, id ASC`)
    .bind(kind)
    .all<D1Row>();
  return (results ?? []).map((row) => rowToDocument<T>(row));
}

async function d1GetDocument<T>(db: D1Database, kind: string, id: string): Promise<StoredDocument<T> | null> {
  await ensureD1Schema(db);
  const row = await db
    .prepare(
      "SELECT kind, id, slug, status, scheduled_at, updated_at, data FROM cms_documents WHERE kind = ? AND id = ?",
    )
    .bind(kind, id)
    .first<D1Row>();
  return row ? rowToDocument<T>(row) : null;
}

async function d1PutDocument(db: D1Database, doc: StoredDocument): Promise<void> {
  await ensureD1Schema(db);
  await db
    .prepare(
      `INSERT INTO cms_documents (kind, id, slug, status, scheduled_at, updated_at, data)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(kind, id) DO UPDATE SET
         slug = excluded.slug,
         status = excluded.status,
         scheduled_at = excluded.scheduled_at,
         updated_at = excluded.updated_at,
         data = excluded.data`,
    )
    .bind(
      doc.kind,
      doc.id,
      doc.slug,
      doc.status,
      doc.scheduledAt,
      doc.updatedAt,
      JSON.stringify(doc.data),
    )
    .run();
}

async function d1DeleteDocument(db: D1Database, kind: string, id: string): Promise<void> {
  await ensureD1Schema(db);
  await db.prepare("DELETE FROM cms_documents WHERE kind = ? AND id = ?").bind(kind, id).run();
}

/* -------------------------------------------------------------------------- */
/* Local filesystem backend (Node dev / next start)                           */
/* -------------------------------------------------------------------------- */

interface LocalState {
  documents: Record<string, StoredDocument>;
}

const LOCAL_QUEUE_KEY = "__provenanceCmsLocalQueue";

function localRoot(): string {
  return process.env.CMS_LOCAL_DIR || `${process.cwd()}/.cms`;
}

async function loadLocalState(): Promise<LocalState> {
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const file = path.join(localRoot(), "documents.json");
  try {
    const raw = await fs.readFile(file, "utf8");
    const parsed = JSON.parse(raw) as LocalState;
    if (parsed && typeof parsed.documents === "object" && parsed.documents) return parsed;
    return { documents: {} };
  } catch {
    return { documents: {} };
  }
}

async function saveLocalState(state: LocalState): Promise<void> {
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const dir = localRoot();
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, "documents.json");
  const tmp = path.join(dir, `documents.${process.pid}.${Date.now()}.tmp`);
  await fs.writeFile(tmp, JSON.stringify(state, null, 2), "utf8");
  await fs.rename(tmp, file);
}

/** Serialize local read-modify-write operations within this process. */
function withLocalLock<T>(task: () => Promise<T>): Promise<T> {
  const holder = globalThis as unknown as Record<string, Promise<unknown> | undefined>;
  const previous = holder[LOCAL_QUEUE_KEY] ?? Promise.resolve();
  const next = previous.then(task, task);
  holder[LOCAL_QUEUE_KEY] = next.catch(() => undefined);
  return next;
}

/* -------------------------------------------------------------------------- */
/* Public store API                                                           */
/* -------------------------------------------------------------------------- */

function d1OrNull(bindings: CmsBindings | null): D1Database | null {
  if (!bindings) return null;
  if (!bindings.CMS_DB) {
    throw new Error(
      "Binding CMS_DB (Cloudflare D1) tidak ditemukan di lingkungan Worker. Periksa wrangler.jsonc.",
    );
  }
  return bindings.CMS_DB;
}

export async function listDocuments<T = unknown>(
  kind: string,
  options: { withData?: boolean } = {},
): Promise<StoredDocument<T>[]> {
  const bindings = getBindings();
  if (bindings) {
    const db = d1OrNull(bindings);
    if (!db) return [];
    return d1ListDocuments<T>(db, kind, options.withData !== false);
  }
  const state = await loadLocalState();
  const docs = Object.values(state.documents)
    .filter((doc) => doc.kind === kind)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.id.localeCompare(b.id));
  return docs.map((doc) =>
    options.withData === false ? ({ ...doc, data: null as T } as StoredDocument<T>) : (doc as StoredDocument<T>),
  );
}

export async function getDocument<T = unknown>(
  kind: string,
  id: string,
): Promise<StoredDocument<T> | null> {
  const bindings = getBindings();
  if (bindings) {
    const db = d1OrNull(bindings);
    if (!db) return null;
    return d1GetDocument<T>(db, kind, id);
  }
  const state = await loadLocalState();
  return (state.documents[`${kind}:${id}`] as StoredDocument<T> | undefined) ?? null;
}

export async function putDocument<T = unknown>(doc: StoredDocument<T>): Promise<void> {
  const bindings = getBindings();
  if (bindings) {
    const db = d1OrNull(bindings);
    if (!db) return;
    await d1PutDocument(db, doc as StoredDocument);
    return;
  }
  await withLocalLock(async () => {
    const state = await loadLocalState();
    state.documents[`${doc.kind}:${doc.id}`] = doc as StoredDocument;
    await saveLocalState(state);
  });
}

export async function deleteDocument(kind: string, id: string): Promise<void> {
  const bindings = getBindings();
  if (bindings) {
    const db = d1OrNull(bindings);
    if (!db) return;
    await d1DeleteDocument(db, kind, id);
    return;
  }
  await withLocalLock(async () => {
    const state = await loadLocalState();
    delete state.documents[`${kind}:${id}`];
    await saveLocalState(state);
  });
}

/* ------------------------------- Media bytes ------------------------------ */

export async function putMediaBytes(
  key: string,
  bytes: ArrayBuffer,
  contentType: string,
): Promise<void> {
  const bindings = getBindings();
  if (bindings) {
    if (!bindings.CMS_MEDIA) {
      throw new Error(
        "Binding CMS_MEDIA (Cloudflare R2) tidak ditemukan di lingkungan Worker. Periksa wrangler.jsonc.",
      );
    }
    await bindings.CMS_MEDIA.put(key, bytes, { httpMetadata: { contentType } });
    return;
  }
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const dir = path.join(localRoot(), "media");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, key), new Uint8Array(bytes));
}

export async function getMediaBytes(
  key: string,
): Promise<{ bytes: ArrayBuffer; contentType?: string } | null> {
  const bindings = getBindings();
  if (bindings) {
    if (!bindings.CMS_MEDIA) return null;
    const object = await bindings.CMS_MEDIA.get(key);
    if (!object) return null;
    return { bytes: await object.arrayBuffer(), contentType: object.httpMetadata?.contentType };
  }
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  try {
    const file = await fs.readFile(path.join(localRoot(), "media", key));
    const copy = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
    return { bytes: copy };
  } catch {
    return null;
  }
}

export async function deleteMediaBytes(key: string): Promise<void> {
  const bindings = getBindings();
  if (bindings) {
    if (!bindings.CMS_MEDIA) return;
    await bindings.CMS_MEDIA.delete(key);
    return;
  }
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  try {
    await fs.unlink(path.join(localRoot(), "media", key));
  } catch {
    /* already gone */
  }
}
