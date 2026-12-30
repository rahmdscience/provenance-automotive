import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getKnowledgeCategorySummaries } from "@/lib/cms/archive";

/** Directory of the seven knowledge categories with real article counts. */
export async function CategoryIndex() {
  const summaries = await getKnowledgeCategorySummaries();

  return (
    <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {summaries.map(({ category, count }) => (
        <Link
          key={category.id}
          href={`/under-the-hood/category/${category.slug}`}
          className="group flex flex-col border border-ink/20 bg-paper p-5 transition-colors duration-300 hover:border-ink/50 hover:bg-ivory/60 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {category.index} / {category.code}
            </span>
            <span
              aria-hidden
              className="flex h-12 w-12 shrink-0 items-center justify-center border border-ink/25 text-ink transition-colors duration-300 group-hover:border-red group-hover:bg-red group-hover:text-ivory"
            >
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              >
                <path d={category.glyph} />
              </svg>
            </span>
          </div>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-red">
            {category.name}
          </p>
          <h3 className="mt-1.5 font-display text-[clamp(1.6rem,2.4vw,2.05rem)] font-semibold uppercase leading-[0.98] tracking-[-0.004em] text-ink transition-colors duration-300 group-hover:text-red">
            {category.label}
          </h3>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <span className="font-jp text-[10px] tracking-[0.24em] text-muted">{category.jp}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
              {String(count).padStart(2, "0")} berkas
            </span>
          </div>

          <p className="mt-4 text-[13.5px] leading-relaxed text-ink/75">{category.description}</p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <div className="flex-1 border-t border-ink/15 pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                {count > 0 ? "Buka kategori" : "Belum ada berkas"}
              </span>
            </div>
            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="mt-3 shrink-0 text-ink transition-colors duration-300 group-hover:text-red"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
