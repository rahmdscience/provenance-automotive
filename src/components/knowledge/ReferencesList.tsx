import { formatArticleDate, isValidIsoDate } from "@/data/under-the-hood/format";
import type { ArticleReference } from "@/data/under-the-hood/types";

/** Numbered reference list; numbering matches the inline [[ref:id]] markers. */
export function ReferencesList({
  references,
  indexLabel,
}: {
  references: ArticleReference[];
  indexLabel: string;
}) {
  if (references.length === 0) return null;

  return (
    <section
      id="referensi"
      aria-labelledby="referensi-heading"
      className="knowledge-section knowledge-references scroll-mt-[110px]"
    >
      <div className="flex items-start justify-between gap-4 border-t border-ink/25 pt-4">
        <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span aria-hidden className="inline-block h-2 w-2 bg-red" />
          {indexLabel} / REFERENCES
        </p>
      </div>
      <h2
        id="referensi-heading"
        className="mt-4 max-w-[46rem] font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold uppercase leading-[0.94] tracking-[-0.008em] text-ink"
      >
        Daftar Rujukan
      </h2>
      <p className="mt-3 max-w-[46rem] text-[14px] leading-relaxed text-ink/70">
        Sumber yang dirujuk di dalam berkas ini. Setiap nomor di dalam teks menunjuk ke entri yang
        sama di daftar berikut; tautan eksternal dibuka di tab baru. Klaim teknis faktual diberi
        nomor rujukan, sedangkan penilaian redaksi ditandai sebagai{" "}
        <span className="font-medium text-ink">Interpretasi Editorial</span> dan tidak diperlakukan
        sebagai fakta bersumber.
      </p>

      <ol className="mt-6 max-w-[52rem]">
        {references.map((reference, index) => (
          <li
            key={reference.id}
            id={`ref-${reference.id}`}
            className="grid scroll-mt-[110px] grid-cols-[auto_1fr] gap-x-4 border-t border-ink/15 py-4 first:border-t-0 first:pt-0"
          >
            <span className="font-mono text-[11px] font-semibold leading-relaxed tracking-[0.06em] text-red">
              [{index + 1}]
            </span>
            <div className="min-w-0">
              <p className="text-[14.5px] font-medium leading-snug text-ink">{reference.title}</p>
              <p className="mt-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                {[
                  reference.authorOrOrganization,
                  reference.publisher,
                  reference.publicationDate
                    ? isValidIsoDate(reference.publicationDate)
                      ? formatArticleDate(reference.publicationDate)
                      : reference.publicationDate
                    : null,
                  reference.referenceType,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="mt-2">
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-mono text-[10.5px] leading-relaxed text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-red hover:decoration-red"
                >
                  {reference.url}
                </a>
              </p>
              <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                Diakses: {formatArticleDate(reference.accessedAt)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
