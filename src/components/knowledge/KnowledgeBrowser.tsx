"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import {
  ChevronDown,
  CircleAlert,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { KnowledgeSearchItem } from "@/data/under-the-hood";
import { ArticleCard } from "./ArticleCard";

type SortKey = "newest" | "updated" | "az" | "reading";

interface BrowserCategory {
  slug: string;
  id: string;
  code: string;
  name: string;
  label: string;
}

interface KnowledgeBrowserProps {
  items: KnowledgeSearchItem[];
  categories: BrowserCategory[];
}

interface BrowserState {
  query: string;
  category: string;
  difficulty: string;
  type: string;
  tag: string;
  sort: SortKey;
}

const defaultState: BrowserState = {
  query: "",
  category: "all",
  difficulty: "all",
  type: "all",
  tag: "all",
  sort: "newest",
};

const DIFFICULTY_VALUES = ["Beginner", "Intermediate", "Advanced"] as const;
const SORT_KEYS: SortKey[] = ["newest", "updated", "az", "reading"];

const selectClass =
  "input-square w-full appearance-none pr-9 font-mono text-[11px] uppercase tracking-[0.08em]";

const quickSuggestions = ["turbo", "torsi", "rotary", "downforce", "JDM", "rem"];

/* -------------------------------------------------------------------------- */
/* URL-as-state store (same pattern as CollectionBrowser)                     */
/* The query string is the single source of truth for search, filters, tags   */
/* and sort. The server renders the neutral default; after hydration React    */
/* reads the live URL through useSyncExternalStore, so the archive index      */
/* stays fully static while every view remains shareable and restorable.      */
/* -------------------------------------------------------------------------- */

const searchListeners = new Set<() => void>();

