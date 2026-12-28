/**
 * Renders structured data as JSON-LD. React 19 writes plain text children of
 * `<script>` verbatim, so no `dangerouslySetInnerHTML` is needed; `<` is
 * escaped to `\u003c` so a literal `</script>` inside a string can never
 * terminate the tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json">{json}</script>;
}
