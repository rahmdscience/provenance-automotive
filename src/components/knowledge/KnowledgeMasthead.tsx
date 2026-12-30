import Link from "next/link";
import {
  getKnowledgeArticles,
  getKnowledgeStats,
  getVehiclesWithKnowledge,
} from "@/lib/cms/archive";
import { formatArticleDate } from "@/data/under-the-hood/format";
import { creator } from "@/data/creator";
import { KnowledgeBreadcrumbs } from "./KnowledgeBreadcrumbs";

const jumpLinks = [
  { href: "#unggulan", index: "01", label: "Berkas unggulan" },
  { href: "#kategori", index: "02", label: "Indeks kategori" },
  { href: "#terbaru", index: "03", label: "Baru ditambahkan" },
  { href: "#arsip", index: "04", label: "Telusuri arsip" },
  { href: "#catatan", index: "05", label: "Catatan editorial" },
  { href: "#kendaraan", index: "06", label: "Kendaraan tertaut" },
];

export async function KnowledgeMasthead() {
  const stats = await getKnowledgeStats();
  const latestUpdate = (await getKnowledgeArticles())
    .map((article) => article.updatedAt ?? article.publishedAt ?? "")
    .filter(Boolean)
    .sort()
    .at(-1);
  const linkedVehicles = (await getVehiclesWithKnowledge()).length;

  const ledger = [
    { k: "Berkas", v: stats.articles },
    { k: "Kategori", v: stats.categories },
    { k: "Diagram", v: stats.diagrams },
    { k: "Sumber", v: stats.sources },
  ];

  return (
    <section className="relative overflow-hidden border-b border-ink/15">
      <div
        aria-hidden
        className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] border-l border-ink/10 lg:block"
      />
      <span
        aria-hidden
        className="text-vertical pointer-events-none absolute right-8 top-28 z-10 hidden font-jp text-[10.5px] tracking-[0.45em] text-muted/80 xl:block"
      >
        機構編 ・ 知識アーカイブ ・ 保存版
      </span>

      <div className="relative mx-auto max-w-[1600px] px-5 pb-14 pt-5 sm:px-8 lg:px-12 lg:pb-20 xl:px-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-4">
          <KnowledgeBreadcrumbs
            items={[{ label: "Beranda", href: "/" }, { label: "Under the Hood" }]}
          />
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
            PROVENANCE / KNOWLEDGE ARCHIVE
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-14">
          <div className="lg:col-span-8">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink">
              <span aria-hidden className="inline-block h-2 w-2 bg-red" />
              UNDER THE HOOD
              <span aria-hidden className="h-px w-5 bg-ink/30" />
              <span className="text-muted">Edisi 01 · 2026</span>
            </p>

            <h1 className="mt-6 font-display text-[clamp(3.4rem,11vw,9.4rem)] font-bold uppercase leading-[0.82] tracking-[-0.022em] text-ink [overflow-wrap:anywhere]">
              <span className="block">Under</span>{" "}
              <span className="block">
                the Hood<span className="text-red">.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-2xl font-display text-[clamp(1.35rem,2.5vw,2rem)] font-medium uppercase leading-[1.08] tracking-[0.004em] text-ink">
              Memahami cara kerjanya — bukan sekadar menghafal angkanya.
            </p>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.8] text-ink/80">
              Ruang pengetahuan PROVENANCE yang menjelaskan prinsip rekayasa, aerodinamika, sejarah,
              dan budaya otomotif langkah demi langkah. Setiap berkas berdiri di atas sumber yang bisa
              ditelusuri, memakai analogi yang menyebutkan batasnya, dan menampilkan diagram yang
              berani menyebut dirinya ilustrasi.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/15 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span>
                Kurator <span className="text-ink">{creator.name}</span>
              </span>
              <span aria-hidden className="hidden h-px w-4 bg-ink/25 sm:inline-block" />
              <span>
                {stats.activeCategories} dari {stats.categories} kategori terisi
              </span>
              <span aria-hidden className="hidden h-px w-4 bg-ink/25 sm:inline-block" />
              <span>
                {linkedVehicles} kendaraan arsip tertaut
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="border border-ink/25 bg-ivory">
              <div className="flex items-center justify-between gap-3 border-b border-ink/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span className="flex items-center gap-2 text-ink">
                  <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
                  Archive Index
                </span>
                <span>Edisi 01</span>
              </div>

              <dl className="grid grid-cols-2 divide-x divide-y divide-ink/15 border-b border-ink/15">
                {ledger.map((item) => (
                  <div key={item.k} className="px-4 py-4">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      {item.k}
                    </dt>
                    <dd className="mt-1.5 font-display text-[40px] font-semibold leading-none text-ink">
                      {String(item.v).padStart(2, "0")}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Pembaruan terakhir
                  </p>
                  <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink">
                    {formatArticleDate(latestUpdate)}
                  </p>
                </div>
                <span className="stamp -rotate-2 text-[8.5px] text-red" aria-hidden>
                  Knowledge
                  <br />
                  Archive 01
                </span>
              </div>
            </div>

            <nav aria-label="Bagian halaman Under the Hood" className="mt-6">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                Dalam halaman ini
              </p>
              <ol className="mt-2 border-t border-ink/20">
                {jumpLinks.map((link) => (
                  <li key={link.href} className="border-b border-ink/15">
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-3 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink transition-colors hover:text-red"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-muted transition-colors group-hover:text-red">
                          {link.index}
                        </span>
                        {link.label}
                      </span>
                      <span
                        aria-hidden
                        className="h-px w-4 bg-ink/30 transition-all duration-300 group-hover:w-6 group-hover:bg-red"
                      />
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
