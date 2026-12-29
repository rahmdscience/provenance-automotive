import Image from "next/image";
import type { KnowledgeCardData } from "@/data/under-the-hood";
import { diagramMeta } from "@/data/under-the-hood/diagram-meta";
import { DiagramImage } from "./DiagramImage";

interface ArticleVisualProps {
  visual: KnowledgeCardData["hero"];
  /** Used for the honest fallback panel when no visual exists. */
  title?: string;
  fallbackLabel?: string;
  sizes?: string;
  priority?: boolean;
  /** Sizing / positioning classes for the visual box (default aspect-[16/10]). */
  className?: string;
  imageClassName?: string;
}

/**
 * Card / header visual for an article: archive photograph, educational diagram,
 * or an honest typographic placeholder when a piece has no visual at all.
 */
export function ArticleVisual({
  visual,
  title,
  fallbackLabel,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px",
  priority = false,
  className = "aspect-[16/10]",
  imageClassName = "object-cover",
}: ArticleVisualProps) {
  if (!visual) {
    return (
      <div
        className={`bp-paper-grid relative flex flex-col justify-between gap-3 overflow-hidden bg-paper p-4 ${className}`}
      >
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
          {fallbackLabel ?? "UNDER THE HOOD"}
        </span>
        {title && (
          <span className="font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-semibold uppercase leading-[0.96] text-ink/80">
            {title}
          </span>
        )}
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          Arsip visual belum tersedia
        </span>
      </div>
    );
  }

  if (visual.kind === "photo") {
    return (
      <div className={`relative overflow-hidden bg-sand/25 ${className}`}>
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`${imageClassName} transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]`}
        />
      </div>
    );
  }

  const meta = diagramMeta[visual.diagramId];
  return (
    <div className={`relative overflow-hidden bg-paper ${className}`}>
      <DiagramImage
        diagram={meta}
        alt={visual.alt || meta.alt}
        sizes={sizes}
        priority={priority}
        className="block h-full w-full"
        imageClassName="block h-full w-full object-contain"
      />
    </div>
  );
}
