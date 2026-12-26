import { Reveal } from "@/components/motion/Reveal";
import type { Vehicle } from "@/data/vehicles";
import { DetailHeading } from "./DetailHeading";

export function FunFacts({ vehicle }: { vehicle: Vehicle }) {
  const [lead, ...rest] = vehicle.funFacts;

  return (
    <section id="fakta" className="scroll-mt-[116px] border-b border-ink/15 bg-ivory">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <DetailHeading
            index="05"
            kicker="Fakta Menarik / Trivia"
            title="Catatan Pinggir"
            jp="豆知識 ・ 余話"
            description="Potongan kisah yang jarang masuk brosur — dikumpulkan dari catatan sejarah dan laporan publikasi. Ditulis sebagai catatan editor, bukan klaim pemasaran."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-12 lg:grid-cols-12">
          {lead && (
            <Reveal className="lg:col-span-12">
              <article className="relative border-t border-ink/20 py-8 sm:py-10">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                  <div className="flex items-start gap-4 sm:flex-col sm:gap-3">
                    <span className="font-display text-[clamp(3.4rem,7vw,5.6rem)] font-bold leading-[0.8] tracking-[-0.02em] text-red">
                      01
                    </span>
                    <span className="mt-1 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted sm:mt-0">
                      <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                      Fakta Utama
                    </span>
                  </div>
                  <div className="max-w-4xl">
                    <p className="font-display text-[clamp(1.5rem,2.9vw,2.45rem)] font-semibold uppercase leading-[1.08] tracking-[0.005em] text-ink">
                      {lead}
                    </p>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {vehicle.manufacturer} {vehicle.model} · {vehicle.archiveNumber}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {rest.map((fact, i) => (
            <Reveal
              key={fact}
              delay={(i % 2) * 0.07}
              className="lg:col-span-6"
            >
              <article className="grid grid-cols-1 gap-5 border-t border-ink/20 py-8 sm:grid-cols-[auto_1fr] sm:gap-8 sm:py-9">
                <div className="flex items-baseline gap-3 sm:flex-col sm:gap-2">
                  <span className="font-display text-[clamp(2.4rem,4vw,3.4rem)] font-bold leading-[0.82] tracking-[-0.015em] text-ink">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden
                    className="font-jp text-[9.5px] tracking-[0.26em] text-muted"
                  >
                    余話
                  </span>
                </div>
                <div>
                  <p className="max-w-xl text-[15.5px] leading-[1.8] text-ink/85">{fact}</p>
                  <div className="mt-5 flex items-center gap-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                    <span aria-hidden className="h-px w-6 bg-ink/25" />
                    Catatan {String(i + 2).padStart(2, "0")} / {String(vehicle.funFacts.length).padStart(2, "0")}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
