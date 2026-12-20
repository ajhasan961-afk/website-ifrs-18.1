// "YOUR DATES" PAGE: the user picks their year-end month and sees their first
// IFRS 18 year and the comparative year to restate.
// The calculation is in lib/ifrs18Dates.ts. The drop-down is in components/YearEndPicker.tsx.

import type { Metadata } from "next";
import YearEndPicker from "@/components/YearEndPicker";
import SourceLink from "@/components/SourceLink";

export const metadata: Metadata = { title: "Your dates" };

export default function YourDatesPage() {
  return (
    <>
      <h1>Your IFRS 18 dates</h1>
      <p className="lead">
        IFRS 18 applies to annual reporting periods beginning on or after 1 January 2027,
        and the comparative figures for the year before are restated. Pick the month your
        financial year ends to see your dates.
      </p>
      <SourceLink citations={[{ id: "S1" }, { id: "S4", pages: "15" }]} />

      <YearEndPicker />

      <div className="note">
        <ul>
          <li>
            These are the dates from which IFRS 18 is required. A company may choose to
            apply it earlier. <SourceLink citations={[{ id: "S1" }]} />
          </li>
          <li>
            IFRS 18 also applies to interim financial statements during your first IFRS 18
            year. <SourceLink citations={[{ id: "S4", pages: "15" }]} />
          </li>
          <li>
            This page assumes a 12-month financial year that ends on the last day of a
            month. It does not cover 52- or 53-week years.
          </li>
          <li>
            The dates follow the IASB&apos;s effective date. Confirm with your auditor how
            IFRS 18 applies to your company in Pakistan.
          </li>
        </ul>
      </div>
    </>
  );
}
