import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CircleAlert, Info, Quote, TriangleAlert } from "lucide-react";
import { resolvePhotoRef } from "@/data/under-the-hood";
import type { ArticleBlock, ArticleMediaRef, ArticlePhotoRef } from "@/data/under-the-hood/types";
import { getVehicleBySlug } from "@/data/vehicles";
import { DiagramPlate } from "./DiagramPlate";
import { InlineText } from "./InlineText";
import { PhotoCredit } from "./PhotoCredit";
import { Tex } from "./Tex";

export interface ArticleLookupEntry {
  id: string;
  slug: string;
  title: string;
}

interface BlockProps {
  block: ArticleBlock;
  refNumbers: Record<string, number>;
  articleSlugs?: ReadonlySet<string>;
  articleLookup?: Readonly<Record<string, ArticleLookupEntry>>;
}

function ImageFigure({
  photo,
  media,
  alt,
  caption,
}: {
  photo?: ArticlePhotoRef;
  media?: ArticleMediaRef;
  alt: string;
  caption?: string;
}) {
  if (media) {
    return (
      <figure className="knowledge-figure knowledge-wide border border-ink/20 bg-ivory">
        <div
          className="relative w-full overflow-hidden bg-sand/25"
          style={{ aspectRatio: `${media.width} / ${media.height}` }}
        >
          <Image
            src={media.src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 760px"
            className="object-cover"
          />
          <span className="pointer-events-none absolute left-0 top-0 bg-paper/95 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink">
            Media Editorial
          </span>
        </div>
        <figcaption className="flex flex-col gap-2 border-t border-ink/20 px-4 py-3.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <p className="max-w-xl text-[13.5px] leading-relaxed text-ink/80">
            {caption?.trim() || alt}
          </p>
          {media.credit && (
            <p className="shrink-0 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:text-right">
              {media.credit}
            </p>
          )}
        </figcaption>
      </figure>
    );
  }
  if (!photo) return null;
  const resolved = resolvePhotoRef(photo);
  if (!resolved) return null;
  const vehicle = getVehicleBySlug(resolved.vehicleSlug);

  return (
    <figure className="knowledge-figure knowledge-wide border border-ink/20 bg-ivory">
      <div
        className="relative w-full overflow-hidden bg-sand/25"
        style={{ aspectRatio: String(resolved.aspect) }}
      >
        <Image
          src={resolved.src}
          alt={alt || resolved.caption}
          fill
          sizes="(max-width: 1024px) 100vw, 760px"
          className="object-cover"
        />
        <span className="pointer-events-none absolute left-0 top-0 bg-paper/95 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink">
          Foto Arsip{vehicle ? ` · ${vehicle.archiveNumber}` : ""}
        </span>
      </div>
      <figcaption className="flex flex-col gap-2 border-t border-ink/20 px-4 py-3.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <p className="max-w-xl text-[13.5px] leading-relaxed text-ink/80">
          {caption?.trim() || resolved.caption}
        </p>
        <PhotoCredit credit={resolved.credit} className="shrink-0 sm:text-right" />
      </figcaption>
    </figure>
  );
}

function NoteBlock({
  block,
  refNumbers,
  articleSlugs,
}: {
  block: Extract<ArticleBlock, { type: "note" }>;
  refNumbers: Record<string, number>;
  articleSlugs?: ReadonlySet<string>;
}) {
  const variant = block.variant ?? "note";
  const label =
    variant === "limitation"
      ? "Batasan"
      : variant === "important"
        ? "Penting"
        : variant === "interpretation"
          ? "Interpretasi Editorial"
          : "Catatan";
  const tone =
    variant === "note"
      ? { box: "border-ink/25 bg-ivory", accent: "text-muted", Icon: Info }
      : variant === "limitation"
        ? { box: "border-red/50 bg-ivory", accent: "text-red", Icon: TriangleAlert }
        : variant === "interpretation"
          ? { box: "border-navy/45 bg-[#e9e2d3]", accent: "text-navy", Icon: Quote }
          : { box: "border-ink/35 bg-paper", accent: "text-red", Icon: CircleAlert };
  const Icon = tone.Icon;

  return (
    <aside role="note" className={`knowledge-note flex gap-4 border p-4 sm:p-5 ${tone.box}`}>
      <span className={`mt-0.5 shrink-0 ${tone.accent}`}>
        <Icon size={18} strokeWidth={1.75} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className={`font-mono text-[9.5px] uppercase tracking-[0.18em] ${tone.accent}`}>
          {label}
        </p>
        <h4 className="mt-1 font-display text-[1.2rem] font-semibold uppercase leading-tight tracking-[0.01em] text-ink">
          {block.title}
        </h4>
        <p className="mt-2 text-[14.5px] leading-[1.75] text-ink/80">
          <InlineText text={block.text} refNumbers={refNumbers} articleSlugs={articleSlugs} />
        </p>
      </div>
    </aside>
  );
}

/**
 * Safe renderer for every editorial block type. Unknown or malformed blocks
 * render nothing rather than throwing or injecting markup.
 */
export function BlockRenderer({ block, refNumbers, articleSlugs, articleLookup }: BlockProps) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="knowledge-p">
          <InlineText text={block.text} refNumbers={refNumbers} articleSlugs={articleSlugs} />
        </p>
      );

    case "heading":
      if (block.level === 2) {
        return (
          <h3 className="knowledge-h2 knowledge-p">
            <InlineText text={block.text} refNumbers={refNumbers} articleSlugs={articleSlugs} />
          </h3>
        );
      }
      return (
        <h4 className="knowledge-h3 knowledge-p">
          <InlineText text={block.text} refNumbers={refNumbers} articleSlugs={articleSlugs} />
        </h4>
      );

    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag className={`knowledge-list ${block.ordered ? "knowledge-list-ol" : ""}`}>
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineText text={item} refNumbers={refNumbers} articleSlugs={articleSlugs} />
            </li>
          ))}
        </ListTag>
      );
    }

    case "image":
      return (
        <ImageFigure
          photo={block.photo}
          media={block.media}
          alt={block.alt}
          caption={block.caption}
        />
      );

    case "diagram":
      return <DiagramPlate diagramId={block.diagramId} caption={block.caption} />;

    case "keyTakeaways":
      return (
        <aside
          aria-label="Poin-poin kunci"
          className="knowledge-takeaways knowledge-on-dark knowledge-wide border border-ink/20 p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-3 border-b border-ivory/20 pb-3">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory">
              <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
              Key Takeaways · Poin Kunci
            </p>
            <span aria-hidden className="font-jp text-[10px] tracking-[0.3em] text-ivory/40">
              要点
            </span>
          </div>
          <ol className="mt-5 space-y-4">
            {block.items.map((item, index) => (
              <li key={index} className="flex gap-4">
                <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-[0.12em] text-red">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] leading-[1.72] text-ivory/90">
                  <InlineText text={item} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                </span>
              </li>
            ))}
          </ol>
        </aside>
      );

    case "formula":
      return (
        <div className="knowledge-formula knowledge-wide border border-ink/20 bg-ivory">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-ink/15 bg-paper px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em]">
            <span className="flex items-center gap-2 text-ink">
              <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
              Rumus · Formula
            </span>
            <span className="text-muted">{block.name}</span>
          </div>
          <div className="px-4 py-5 sm:px-6 sm:py-6">
            <div className="knowledge-formula-scroll overflow-x-auto py-1" tabIndex={0} role="region" aria-label={`Rumus: ${block.name}`}>
              <Tex tex={block.expression} display className="knowledge-formula-expression" />
            </div>
            {block.variables.length > 0 && (
              <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-ink/15 pt-4 sm:grid-cols-[130px_1fr]">
                {block.variables.map((variable, index) => (
                  <div key={index} className="contents">
                    <dt className="font-mono text-[13px] font-semibold leading-relaxed text-red">
                      <Tex tex={variable.symbol} className="knowledge-formula-symbol" />
                    </dt>
                    <dd className="text-[13.5px] leading-relaxed text-ink/80">
                      {variable.meaning}
                      {variable.unit && (
                        <span className="ml-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                          [{variable.unit}]
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {block.note && (
              <p className="mt-4 border-t border-ink/15 pt-3 text-[12.5px] leading-relaxed text-muted">
                <InlineText text={block.note} refNumbers={refNumbers} articleSlugs={articleSlugs} />
              </p>
            )}
          </div>
        </div>
      );

    case "table":
      return (
        <figure className="knowledge-table knowledge-wide">
          {block.caption && (
            <figcaption className="mb-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-red">
                Tabel
              </span>
              <span className="text-[13px] font-medium text-ink">
                <InlineText text={block.caption} refNumbers={refNumbers} articleSlugs={articleSlugs} />
              </span>
            </figcaption>
          )}
          <div
            role="region"
            aria-label={block.caption ?? "Tabel data"}
            tabIndex={0}
            className="overflow-x-auto border border-ink/20 bg-ivory"
          >
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/25 bg-paper">
                  {block.columns.map((column, index) => (
                    <th
                      key={index}
                      scope="col"
                      className="px-4 py-3 align-bottom font-mono text-[10px] uppercase tracking-[0.14em] text-ink"
                    >
                      <InlineText text={column} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="border-b border-ink/15 last:border-b-0"
                  >
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th
                          key={cellIndex}
                          scope="row"
                          className="px-4 py-3 align-top text-[13.5px] font-medium leading-relaxed text-ink"
                        >
                          <InlineText text={cell} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                        </th>
                      ) : (
                        <td
                          key={cellIndex}
                          className="px-4 py-3 align-top text-[13.5px] leading-relaxed text-ink/80"
                        >
                          <InlineText text={cell} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && (
            <p className="mt-2.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted">
              <InlineText text={block.note} refNumbers={refNumbers} articleSlugs={articleSlugs} />
            </p>
          )}
        </figure>
      );

    case "steps":
      return (
        <div className="knowledge-steps knowledge-p">
          {block.title && (
            <h4 className="font-display text-[1.3rem] font-semibold uppercase leading-tight tracking-[0.01em] text-ink">
              {block.title}
            </h4>
          )}
          <ol className="relative mt-4 border-l border-ink/20 pl-7 sm:pl-9">
            {block.items.map((item, index) => (
              <li key={index} className="relative pb-6 last:pb-0">
                <span className="absolute -left-[41px] top-0 flex h-6 w-6 items-center justify-center border border-ink/30 bg-paper font-mono text-[9.5px] text-ink sm:-left-[49px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h5 className="font-display text-[1.15rem] font-semibold uppercase leading-tight tracking-[0.01em] text-ink">
                  {item.title}
                </h5>
                <p className="mt-1.5 text-[14.5px] leading-[1.75] text-ink/80">
                  <InlineText text={item.text} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      );

    case "analogy":
      return (
        <aside className="knowledge-analogy knowledge-wide border border-ink/20 bg-ivory">
          <div className="flex items-center justify-between gap-3 border-b border-ink/15 bg-paper px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em]">
            <span className="flex items-center gap-2 text-ink">
              <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
              Analogi · Analogy
            </span>
            <span aria-hidden className="font-jp text-[10px] tracking-[0.3em] text-muted/70">
              比喩
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <h4 className="font-display text-[clamp(1.3rem,2.2vw,1.65rem)] font-semibold uppercase leading-[1.05] tracking-[0.01em] text-ink">
              {block.title}
            </h4>
            <p className="mt-3 text-[15.5px] leading-[1.8] text-ink/85">
              <InlineText text={block.analogy} refNumbers={refNumbers} articleSlugs={articleSlugs} />
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 border-t border-ink/15 pt-4 sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                  Pemetaan
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/80">
                  <InlineText text={block.mapping} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                </p>
              </div>
              <div className="border-l-2 border-red pl-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-red">
                  Batas analogi
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/80">
                  <InlineText text={block.limit} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                </p>
              </div>
            </div>
          </div>
        </aside>
      );

    case "application": {
      const vehicle = block.vehicleSlug ? getVehicleBySlug(block.vehicleSlug) : undefined;
      return (
        <aside className="knowledge-application knowledge-wide border border-ink/20 bg-ivory">
          <div className="flex items-center justify-between gap-3 border-b border-ink/15 bg-paper px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em]">
            <span className="flex items-center gap-2 text-ink">
              <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
              Penerapan Nyata · Real-World Application
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <h4 className="font-display text-[clamp(1.3rem,2.2vw,1.65rem)] font-semibold uppercase leading-[1.05] tracking-[0.01em] text-ink">
              {block.title}
            </h4>
            <p className="mt-3 text-[15px] leading-[1.8] text-ink/85">
              <InlineText text={block.text} refNumbers={refNumbers} articleSlugs={articleSlugs} />
            </p>
            {block.points && block.points.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-ink/15 pt-4">
                {block.points.map((point, index) => (
                  <li key={index} className="flex gap-3 text-[14px] leading-relaxed text-ink/80">
                    <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 bg-red" />
                    <span>
                      <InlineText text={point} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {vehicle && (
              <Link
                href={`/vehicles/${vehicle.slug}`}
                className="group mt-5 flex items-center justify-between gap-4 border-t border-ink/15 pt-4"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    {vehicle.archiveNumber} · {vehicle.manufacturer}
                  </span>
                  <span className="mt-0.5 block font-display text-[1.35rem] font-semibold uppercase leading-none text-ink transition-colors duration-300 group-hover:text-red">
                    {vehicle.model}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/25 text-ink transition-all duration-300 group-hover:border-red group-hover:bg-red group-hover:text-ivory"
                >
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </span>
              </Link>
            )}
          </div>
        </aside>
      );
    }

    case "note":
      return <NoteBlock block={block} refNumbers={refNumbers} articleSlugs={articleSlugs} />;

    case "glossary":
      return (
        <div className="knowledge-glossary knowledge-wide">
          <p className="flex items-center gap-2 border-b border-ink/20 pb-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
            <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
            Glosarium · Glossary
          </p>
          <dl>
            {block.items.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 gap-1 border-b border-ink/15 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-6"
              >
                <dt className="font-display text-[1.1rem] font-semibold uppercase leading-snug tracking-[0.01em] text-ink">
                  {item.term}
                </dt>
                <dd className="text-[14px] leading-[1.7] text-ink/80">
                  <InlineText text={item.definition} refNumbers={refNumbers} articleSlugs={articleSlugs} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case "relatedArticle": {
      const target = articleLookup?.[block.slug];
      if (!target) return null;
      return (
        <Link
          href={`/under-the-hood/${target.slug}`}
          className="knowledge-wide group flex items-center justify-between gap-4 border border-ink/20 bg-ivory p-4 transition-colors hover:border-ink/50"
        >
          <span className="min-w-0">
            <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
              {target.id} · Berkas terkait
            </span>
            <span className="mt-1 block font-display text-[1.2rem] font-semibold uppercase leading-tight text-ink transition-colors group-hover:text-red">
              {target.title}
            </span>
            <span className="mt-1 block text-[13px] leading-relaxed text-ink/70">{block.reason}</span>
          </span>
          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            aria-hidden
            className="shrink-0 text-ink transition-colors group-hover:text-red"
          />
        </Link>
      );
    }

    case "relatedVehicle": {
      const vehicle = getVehicleBySlug(block.slug);
      if (!vehicle) return null;
      return (
        <Link
          href={`/vehicles/${vehicle.slug}`}
          className="knowledge-wide group flex flex-col gap-4 border border-ink/20 bg-ivory p-4 transition-colors hover:border-ink/50 sm:flex-row sm:items-center"
        >
          <span className="relative block h-20 w-full shrink-0 overflow-hidden bg-sand/25 sm:h-16 sm:w-24">
            <Image src={vehicle.heroImage} alt="" fill sizes="120px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
              {vehicle.archiveNumber} · Kendaraan terkait
            </span>
            <span className="mt-0.5 block font-display text-[1.25rem] font-semibold uppercase leading-none text-ink transition-colors group-hover:text-red">
              {vehicle.manufacturer} {vehicle.model}
            </span>
            <span className="mt-1.5 block text-[13px] leading-relaxed text-ink/70">{block.reason}</span>
          </span>
          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            aria-hidden
            className="hidden shrink-0 text-ink transition-colors group-hover:text-red sm:block"
          />
        </Link>
      );
    }

    default:
      return null;
  }
}
