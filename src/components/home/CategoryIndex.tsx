import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { numberWord } from "@/data/format";
import { getCategorySummaries } from "@/data/stats";

export function CategoryIndex() {
  const summaries = getCategorySummaries();
  const countById = new Map(summaries.map((s) => [s.id, s.count]));

  return (
    <section id="kategori" className="scroll-mt-[80px] border-b border-ink/15">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <Reveal>
          <SectionHeading
            index="02"
            kicker="Indeks Kategori / Categories"
            title={`${numberWord(categories.length)} Cara Membaca Sejarah`}
            description="Klasifikasi arsip mengikuti peran kendaraan — bukan sekadar negara asal atau harga. Satu kendaraan dapat tercatat dalam lebih dari satu kategori."
            aside={
              <Link
                href="/categories"
                className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
              >
                Buka halaman kategori
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 border-t border-ink/20 md:grid-cols-2">
          {categories.map((cat, i) => {
            const count = countById.get(cat.id) ?? 0;
            const empty = count === 0;
            return (
              <Reveal key={cat.id} delay={(i % 4) * 0.05} className="border-b border-ink/20 md:even:border-l">
                <Link
                  href={`/collection?category=${cat.id}`}
                  className="group relative flex h-full flex-col justify-between gap-10 overflow-hidden p-6 transition-colors duration-300 hover:bg-ivory sm:p-8"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[96px] font-bold leading-none text-ink/[0.05] transition-colors duration-300 group-hover:text-red/10"
                  >
                    {cat.code}
                  </span>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                      <span className="text-red">{String(i + 1).padStart(2, "0")}</span>
                      <span aria-hidden className="h-px w-5 bg-ink/25" />
                      <span>{cat.code} / {cat.jp}</span>
                    </div>
                    <span
                      aria-hidden
                      className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/25 text-ink transition-all duration-300 group-hover:border-red group-hover:bg-red group-hover:text-ivory"
                    >
                      <ArrowUpRight size={16} strokeWidth={1.75} />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.005em] text-ink transition-colors duration-300 group-hover:text-red">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                      {cat.label}
                    </p>
                    <p className="mt-4 max-w-md text-[14px] leading-relaxed text-ink/75">{cat.blurb}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-ink/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className={empty ? "text-muted" : "text-ink"}>
                      {empty ? "Belum ada entri" : `${String(count).padStart(2, "0")} Kendaraan`}
                    </span>
                    <span className="text-muted transition-colors group-hover:text-ink">
                      {empty ? "Segera hadir" : "Lihat koleksi"}
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
