import katex from "katex";

interface TexProps {
  /** LaTeX source from trusted article data (static archive or CMS admin) — rendered with trust disabled. */
  tex: string;
  display?: boolean;
  className?: string;
}

/**
 * Server-renders LaTeX with KaTeX. Input comes only from typed local article
 * data; `trust: false` keeps KaTeX from accepting raw HTML/MathML commands.
 * KaTeX emits accessible MathML alongside its visual HTML.
 */
export function Tex({ tex, display = false, className = "" }: TexProps) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    trust: false,
    strict: false,
    output: "htmlAndMathml",
  });

  return (
    <span
      className={`knowledge-tex ${display ? "knowledge-tex-display" : "knowledge-tex-inline"} ${className}`.trim()}
      // KaTeX output is generated from trusted local content with trust disabled.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
