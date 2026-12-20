// HOME PAGE: what IFRS 18 is, and four key facts.
// Each fact shows the IFRS Foundation page it comes from (see lib/sources.ts).

import Link from "next/link";
import SourceLink from "@/components/SourceLink";
import type { Citation } from "@/lib/sources";

// The four key facts. To change wording, edit the text here.
const KEY_FACTS: { label: string; value: string; detail: string; sources: Citation[] }[] = [
  {
    label: "Issued",
    value: "9 April 2024",
    detail: "Issued by the International Accounting Standards Board (IASB).",
    sources: [{ id: "S2" }, { id: "S5" }],
  },
  {
    label: "Effective date",
    value: "1 January 2027",
    detail:
      "Applies to annual reporting periods beginning on or after 1 January 2027. A company may choose to apply it earlier.",
    sources: [{ id: "S1" }, { id: "S5" }],
  },
  {
    label: "What it replaces",
    value: "IAS 1",
    detail:
      "IFRS 18 replaces IAS 1 Presentation of Financial Statements. Some IAS 1 paragraphs were kept in IFRS 18, and others moved to IAS 8 and IFRS 7.",
    sources: [{ id: "S1" }],
  },
  {
    label: "How it is applied",
    value: "Retrospectively",
    detail:
      "Comparative figures for the prior year are restated, in line with IAS 8. The new requirements also apply to interim financial statements in the first year.",
    sources: [{ id: "S4", pages: "15" }],
  },
];

export default function HomePage() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p className="lead">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new
        IFRS Accounting Standard that sets the overall rules for how companies present and
        disclose information in their financial statements. Its main focus is the
        statement of profit or loss.
      </p>
      <SourceLink citations={[{ id: "S1" }]} />
      <p>
        IFRS 18 changes how financial performance is presented and disclosed, not how it
        is measured. It affects every company that uses IFRS Accounting Standards.
      </p>
      <SourceLink citations={[{ id: "S4", pages: "2" }, { id: "S3" }]} />

      <h2>Four key facts</h2>
      <div className="card-grid">
        {KEY_FACTS.map((fact) => (
          <section className="card" key={fact.label}>
            <h3 className="fact-label">{fact.label}</h3>
            <p className="fact-value">{fact.value}</p>
            <p>{fact.detail}</p>
            <SourceLink citations={fact.sources} />
          </section>
        ))}
      </div>

      <h2>Where to go next</h2>
      <ul>
        <li>
          <Link href="/what-changes">What changes</Link>: the five main changes, in plain
          words.
        </li>
        <li>
          <Link href="/your-dates">Your dates</Link>: pick your year-end month to see your
          first IFRS 18 year and the year to restate.
        </li>
        <li>
          <Link href="/checklist">Checklist</Link>: eight transition tasks to tick off as
          your team completes them.
        </li>
      </ul>
    </>
  );
}
