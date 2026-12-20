import { SOURCES, type Citation } from "@/lib/sources";

// Shows a small "Source:" line under a fact, linking to the IFRS Foundation page it came from.
// Example: <SourceLink citations={[{ id: "S4", pages: "15" }]} />
// The links open in a new tab, so the user keeps their place on this site.
export default function SourceLink({ citations }: { citations: Citation[] }) {
  return (
    <p className="source">
      Source{citations.length > 1 ? "s" : ""}:{" "}
      {citations.map((citation, index) => {
        const source = SOURCES[citation.id];
        // For the PDF, adding "#page=N" opens it at the first page cited.
        const firstPage = citation.pages?.split(/[–-]/)[0];
        const href = firstPage ? `${source.url}#page=${firstPage}` : source.url;
        const label = citation.pages
          ? `${source.short}, p.${citation.pages}`
          : source.short;
        return (
          <span key={`${citation.id}-${citation.pages ?? ""}`}>
            {index > 0 && "; "}
            <a href={href} target="_blank" rel="noopener noreferrer" title={source.title}>
              {label}
            </a>
          </span>
        );
      })}
    </p>
  );
}
