// "WHAT CHANGES" PAGE: the five main changes, each in two or three plain sentences.
// Each change shows the IFRS Foundation page(s) it comes from (see lib/sources.ts).

import type { Metadata } from "next";
import SourceLink from "@/components/SourceLink";
import type { Citation } from "@/lib/sources";

export const metadata: Metadata = { title: "What changes" };

// The five changes. To change wording, edit the text here.
const CHANGES: { title: string; text: string[]; sources: Citation[] }[] = [
  {
    title: "New categories in the statement of profit or loss",
    text: [
      "Every item of income and expense is classified into one of five categories: operating, investing, financing, income taxes or discontinued operations.",
      "Operating is the default category: it holds everything not classified elsewhere, including items that are unusual or volatile.",
      "Companies whose main business is investing in assets or lending to customers, such as banks and insurers, classify some of these items as operating instead.",
    ],
    sources: [{ id: "S4", pages: "5–8" }, { id: "S3" }],
  },
  {
    title: "Two new required subtotals",
    text: [
      "The statement of profit or loss must show two defined subtotals: operating profit, and profit before financing and income taxes.",
      "These give every company the same basic structure, so performance is easier to compare. The final profit figure itself does not change.",
    ],
    sources: [{ id: "S1" }, { id: "S4", pages: "4–5" }],
  },
  {
    title: "Disclosure of management-defined performance measures",
    text: [
      "Management-defined performance measures (MPMs) are a company's own subtotals of income and expenses, such as an 'adjusted profit', used in public communications like press releases and investor presentations.",
      "They must be explained in a single note to the financial statements, with a reconciliation to the most comparable subtotal or total required by IFRS, showing the tax and non-controlling interest effect of each reconciling item.",
      "Because the note is part of the financial statements, these measures become subject to audit.",
    ],
    sources: [{ id: "S1" }, { id: "S4", pages: "9–11" }, { id: "S3" }],
  },
  {
    title: "Better grouping of information, including operating expenses",
    text: [
      "New principles explain when to combine items that share characteristics, when to split items that differ, and whether information belongs in the primary statements or the notes.",
      "Operating expenses are presented by nature, by function, or a mix, whichever gives the most useful summary.",
      "A company that presents expenses by function must disclose in the notes the depreciation, amortisation, employee benefits, impairment losses and inventory write-downs included in each line.",
    ],
    sources: [{ id: "S1" }, { id: "S4", pages: "13" }, { id: "S3" }],
  },
  {
    title: "Limited changes to the statement of cash flows",
    text: [
      "Under the indirect method, cash flows from operating activities must start from the operating profit subtotal.",
      "For most companies the choice of where to show interest and dividends is removed: amounts paid generally go in financing activities, and amounts received generally go in investing activities.",
    ],
    sources: [{ id: "S4", pages: "14" }],
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes under IFRS 18</h1>
      <p className="lead">
        IFRS 18 replaces IAS 1. These are the five main changes a finance team will notice.
      </p>

      <ol className="change-list">
        {CHANGES.map((change, index) => (
          <li className="card" key={change.title}>
            <h2>
              <span className="change-number" aria-hidden="true">
                {index + 1}
              </span>
              {change.title}
            </h2>
            <p>{change.text.join(" ")}</p>
            <SourceLink citations={change.sources} />
          </li>
        ))}
      </ol>
    </>
  );
}
