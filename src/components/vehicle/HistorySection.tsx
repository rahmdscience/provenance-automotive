import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { formatProduction, type Vehicle } from "@/data/vehicles";
import { DetailHeading } from "./DetailHeading";

export function HistorySection({ vehicle }: { vehicle: Vehicle }) {
  return (
    <section id="sejarah" className="scroll-mt-[116px] border-b border-ink/15 bg-ivory">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <DetailHeading
            index="02"
            kicker="Sejarah / History"
            title="Latar Belakang & Perkembangan"
            jp="歴史 ・ 沿革"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Side data plate */}
          <Reveal className="lg:col-span-4">
            <aside className="border border-ink/20 bg-paper p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Rentang Produksi
              </p>
              <p className="mt-3 font-display text-[clamp(3.2rem,6vw,4.8rem)] font-bold leading-[0.86] tracking-[-0.02em] text-ink">
                {formatProduction(vehicle)}
              </p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink/75">{vehicle.productionNote}</p>

              <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-ink/15 pt-5">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Negara Asal
                  </dt>
                  <dd className="mt-1 text-[13.5px] text-ink">
                    {vehicle.country} <span className="font-mono text-[10px] text-muted">({vehicle.countryCode})</span>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Pabrikan
                  </dt>
                  <dd className="mt-1 text-[13.5px] text-ink">{vehicle.manufacturer}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Kode Model
                  </dt>
                  <dd className="mt-1 text-[13.5px] text-ink">{vehicle.modelCode}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    No. Arsip
                  </dt>
                  <dd className="mt-1 font-mono text-[12px] tracking-[0.1em] text-red">
                    {vehicle.archiveNumber}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 border-t border-ink/15 pt-5">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Sumber & Rujukan
                </p>
                <ul className="mt-3 space-y-1">
                  {vehicle.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-start gap-2 py-1 text-[13px] leading-snug text-ink/80 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-red hover:decoration-red"
                      >
                        <ExternalLink
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden
                          className="mt-[3px] shrink-0 text-muted transition-colors group-hover:text-red"
                        />
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[9.5px] leading-relaxed tracking-[0.06em] text-muted">
                  Tautan membuka sumber eksternal (Wikipedia, Wikimedia Commons). Data dapat berbeda
                  antar pasar dan tahun model.
                </p>
              </div>
            </aside>
          </Reveal>

          {/* Narrative timeline */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="relative">
              {vehicle.history.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <li className="relative border-l border-ink/20 pb-10 pl-7 last:pb-0 sm:pl-9">
                    <span
                      aria-hidden
                      className="absolute -left-[5px] top-[7px] h-2.5 w-2.5 bg-red ring-4 ring-ivory"
                    />
                    <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      <span className="text-red">Segmen {String(i + 1).padStart(2, "0")}</span>
                      <span aria-hidden className="h-px w-6 bg-ink/25" />
                      <span className="font-jp tracking-[0.28em]">沿革</span>
                    </p>
                    <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.85] text-ink/85 sm:text-base">
                      {paragraph}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1}>
              <div className="mt-4 flex flex-col gap-4 border border-ink/20 bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Baca konteks teknisnya
                  </p>
                  <p className="mt-2 font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold uppercase leading-tight text-ink">
                    Spesifikasi lengkap & ilustrasi teknik
                  </p>
                </div>
                <a
                  href="#spesifikasi"
                  className="inline-flex w-fit shrink-0 items-center gap-2 border border-ink px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                >
                  Ke lembar data
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
