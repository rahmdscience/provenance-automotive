import type {
  AnalogyBlock,
  ApplicationBlock,
  ArticleBlock,
  ArticlePhotoRef,
  ArticleReference,
  DiagramBlock,
  FormulaBlock,
  GlossaryBlock,
  HeadingBlock,
  ImageBlock,
  KeyTakeawaysBlock,
  ListBlock,
  NoteBlock,
  ParagraphBlock,
  StepsBlock,
  TableBlock,
} from "./types";

/** Tiny authoring helpers keep article files declarative and typo-resistant. */

export const p = (text: string): ParagraphBlock => ({ type: "paragraph", text });
export const h = (text: string, level: 2 | 3 = 3): HeadingBlock => ({
  type: "heading",
  level,
  text,
});
export const ul = (...items: string[]): ListBlock => ({ type: "list", items });
export const ol = (...items: string[]): ListBlock => ({ type: "list", ordered: true, items });
export const keyTakeaways = (...items: string[]): KeyTakeawaysBlock => ({
  type: "keyTakeaways",
  items,
});
export const formula = (block: Omit<FormulaBlock, "type">): FormulaBlock => ({
  type: "formula",
  ...block,
});
export const table = (block: Omit<TableBlock, "type">): TableBlock => ({ type: "table", ...block });
export const steps = (items: { title: string; text: string }[], title?: string): StepsBlock => ({
  type: "steps",
  title,
  items,
});
export const analogy = (block: Omit<AnalogyBlock, "type">): AnalogyBlock => ({
  type: "analogy",
  ...block,
});
export const application = (block: Omit<ApplicationBlock, "type">): ApplicationBlock => ({
  type: "application",
  ...block,
});
export const note = (
  title: string,
  text: string,
  variant: NoteBlock["variant"] = "note",
): NoteBlock => ({ type: "note", variant, title, text });
/** Explicitly marks editorial judgement, distinct from cited facts. */
export const interpretation = (title: string, text: string): NoteBlock =>
  note(title, text, "interpretation");
export const glossary = (...items: { term: string; definition: string }[]): GlossaryBlock => ({
  type: "glossary",
  items,
});
export const diagram = (diagramId: DiagramBlock["diagramId"], caption?: string): DiagramBlock => ({
  type: "diagram",
  diagramId,
  caption,
});
export const image = (
  photo: ArticlePhotoRef,
  alt: string,
  caption?: string,
): ImageBlock => ({ type: "image", photo, alt, caption });

export const heroPhoto = (
  vehicleSlug: string,
  photo: "hero" | { gallery: number },
  alt: string,
  caption?: string,
) => ({ kind: "photo" as const, vehicleSlug, photo, alt, caption });

export const heroDiagram = (diagramId: DiagramBlock["diagramId"], caption?: string) => ({
  kind: "diagram" as const,
  diagramId,
  caption,
});

export const ref = (
  id: string,
  block: Omit<ArticleReference, "id">,
): ArticleReference => ({ id, ...block });

export function isBlockArray(value: unknown): value is ArticleBlock[] {
  return Array.isArray(value);
}
