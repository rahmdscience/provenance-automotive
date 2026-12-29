"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  CircleAlert,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Category, CategoryId } from "@/data/categories";
import type { Vehicle } from "@/data/vehicles";
import { formatProduction } from "@/data/vehicles";

type SortKey = "archive" | "year-desc" | "year-asc" | "name-asc";
type ViewMode = "grid" | "list";

interface CollectionBrowserProps {
  vehicles: Vehicle[];
  categories: Category[];
}

interface FilterState {
  query: string;
  manufacturer: string;
  country: string;
  decade: string;
  category: string;
  sort: SortKey;
}

const defaultFilters: FilterState = {
  query: "",
  manufacturer: "all",
  country: "all",
  decade: "all",
  category: "all",
  sort: "archive",
};

const selectClass =
  "input-square appearance-none pr-9 font-mono text-[11px] uppercase tracking-[0.12em]";

function ResultCount({ shown, total }: { shown: number; total: number }) {
  return (
    <p aria-live="polite" className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
      Menampilkan <span className="text-ink">{String(shown).padStart(2, "0")}</span> dari{" "}
      <span className="text-ink">{String(total).padStart(2, "0")}</span> kendaraan
    </p>
  );
}

function SpecChip({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">{value}</dd>
    </div>
  );
}

function CatalogCard({
  vehicle,
  index,
  categoryName,
  extraCategories,
  priority,
}: {
  vehicle: Vehicle;
  index: number;
  categoryName: string;
  extraCategories: string[];
  priority: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col border border-ink/20 bg-ivory transition-colors duration-300 hover:border-ink/50">
      <div className="flex items-center justify-between gap-3 border-b border-ink/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        <span className="flex items-center gap-2 text-ink">
          <span aria-hidden className="h-1.5 w-1.5 bg-red" />
          {vehicle.archiveNumber}
        </span>
        <span>Entri {String(index).padStart(2, "0")}</span>
      </div>

      <Link
        href={`/vehicles/${vehicle.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-sand/25"
        tabIndex={-1}
        aria-hidden
      >
        <Image
          src={vehicle.heroImage}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <span className="absolute bottom-0 left-0 bg-paper/95 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink">
          {categoryName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span>{formatProduction(vehicle)}</span>
          <span aria-hidden className="h-px w-4 bg-ink/25" />
          <span>{vehicle.country}</span>
        </div>
        <h3 className="mt-2.5 font-display text-[clamp(1.45rem,2.2vw,1.85rem)] font-semibold uppercase leading-[0.98] text-ink">
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="transition-colors duration-300 hover:text-red focus-visible:text-red"
          >
            {vehicle.model}
          </Link>
        </h3>
        <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
          {vehicle.manufacturer} · {vehicle.modelCode}
        </p>
        <p className="mt-4 line-clamp-3 text-[13.5px] leading-relaxed text-ink/75">{vehicle.description}</p>

        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-ink/15 pt-4">
          <SpecChip label="Tenaga" value={vehicle.specifications.maxPower.split(" @")[0]} />
          <SpecChip label="Torsi" value={vehicle.specifications.maxTorque.split(" @")[0]} />
          <SpecChip label="Bobot" value={vehicle.specifications.weight.split(" (")[0]} />
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            {extraCategories.length > 0 ? extraCategories.join(" · ") : vehicle.vehicleClass}
          </p>
          <Link
            href={`/vehicles/${vehicle.slug}`}
            aria-label={`Buka arsip ${vehicle.manufacturer} ${vehicle.model}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/25 text-ink transition-all duration-300 group-hover:border-red group-hover:bg-red group-hover:text-ivory"
          >
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

function CatalogRow({
  vehicle,
  index,
  categoryName,
  extraCategories,
}: {
  vehicle: Vehicle;
  index: number;
  categoryName: string;
  extraCategories: string[];
}) {
  return (
    <article className="group relative border-b border-ink/20 transition-colors duration-300 hover:bg-ivory">
      <div className="grid grid-cols-1 gap-5 py-6 sm:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr_230px] lg:gap-7">
        <Link
          href={`/vehicles/${vehicle.slug}`}
          className="relative block aspect-[4/3] overflow-hidden bg-sand/25"
          tabIndex={-1}
          aria-hidden
        >
          <Image
            src={vehicle.heroImage}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 260px"
            className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
          <span className="absolute left-0 top-0 bg-paper px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink">
            {vehicle.archiveNumber}
          </span>
        </Link>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            <span className="text-red">Entri {String(index).padStart(2, "0")}</span>
            <span>{formatProduction(vehicle)}</span>
            <span aria-hidden className="h-px w-4 bg-ink/25" />
            <span>{vehicle.country}</span>
            <span aria-hidden className="h-px w-4 bg-ink/25" />
            <span>{categoryName}</span>
          </div>
          <h3 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold uppercase leading-[0.98] text-ink">
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="transition-colors duration-300 hover:text-red focus-visible:text-red"
            >
              {vehicle.model}
            </Link>
          </h3>
          <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
            {vehicle.manufacturer} · {vehicle.modelCode} · {vehicle.epithet}
          </p>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink/75">{vehicle.description}</p>
          {extraCategories.length > 0 && (
            <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
              Kategori: {extraCategories.join(" · ")}
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-ink/15 pt-4 lg:border-l lg:border-t-0 lg:border-ink/15 lg:pl-6 lg:pt-0">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            <SpecChip label="Tenaga" value={vehicle.specifications.maxPower.split(" @")[0]} />
            <SpecChip label="Torsi" value={vehicle.specifications.maxTorque.split(" @")[0]} />
            <SpecChip label="0–100" value={vehicle.specifications.acceleration} />
            <SpecChip label="Bobot" value={vehicle.specifications.weight.split(" (")[0]} />
          </dl>
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="inline-flex w-fit items-center gap-2 border-b border-ink/40 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-red hover:text-red"
          >
            Buka arsip
            <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* URL-as-state store                                                         */
/* The query string is the single source of truth for search, filters, sort   */
/* and view. The server renders the neutral default; after hydration React    */
/* reads the live URL through useSyncExternalStore, so /collection stays      */
/* fully static and shareable links restore their exact state.                */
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

function applySearch(queryString: string) {
  const qs = queryString ? `?${queryString}` : "";
  const nextUrl = `${window.location.pathname}${qs}${window.location.hash}`;
  window.history.replaceState(null, "", nextUrl);
  searchListeners.forEach((listener) => listener());
}

function buildSearch(filters: FilterState, view: ViewMode): string {
  const params = new URLSearchParams();
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.query.trim()) params.set("q", filters.query);
  if (filters.manufacturer !== "all") params.set("manufacturer", filters.manufacturer);
  if (filters.country !== "all") params.set("country", filters.country);
  if (filters.decade !== "all") params.set("decade", filters.decade);
  if (filters.sort !== "archive") params.set("sort", filters.sort);
  if (view !== "grid") params.set("view", view);
  return params.toString();
}

interface CollectionUrlOptions {
  categoryIds: string[];
  manufacturers: string[];
  countries: string[];
  decades: number[];
}

function parseCollectionState(
  search: string,
  opts: CollectionUrlOptions,
): { filters: FilterState; view: ViewMode } {
  const params = new URLSearchParams(search);
  const filters: FilterState = { ...defaultFilters };
  const category = params.get("category");
  if (category && opts.categoryIds.includes(category)) filters.category = category;
  const q = params.get("q");
  if (q) filters.query = q;
  const manufacturer = params.get("manufacturer");
  if (manufacturer && opts.manufacturers.includes(manufacturer)) {
    filters.manufacturer = manufacturer;
  }
  const country = params.get("country");
  if (country && opts.countries.includes(country)) filters.country = country;
  const decade = params.get("decade");
  if (decade && opts.decades.includes(Number(decade))) filters.decade = decade;
  const sort = params.get("sort");
  if (sort === "year-desc" || sort === "year-asc" || sort === "name-asc" || sort === "archive") {
    filters.sort = sort;
  }
  const view: ViewMode = params.get("view") === "list" ? "list" : "grid";
  return { filters, view };
}

export function CollectionBrowser({ vehicles, categories }: CollectionBrowserProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const manufacturers = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.manufacturer))).sort((a, b) => a.localeCompare(b)),
    [vehicles],
  );
  const countries = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.country))).sort((a, b) => a.localeCompare(b)),
    [vehicles],
  );
  const decades = useMemo(
    () =>
      Array.from(new Set(vehicles.map((v) => Math.floor(v.productionStart / 10) * 10))).sort(
        (a, b) => a - b,
      ),
    [vehicles],
  );
  const categoryName = useMemo(() => {
    const map = new Map(categories.map((c) => [c.id, c.name]));
    return (id: CategoryId) => map.get(id) ?? id;
  }, [categories]);
  const categoryCount = useMemo(() => {
    const map = new Map<string, number>();
    for (const v of vehicles) for (const c of v.categories) map.set(c, (map.get(c) ?? 0) + 1);
    return map;
  }, [vehicles]);

  const searchString = useSyncExternalStore(
    subscribeSearch,
    getSearchSnapshot,
    getSearchServerSnapshot,
  );

  const { filters, view } = useMemo(
    () =>
      parseCollectionState(searchString, {
        categoryIds: categories.map((c) => c.id),
        manufacturers,
        countries,
        decades,
      }),
    [searchString, categories, manufacturers, countries, decades],
  );

  const set = <K extends keyof FilterState>(key: K, value: FilterState[K]) =>
    applySearch(buildSearch({ ...filters, [key]: value }, view));

  const setView = (nextView: ViewMode) => applySearch(buildSearch(filters, nextView));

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

  const reset = () => applySearch(buildSearch({ ...defaultFilters, sort: filters.sort }, view));
  const quickSearch = (term: string) =>
    applySearch(buildSearch({ ...defaultFilters, sort: filters.sort, query: term }, view));

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = vehicles.filter((v) => {
      if (filters.manufacturer !== "all" && v.manufacturer !== filters.manufacturer) return false;
      if (filters.country !== "all" && v.country !== filters.country) return false;
      if (filters.decade !== "all" && Math.floor(v.productionStart / 10) * 10 !== Number(filters.decade))
        return false;
      if (filters.category !== "all" && !v.categories.includes(filters.category as CategoryId))
        return false;
      if (q) {
        const haystack = [
          v.manufacturer,
          v.model,
          v.modelCode,
          v.archiveNumber,
          v.epithet,
          v.country,
          v.vehicleClass,
          ...v.categories.map((c) => categoryName(c)),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sort) {
      case "year-asc":
        sorted.sort((a, b) => a.productionStart - b.productionStart || a.archiveNumber.localeCompare(b.archiveNumber));
        break;
      case "year-desc":
        sorted.sort((a, b) => b.productionStart - a.productionStart || a.archiveNumber.localeCompare(b.archiveNumber));
        break;
      case "name-asc":
        sorted.sort((a, b) => `${a.manufacturer} ${a.model}`.localeCompare(`${b.manufacturer} ${b.model}`));
        break;
      default:
        sorted.sort((a, b) => a.archiveNumber.localeCompare(b.archiveNumber));
    }
    return sorted;
  }, [vehicles, filters, categoryName]);

  const singleEmptyCategory =
    results.length === 0 &&
    filters.category !== "all" &&
    (categoryCount.get(filters.category) ?? 0) === 0 &&
    !filters.query.trim() &&
    filters.manufacturer === "all" &&
    filters.country === "all" &&
    filters.decade === "all";

  const activeCategoryLabel =
    filters.category !== "all"
      ? categories.find((c) => c.id === filters.category)?.name ?? filters.category
      : null;

  const chips: { key: keyof FilterState; label: string }[] = [];
  if (filters.query.trim()) chips.push({ key: "query", label: `Pencarian: “${filters.query.trim()}”` });
  if (filters.manufacturer !== "all") chips.push({ key: "manufacturer", label: `Pabrikan: ${filters.manufacturer}` });
  if (filters.country !== "all") chips.push({ key: "country", label: `Negara: ${filters.country}` });
  if (filters.decade !== "all") chips.push({ key: "decade", label: `Dekade: ${filters.decade}-an` });
  if (activeCategoryLabel) chips.push({ key: "category", label: `Kategori: ${activeCategoryLabel}` });

  return (
    <div>
      {/* Toolbar */}
      <section
        aria-label="Pencarian dan filter koleksi"
        className="border-y border-ink/20 bg-paper lg:sticky lg:top-[68px] lg:z-30 lg:bg-paper/95 lg:backdrop-blur-[3px]"
      >
        <div className="mx-auto max-w-[1600px] px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            <div className="sm:col-span-2 lg:col-span-4">
              <label
                htmlFor="collection-search"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                Cari kendaraan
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
                  id="collection-search"
                  type="search"
                  value={filters.query}
                  onChange={(e) => set("query", e.target.value)}
                  placeholder="Nama, pabrikan, kode model, no. arsip…"
                  className="input-square pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden"
                  autoComplete="off"
                  spellCheck={false}
                />
                {filters.query && (
                  <button
                    type="button"
                    onClick={() => {
                      set("query", "");
                      searchRef.current?.focus();
                    }}
                    aria-label="Hapus pencarian"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted transition-colors hover:text-red"
                  >
                    <X size={16} strokeWidth={1.75} aria-hidden />
                  </button>
                )}
              </div>
            </div>

            {(
              [
                { id: "filter-manufacturer", label: "Pabrikan", key: "manufacturer" as const, options: manufacturers.map((m) => ({ value: m, label: m })), all: "Semua pabrikan" },
                { id: "filter-country", label: "Negara", key: "country" as const, options: countries.map((c) => ({ value: c, label: c })), all: "Semua negara" },
                { id: "filter-decade", label: "Tahun produksi", key: "decade" as const, options: decades.map((d) => ({ value: String(d), label: `${d}-an` })), all: "Semua dekade" },
                { id: "filter-category", label: "Kategori", key: "category" as const, options: categories.map((c) => ({ value: c.id, label: c.name })), all: "Semua kategori" },
              ] as const
            ).map((field) => (
              <div key={field.id} className="lg:col-span-2">
                <label
                  htmlFor={field.id}
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                >
                  {field.label}
                </label>
                <div className="relative">
                  <select
                    id={field.id}
                    value={filters[field.key]}
                    onChange={(e) => set(field.key, e.target.value)}
                    className={selectClass}
                  >
                    <option value="all">{field.all}</option>
                    {field.options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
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
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-ink/15 pt-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {chips.length > 0 ? (
                <>
                  <span className="mr-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <SlidersHorizontal size={13} strokeWidth={1.75} aria-hidden />
                    Filter aktif ({chips.length})
                  </span>
                  {chips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => set(chip.key, chip.key === "query" ? "" : "all")}
                      className="group inline-flex items-center gap-2 border border-ink/25 bg-ivory px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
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
                </>
              ) : (
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  <SlidersHorizontal size={13} strokeWidth={1.75} aria-hidden />
                  Gunakan filter untuk mempersempit arsip
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="collection-sort"
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                >
                  Urutkan
                </label>
                <div className="relative">
                  <select
                    id="collection-sort"
                    value={filters.sort}
                    onChange={(e) => set("sort", e.target.value as SortKey)}
                    className="input-square w-[210px] appearance-none py-2 pl-3 pr-9 font-mono text-[10.5px] uppercase tracking-[0.1em]"
                  >
                    <option value="archive">No. Arsip</option>
                    <option value="year-asc">Tahun (terlama)</option>
                    <option value="year-desc">Tahun (terbaru)</option>
                    <option value="name-asc">Nama (A–Z)</option>
                  </select>
                  <ChevronDown
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>

              <div className="flex items-center" role="group" aria-label="Tampilan koleksi">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  aria-pressed={view === "grid"}
                  className={`flex h-9 items-center gap-2 border px-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    view === "grid"
                      ? "border-ink bg-ink text-ivory"
                      : "border-ink/25 bg-ivory text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  <LayoutGrid size={14} strokeWidth={1.75} aria-hidden />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  aria-pressed={view === "list"}
                  className={`-ml-px flex h-9 items-center gap-2 border px-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    view === "list"
                      ? "border-ink bg-ink text-ivory"
                      : "border-ink/25 bg-ivory text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  <List size={14} strokeWidth={1.75} aria-hidden />
                  Daftar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section aria-label="Hasil koleksi" className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14 xl:px-16">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <ResultCount shown={results.length} total={vehicles.length} />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Tampilan: {view === "grid" ? "Katalog grid" : "Daftar arsip"}
          </p>
        </div>

        {results.length === 0 ? (
          <div className="border border-ink/25 bg-ivory px-6 py-16 sm:px-10 sm:py-20">
            <div className="mx-auto flex max-w-2xl flex-col items-start gap-6">
              <span className="flex h-14 w-14 items-center justify-center border border-ink/25 text-red">
                <CircleAlert size={24} strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  Hasil pencarian — 00 kendaraan
                </p>
                <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold uppercase leading-[0.95] text-ink">
                  {singleEmptyCategory ? "Kategori ini belum memiliki entri." : "Arsip tidak menemukan kecocokan."}
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/75">
                  {singleEmptyCategory
                    ? `Belum ada kendaraan yang tercatat di kategori ${activeCategoryLabel}. Kategori ini menunggu akuisisi pertama; sementara itu jelajahi kategori lain atau seluruh koleksi.`
                    : `Coba longgarkan salah satu filter, gunakan istilah yang lebih umum (misalnya “Skyline”, “Turbo”, atau “1969”), atau reset semua filter untuk kembali ke ${vehicles.length} kendaraan.`}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button type="button" onClick={reset} className="btn-square">
                  <RotateCcw size={14} strokeWidth={1.75} aria-hidden />
                  Reset filter
                </button>
                <Link
                  href="/categories"
                  className="link-editorial font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
                >
                  Lihat indeks kategori
                </Link>
              </div>
              {!singleEmptyCategory && (
                <div className="border-t border-ink/15 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Saran cepat
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Skyline", "Italy", "1980"].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => quickSearch(term)}
                        className="border border-ink/25 bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : view === "grid" ? (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              data-reveal=""
              key={`grid-${filters.category}-${filters.sort}`}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-10 xl:grid-cols-3"
            >
              {results.map((v, i) => (
                <CatalogCard
                  key={v.slug}
                  vehicle={v}
                  index={i + 1}
                  categoryName={categoryName(v.category)}
                  extraCategories={v.categories
                    .filter((c) => c !== v.category)
                    .map((c) => categoryName(c))}
                  priority={i < 3}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div>
            {results.map((v, i) => (
              <CatalogRow
                key={v.slug}
                vehicle={v}
                index={i + 1}
                categoryName={categoryName(v.category)}
                extraCategories={v.categories
                  .filter((c) => c !== v.category)
                  .map((c) => categoryName(c))}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
