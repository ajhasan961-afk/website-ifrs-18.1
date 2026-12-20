// The eight transition tasks shown on the Checklist page.
// To change a task, edit its title or detail. Keep each "id" unchanged,
// because the browser remembers ticks by id.

import type { Citation } from "@/lib/sources";

export type Task = {
  id: string;
  title: string;
  detail: string;
  sources: Citation[];
};

export const TASKS: Task[] = [
  {
    id: "dates",
    title: "Confirm your first IFRS 18 year and the comparative year to restate",
    detail:
      "Use the Your dates page. Plan for interim financial statements in the first IFRS 18 year as well.",
    sources: [{ id: "S4", pages: "15" }],
  },
  {
    id: "categories",
    title: "Map every income and expense line to the new categories",
    detail: "Operating, investing, financing, income taxes or discontinued operations.",
    sources: [{ id: "S4", pages: "5–7" }],
  },
  {
    id: "main-business",
    title: "Check whether investing in assets or financing customers is a main business activity",
    detail:
      "If it is, some income and expenses that would otherwise be investing or financing are classified as operating.",
    sources: [{ id: "S4", pages: "8" }],
  },
  {
    id: "subtotals",
    title: "Build the two new subtotals",
    detail: "Operating profit, and profit before financing and income taxes.",
    sources: [{ id: "S4", pages: "5" }],
  },
  {
    id: "find-mpms",
    title: "Find your management-defined performance measures",
    detail:
      "List the profit measures used in press releases, investor presentations and management commentary, and decide which are MPMs.",
    sources: [{ id: "S4", pages: "9–10" }],
  },
  {
    id: "mpm-note",
    title: "Draft the single MPM note",
    detail:
      "Include a reconciliation to the most comparable IFRS subtotal, showing the tax and non-controlling interest effect of each item.",
    sources: [{ id: "S4", pages: "11" }],
  },
  {
    id: "expenses",
    title: "Review how operating expenses are grouped and presented",
    detail:
      "By nature, by function or a mix. If by function, gather depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each line.",
    sources: [{ id: "S4", pages: "13" }],
  },
  {
    id: "cash-flows",
    title: "Update the statement of cash flows",
    detail:
      "Start the indirect method from operating profit, and reclassify interest and dividends paid and received.",
    sources: [{ id: "S4", pages: "14" }],
  },
];
