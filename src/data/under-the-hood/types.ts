import type { DiagramId } from "./diagram-meta";

export type KnowledgeCategoryId =
  | "automotive-engineering"
  | "automotive-fundamentals"
  | "design-aerodynamics"
  | "automotive-history"
  | "motorsport-performance"
  | "automotive-culture"
  | "materials-manufacturing";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type ContentType = "Engineering File" | "Field Guide" | "History File" | "Culture Note";

export type ArticleStatus = "draft" | "scheduled" | "published";

/** A CMS media asset embedded into a hero or image block at insertion time. */
export interface ArticleMediaRef {
  id: string;
  src: string;
  width: number;
  height: number;
  credit?: string;
}

export type ReferenceType =
  | "Book"
  | "Technical Paper"
  | "Manual"
  | "Official Documentation"
  | "Research"
  | "Institutional Source"
  | "Other";

export interface ArticleReference {
  id: string;
  title: string;
  authorOrOrganization?: string;
  publisher?: string;
  publicationDate?: string;
  accessedAt?: string;
  url: string;
  referenceType?: ReferenceType;
}

/** Photo references always point at an existing PROVENANCE archive vehicle so
 *  credit, licence and source URL come from `src/data/photos.ts` — never retyped. */
export type ArticlePhotoRef =
  | { vehicleSlug: string; photo: "hero" }
  | { vehicleSlug: string; photo: "gallery"; index: number };

export type ArticleHero =
  | { kind: "photo"; vehicleSlug: string; photo: "hero" | { gallery: number }; alt?: string; caption?: string }
  | { kind: "diagram"; diagramId: DiagramId; caption?: string }
  | {
      kind: "media";
      mediaId: string;
      src: string;
      width: number;
      height: number;
      alt: string;
      caption?: string;
      credit?: string;
    };

export interface ParagraphBlock {
  type: "paragraph";
  text: string;
}

export interface HeadingBlock {
  type: "heading";
  level: 2 | 3;
  text: string;
}

export interface ListBlock {
  type: "list";
  ordered?: boolean;
  items: string[];
}

export interface ImageBlock {
  type: "image";
  /** Archive photo reference (baseline articles). Exactly one of photo/media is used. */
  photo?: ArticlePhotoRef;
  /** Uploaded CMS media asset with its dimensions and URL snapshotted at insertion. */
  media?: ArticleMediaRef;
  alt: string;
  caption?: string;
}

export interface DiagramBlock {
  type: "diagram";
  diagramId: DiagramId;
  caption?: string;
}

export interface KeyTakeawaysBlock {
  type: "keyTakeaways";
  items: string[];
}

export interface FormulaBlock {
  type: "formula";
  name: string;
  /** LaTeX source, rendered as a display equation by KaTeX. */
  expression: string;
  /** Symbols are LaTeX source too, rendered inline by KaTeX. */
  variables: { symbol: string; meaning: string; unit?: string }[];
  note?: string;
}

export interface TableBlock {
  type: "table";
  caption?: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface StepsBlock {
  type: "steps";
  title?: string;
  items: { title: string; text: string }[];
}

export interface AnalogyBlock {
  type: "analogy";
  title: string;
  analogy: string;
  mapping: string;
  limit: string;
}

export interface ApplicationBlock {
  type: "application";
  title: string;
  vehicleSlug?: string;
  text: string;
  points?: string[];
}

export interface NoteBlock {
  type: "note";
  /** `interpretation` marks editorial judgement rather than a cited fact. */
  variant?: "note" | "limitation" | "important" | "interpretation";
  title: string;
  text: string;
}

export interface GlossaryBlock {
  type: "glossary";
  items: { term: string; definition: string }[];
}

export interface RelatedArticleBlock {
  type: "relatedArticle";
  slug: string;
  reason: string;
}

export interface RelatedVehicleBlock {
  type: "relatedVehicle";
  slug: string;
  reason: string;
}

export type ArticleBlock =
  | ParagraphBlock
  | HeadingBlock
  | ListBlock
  | ImageBlock
  | DiagramBlock
  | KeyTakeawaysBlock
  | FormulaBlock
  | TableBlock
  | StepsBlock
  | AnalogyBlock
  | ApplicationBlock
  | NoteBlock
  | GlossaryBlock
  | RelatedArticleBlock
  | RelatedVehicleBlock;

export interface ArticleSection {
  /** Anchor id, unique inside one article (e.g. `konsep`, `cara-kerja`). */
  id: string;
  /** English editorial kicker shown above the heading (e.g. `THE CONCEPT`). */
  kicker: string;
  heading: string;
  content: ArticleBlock[];
}

export interface RelatedVehicleRef {
  slug: string;
  /** Why this vehicle is relevant to the article — shown to readers. */
  reason: string;
}

export interface KnowledgeArticle {
  /** Archive code, `UTH-001` … */
  id: string;
  slug: string;
  /** Indonesian editorial headline. */
  title: string;
  subtitle: string;
  excerpt: string;
  category: KnowledgeCategoryId;
  subcategory: string;
  tags: string[];
  /** Extra search vocabulary: English terms, synonyms, symbols. */
  searchTerms: string[];
  difficulty: Difficulty;
  contentType: ContentType;
  status: ArticleStatus;
  /** ISO timestamp for `scheduled` articles (e.g. 2026-12-31T09:00:00+07:00). */
  scheduledAt?: string;
  featured?: boolean;
  /** Editorial order inside the archive (lower = earlier). */
  order: number;
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
  hero?: ArticleHero;
  intro: string[];
  sections: ArticleSection[];
  relatedArticles?: string[];
  relatedVehicles?: RelatedVehicleRef[];
  references: ArticleReference[];
}
