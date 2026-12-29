import type { DiagramMeta } from "@/data/under-the-hood/diagram-meta";

const DIAGRAM_WIDTHS = [800, 1280, 1920] as const;

function buildSrcSet(base: string, ext: "avif" | "webp") {
  return DIAGRAM_WIDTHS.map((width) => `${base}-${width}.${ext} ${width}w`).join(", ");
}

interface DiagramImageProps {
  diagram: DiagramMeta;
  alt?: string;
  sizes: string;
  priority?: boolean;
  /** Classes for the `<picture>` wrapper. */
  className?: string;
  /** Classes for the `<img>` element itself. */
  imageClassName?: string;
}

/**
 * Responsive raster diagram. The same `-800/-1280/-1920` AVIF and WebP variants
 * used by the gamtek sheets are selected through `<picture>` and `sizes`, with
 * explicit intrinsic dimensions so the plate reserves space before loading.
 */
export function DiagramImage({
  diagram,
  alt,
  sizes,
  priority = false,
  className = "block",
  imageClassName = "block h-auto w-full",
}: DiagramImageProps) {
  const base = diagram.imageBase;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={buildSrcSet(base, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={buildSrcSet(base, "webp")} sizes={sizes} />
      <img
        src={`${base}-1920.webp`}
        width={diagram.width}
        height={diagram.height}
        alt={alt ?? diagram.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={imageClassName}
      />
    </picture>
  );
}
