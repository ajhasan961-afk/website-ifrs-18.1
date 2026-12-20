"use client";
// "use client" means this part runs in the browser, so the dates update
// as soon as the user picks a different month.

import { useState } from "react";
import { MONTH_NAMES, formatDate, getIfrs18Years } from "@/lib/ifrs18Dates";
import SourceLink from "@/components/SourceLink";

export default function YearEndPicker() {
  // The month picked in the drop-down list. 12 = December (the starting choice).
  const [yearEndMonth, setYearEndMonth] = useState(12);
  const { firstYear, comparativeYear } = getIfrs18Years(yearEndMonth);

  return (
    <>
      <div className="field">
        <label htmlFor="year-end-month">My financial year ends in</label>
        <select
          id="year-end-month"
          value={yearEndMonth}
          onChange={(event) => setYearEndMonth(Number(event.target.value))}
        >
          {MONTH_NAMES.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* aria-live tells screen readers to read out the new dates when they change. */}
      <div className="card-grid" aria-live="polite">
        <section className="card" id="first-year">
          <h2 className="fact-label">Your first IFRS 18 year</h2>
          <p className="fact-value">
            {formatDate(firstYear.start)} to {formatDate(firstYear.end)}
          </p>
          <p>
            Your first annual financial statements under IFRS 18 will be for the year
            ending <strong>{formatDate(firstYear.end)}</strong>.
          </p>
          <SourceLink citations={[{ id: "S1" }]} />
        </section>

        <section className="card" id="comparative-year">
          <h2 className="fact-label">Comparative year to restate</h2>
          <p className="fact-value">
            {formatDate(comparativeYear.start)} to {formatDate(comparativeYear.end)}
          </p>
          <p>
            IFRS 18 is applied retrospectively, so the figures for this prior year must be
            restated when they are shown as comparatives.
          </p>
          <SourceLink citations={[{ id: "S4", pages: "15" }]} />
        </section>
      </div>
    </>
  );
}