function subscribeSearch(onChange: () => void): () => void {
  searchListeners.add(onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    searchListeners.delete(onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function getSearchSnapshot(): string {
  return window.location.search;
}

function getSearchServerSnapshot(): string {
  return "";
}

function applyBrowserSearch(queryString: string) {
  const qs = queryString ? `?${queryString}` : "";
  const nextUrl = `${window.location.pathname}${qs}${window.location.hash}`;
  window.history.replaceState(null, "", nextUrl);
  searchListeners.forEach((listener) => listener());
}

function buildSearch(state: BrowserState): string {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set("q", state.query);
  if (state.category !== "all") params.set("category", state.category);
  if (state.difficulty !== "all") params.set("difficulty", state.difficulty);
  if (state.type !== "all") params.set("type", state.type);
  if (state.tag !== "all") params.set("tag", state.tag);
  if (state.sort !== "newest") params.set("sort", state.sort);
  return params.toString();
}

interface BrowserUrlOptions {
  categorySlugs: string[];
  typeValues: string[];
  tagValues: string[];
}

function parseBrowserState(search: string, opts: BrowserUrlOptions): BrowserState {
  const params = new URLSearchParams(search);
  const state: BrowserState = { ...defaultState };
  const q = params.get("q");
  if (q) state.query = q;
  const category = params.get("category");
  if (category && opts.categorySlugs.includes(category)) state.category = category;
  const difficulty = params.get("difficulty");
  if (difficulty && (DIFFICULTY_VALUES as readonly string[]).includes(difficulty)) {
    state.difficulty = difficulty;
  }
  const type = params.get("type");
  if (type && opts.typeValues.includes(type)) state.type = type;
  const tag = params.get("tag");
  if (tag && opts.tagValues.includes(tag)) state.tag = tag;
  const sort = params.get("sort");
  if (sort && (SORT_KEYS as string[]).includes(sort)) state.sort = sort as SortKey;
  return state;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function KnowledgeBrowser({ items, categories }: KnowledgeBrowserProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const typeValues = useMemo(
    () => Array.from(new Set(items.map((item) => item.contentType))).sort((a, b) => a.localeCompare(b)),
    [items],
  );
  const tagValues = useMemo(
    () =>
      Array.from(new Set(items.flatMap((item) => item.tags))).sort((a, b) => a.localeCompare(b, "id")),
    [items],
  );
  const difficultyValues = useMemo(
    () => DIFFICULTY_VALUES.filter((value) => items.some((item) => item.difficulty === value)),
    [items],
  );

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) map.set(item.categorySlug, (map.get(item.categorySlug) ?? 0) + 1);
    return map;
  }, [items]);
  const typeCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) map.set(item.contentType, (map.get(item.contentType) ?? 0) + 1);
    return map;
  }, [items]);
  const difficultyCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) map.set(item.difficulty, (map.get(item.difficulty) ?? 0) + 1);
    return map;
  }, [items]);

  /** Pre-normalised haystacks, computed once per archive snapshot. */
  const indexed = useMemo(
    () => items.map((item) => ({ item, haystack: normalize(item.searchText) })),
    [items],
  );

  const searchString = useSyncExternalStore(
    subscribeSearch,
    getSearchSnapshot,
    getSearchServerSnapshot,
  );

  const state = useMemo(
    () =>
      parseBrowserState(searchString, {
        categorySlugs: categories.map((category) => category.slug),
        typeValues,
        tagValues,
      }),
    [searchString, categories, typeValues, tagValues],
  );

  const set = <K extends keyof BrowserState>(key: K, value: BrowserState[K]) =>
    applyBrowserSearch(buildSearch({ ...state, [key]: value }));

  // Deep link ?focus=search: move focus to the search field once on mount.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("focus") !== "search") return;
    const timer = window.setTimeout(() => {
      searchRef.current?.focus({ preventScroll: true });
      searchRef.current?.scrollIntoView({ block: "center" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  const reset = () =>
    applyBrowserSearch(buildSearch({ ...defaultState, sort: state.sort }));

  const clearQuery = () => {
    set("query", "");
    searchRef.current?.focus();
  };

  const results = useMemo(() => {
    const tokens = normalize(state.query.trim())
      .split(/\s+/)
      .filter(Boolean);

    const list = indexed.filter(({ item, haystack }) => {
      if (state.category !== "all" && item.categorySlug !== state.category) return false;
      if (state.difficulty !== "all" && item.difficulty !== state.difficulty) return false;
      if (state.type !== "all" && item.contentType !== state.type) return false;
      if (state.tag !== "all" && !item.tags.includes(state.tag)) return false;
      if (tokens.length > 0 && !tokens.every((token) => haystack.includes(token))) return false;
      return true;
    }).map(({ item }) => item);

    const sorted = [...list];
    switch (state.sort) {
      case "updated":
        sorted.sort(
          (a, b) =>
            (b.updatedAt || b.publishedAt).localeCompare(a.updatedAt || a.publishedAt) ||
            a.title.localeCompare(b.title, "id"),
        );
        break;
      case "az":
        sorted.sort((a, b) => a.title.localeCompare(b.title, "id") || a.id.localeCompare(b.id));
        break;
      case "reading":
        sorted.sort(
          (a, b) => a.readingMinutes - b.readingMinutes || a.title.localeCompare(b.title, "id"),
        );
        break;
      default:
        sorted.sort(
          (a, b) =>
            (b.publishedAt || "").localeCompare(a.publishedAt || "") || a.id.localeCompare(b.id),
        );
    }
    return sorted;
  }, [indexed, state]);

  const activeCategory = categories.find((category) => category.slug === state.category);
  const chips: { key: "query" | "category" | "difficulty" | "type" | "tag"; label: string }[] = [];
  if (state.query.trim()) chips.push({ key: "query", label: `Pencarian: “${state.query.trim()}”` });
  if (activeCategory) chips.push({ key: "category", label: `Kategori: ${activeCategory.label}` });
  if (state.difficulty !== "all") chips.push({ key: "difficulty", label: `Tingkat: ${state.difficulty}` });
  if (state.type !== "all") chips.push({ key: "type", label: `Jenis: ${state.type}` });
  if (state.tag !== "all") chips.push({ key: "tag", label: `Topik: ${state.tag}` });

  const hasActiveFilters = chips.length > 0;

  return (
    <div>
      {/* Toolbar */}
      <section
        aria-label="Pencarian dan filter arsip pengetahuan"
        className="border border-ink/20 bg-ivory"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 px-5 py-3.5 sm:px-6">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
            <SlidersHorizontal size={13} strokeWidth={1.75} aria-hidden />
            Pencarian &amp; Filter Arsip
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {String(items.length).padStart(2, "0")} berkas terindeks
          </p>
        </div>

        <div className="px-5 py-5 sm:px-6 sm:py-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            <div className="sm:col-span-2 lg:col-span-4">
              <label
                htmlFor="knowledge-search"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Cari di arsip pengetahuan
              </label>
              <div className="relative">
                <Search
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  ref={searchRef}
                  id="knowledge-search"
                  type="search"
                  value={state.query}
                  onChange={(event) => set("query", event.target.value)}
                  placeholder="Judul, istilah teknis, kategori, tag…"
                  className="input-square pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden"
                  autoComplete="off"
                  spellCheck={false}
                />
                {state.query && (
                  <button
                    type="button"
                    onClick={clearQuery}
                    aria-label="Hapus pencarian"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted transition-colors hover:text-red"
                  >
                    <X size={16} strokeWidth={1.75} aria-hidden />
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="knowledge-filter-category"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Kategori
              </label>
              <div className="relative">
                <select
                  id="knowledge-filter-category"
                  value={state.category}
                  onChange={(event) => set("category", event.target.value)}
                  className={selectClass}
                >
                  <option value="all">Semua kategori</option>
                  {categories.map((category) => (
                    <option key={category.slug} value={category.slug}>
                      {category.code} · {category.label} ({categoryCounts.get(category.slug) ?? 0})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="knowledge-filter-difficulty"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Tingkat
              </label>
              <div className="relative">
                <select
                  id="knowledge-filter-difficulty"
                  value={state.difficulty}
                  onChange={(event) => set("difficulty", event.target.value)}
                  className={selectClass}
                >
                  <option value="all">Semua tingkat</option>
                  {difficultyValues.map((value) => (
                    <option key={value} value={value}>
                      {value} ({difficultyCounts.get(value) ?? 0})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="knowledge-filter-type"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Jenis konten
              </label>
              <div className="relative">
                <select
                  id="knowledge-filter-type"
                  value={state.type}
                  onChange={(event) => set("type", event.target.value)}
                  className={selectClass}
                >
                  <option value="all">Semua jenis</option>
                  {typeValues.map((value) => (
                    <option key={value} value={value}>
                      {value} ({typeCounts.get(value) ?? 0})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-ink/15 pt-5 md:flex-row md:items-end md:justify-between">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:flex md:items-end">
              <div className="sm:w-64">
                <label
                  htmlFor="knowledge-filter-tag"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                >
                  Topik / Tag
                </label>
                <div className="relative">
                  <select
                    id="knowledge-filter-tag"
                    value={state.tag}
                    onChange={(event) => set("tag", event.target.value)}
                    className={selectClass}
                  >
                    <option value="all">Semua topik</option>
                    {tagValues.map((tag) => (
                      <option key={tag} value={tag}>
                        {tag}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>

              <div className="sm:w-56">
                <label
                  htmlFor="knowledge-sort"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                >
                  Urutkan
                </label>
                <div className="relative">
                  <select
                    id="knowledge-sort"
                    value={state.sort}
                    onChange={(event) => set("sort", event.target.value as SortKey)}
                    className={selectClass}
                  >
                    <option value="newest">Terbaru diterbitkan</option>
                    <option value="updated">Terakhir diperbarui</option>
                    <option value="az">Judul (A–Z)</option>
                    <option value="reading">Paling singkat dibaca</option>
                  </select>
                  <ChevronDown
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted md:max-w-[240px] md:text-right">
              Pencarian mencakup judul, ringkasan, kategori, subkategori, tag, dan istilah teknis.
            </p>
          </div>

          {hasActiveFilters && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-ink/15 pt-4">
              <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Filter aktif ({chips.length})
              </span>
              {chips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => set(chip.key, chip.key === "query" ? "" : "all")}
                  className="inline-flex items-center gap-2 border border-ink/25 bg-paper px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
                >
                  {chip.label}
                  <X size={12} strokeWidth={2} aria-hidden />
                  <span className="sr-only">Hapus filter</span>
                </button>
              ))}
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-red underline decoration-red/40 underline-offset-4 transition-colors hover:decoration-red"
              >
                <RotateCcw size={12} strokeWidth={1.75} aria-hidden />
                Reset semua
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <div id="knowledge-results" className="mt-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p
            aria-live="polite"
            className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted"
          >
            Menampilkan <span className="text-ink">{String(results.length).padStart(2, "0")}</span> dari{" "}
            <span className="text-ink">{String(items.length).padStart(2, "0")}</span> berkas
          </p>
          {hasActiveFilters && (
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Filter aktif: {chips.length} ·{" "}
              <button
                type="button"
                onClick={reset}
                className="text-red underline decoration-red/40 underline-offset-4 transition-colors hover:decoration-red"
              >
                Reset
              </button>
            </p>
          )}
        </div>

        {results.length === 0 ? (
          <div className="border border-ink/25 bg-ivory px-6 py-14 sm:px-10 sm:py-16">
            <div className="mx-auto flex max-w-2xl flex-col items-start gap-6">
              <span className="flex h-14 w-14 items-center justify-center border border-ink/25 text-red">
                <CircleAlert size={24} strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  Hasil pencarian — 00 berkas
                </p>
                <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold uppercase leading-[0.95] text-ink">
                  No Matching Records
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/75">
                  Tidak ada berkas di arsip pengetahuan yang cocok dengan kata kunci dan filter saat
                  ini. Coba longgarkan salah satu filter, gunakan istilah yang lebih umum, atau reset
                  untuk melihat seluruh {items.length} berkas.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button type="button" onClick={reset} className="btn-square">
                  <RotateCcw size={14} strokeWidth={1.75} aria-hidden />
                  Reset filter
                </button>
                {state.query && (
                  <button
                    type="button"
                    onClick={() => {
                      clearQuery();
                    }}
                    className="link-editorial font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
                  >
                    Hapus kata kunci
                  </button>
                )}
              </div>
              <div className="w-full border-t border-ink/15 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Saran cepat
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {quickSuggestions.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() =>
                        applyBrowserSearch(
                          buildSearch({ ...defaultState, sort: state.sort, query: term }),
                        )
                      }
                      className="border border-ink/25 bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              data-reveal=""
              key={`${state.category}-${state.difficulty}-${state.type}-${state.tag}-${state.sort}`}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {results.map((item, index) => (
                <ArticleCard
                  key={item.slug}
                  card={item}
                  priority={index < 3}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  metaRight={`${item.categoryCode} · ${item.difficulty}`}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
