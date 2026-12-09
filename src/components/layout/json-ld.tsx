/**
 * Renders schema.org structured data as a JSON-LD script tag.
 * Content comes only from site data; `<` is escaped so the payload can't close the tag.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
