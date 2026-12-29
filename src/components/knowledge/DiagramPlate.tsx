import { DiagramArt } from "@/data/under-the-hood/diagrams";
import { diagramMeta, isDiagramId } from "@/data/under-the-hood/diagram-meta";

interface DiagramPlateProps {
  diagramId: string;
  /** Overrides the metadata caption when provided. */
  caption?: string;
  className?: string;
}

/**
 * Archival plate framing for the original educational SVG diagrams. Every
 * plate is labelled honestly with its figure number, honesty label and a note
 * that it is not a manufacturer drawing.
 */
export function DiagramPlate({ diagramId, caption, className = "" }: DiagramPlateProps) {
  if (!isDiagramId(diagramId)) return null;
  const meta = diagramMeta[diagramId];

  return (
    <figure className={`knowledge-plate knowledge-wide ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-ink/20 bg-paper px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
        <span className="flex items-center gap-2 text-ink">
          <span aria-hidden className="inline-block h-1.5 w-1.5 shrink-0 bg-red" />
          <span>
            {meta.figure} · {meta.title}
          </span>
        </span>
        <span className="border border-ink/30 bg-ivory px-2 py-0.5 text-[9px] tracking-[0.14em] text-ink">
          {meta.honesty}
        </span>
      </div>

      <div className="knowledge-plate-scroll" tabIndex={0} role="region" aria-label={`Diagram ${meta.figure}: ${meta.title}. Pada layar sempit, geser horizontal untuk melihat seluruh diagram.`}>
        <div className="knowledge-plate-canvas">
          <div className="knowledge-plate-art bg-paper">
            <DiagramArt id={diagramId} alt={meta.alt} />
          </div>
        </div>
      </div>
      <p className="knowledge-plate-hint">
        <span aria-hidden="true">↔</span> Geser diagram ke kiri atau kanan untuk membaca seluruh label.
      </p>

      <figcaption className="flex flex-col gap-2 border-t border-ink/20 px-4 py-3.5 sm:px-5">
        <p className="text-[13.5px] leading-relaxed text-ink/80">{caption?.trim() || meta.caption}</p>
        <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-muted">
          Ilustrasi edukasi asli PROVENANCE · {meta.honesty} · Bukan gambar teknik pabrikan
        </p>
      </figcaption>
    </figure>
  );
}
