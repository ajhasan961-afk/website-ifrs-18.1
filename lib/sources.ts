// The IFRS Foundation pages that every fact on this site comes from.
// Each fact on a page points to one of these by its short id (S1 to S5).
// To add or fix a source, edit this list. All pages pick up the change.
// Pages were read on 20 December 2026.

export type SourceId = "S1" | "S2" | "S3" | "S4" | "S5";

export type Source = {
  short: string; // the link text shown on the page
  title: string; // the full name, shown when you hover over the link
  url: string;
};

export const SOURCES: Record<SourceId, Source> = {
  S1: {
    short: "IFRS 18 Standard page",
    title: "IFRS Foundation: IFRS 18 Presentation and Disclosure in Financial Statements (Standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  S2: {
    short: "IFRS 18 supporting material",
    title: "IFRS Foundation: IFRS 18 supporting material",
    url: "https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/",
  },
  S3: {
    short: "IASB news release, 9 April 2024",
    title: "IFRS Foundation news, 9 April 2024: New IFRS Accounting Standard will aid investor analysis of companies' financial performance",
    url: "https://www.ifrs.org/news-and-events/news/2024/04/new-ifrs-accounting-standard-will-aid-investor-analysis-of-companies-financial-performance/",
  },
  S4: {
    short: "IFRS 18 Project Summary (PDF)",
    title: "IFRS Foundation: Project Summary, IFRS 18 Presentation and Disclosure in Financial Statements (April 2024, PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  S5: {
    short: "Primary Financial Statements project page",
    title: "IFRS Foundation: Primary Financial Statements project page",
    url: "https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/",
  },
};

// One citation: which source, and (for the PDF) which page or pages.
export type Citation = {
  id: SourceId;
  pages?: string; // for example "15" or "5–7"
};
