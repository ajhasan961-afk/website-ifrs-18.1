# IFRS 18 Ready: practice site

A small website that helps a finance team in Pakistan prepare for the move from
**IAS 1** to **IFRS 18 Presentation and Disclosure in Financial Statements**.

> This is a practice site and not professional advice.

It has four pages, with a menu at the top and a disclaimer at the bottom of each:

| Page | Address | What it does |
|------|---------|--------------|
| Home | `/` | What IFRS 18 is, with four key facts: when it was issued, when it takes effect, what it replaces and how it is applied |
| What changes | `/what-changes` | The five main changes, each in two or three plain sentences |
| Your dates | `/your-dates` | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate |
| Checklist | `/checklist` | Eight transition tasks you can tick, with a count of tasks done |

There is no database, no sign-in, no secrets and no `.env` file. Checklist ticks are
saved only in your own browser (its "localStorage") and are never sent anywhere.

It is built with [Next.js](https://nextjs.org) and TypeScript.

---

## How to run it on your computer

1. **Install Node.js** (one time only). Download the "LTS" version from
   <https://nodejs.org> and install it with the default options.
2. **Open a terminal in this folder.** In GitHub Desktop choose
   *Repository → Open in Command Prompt* (or *Open in PowerShell*).
3. **Install the site's building blocks** (one time only, and again after any
   change to `package.json`):

   ```
   npm install
   ```

4. **Start the site:**

   ```
   npm run dev
   ```

5. Open <http://localhost:3000> in your browser. Changes you save to the files
   show up in the browser straight away.
6. To stop the site, go back to the terminal and press `Ctrl + C`.

Two other useful commands:

| Command | What it does |
|---------|--------------|
| `npm run lint` | Checks the code for common mistakes |
| `npm run build` | Builds the finished site, the same way Vercel will. If this passes, Vercel will be able to publish it |

---

## How to change the colours

**All colours live in one file: [`app/globals.css`](app/globals.css)**, at the top,
in the block that starts with `:root {`. No other file contains a colour, so editing
that block changes the whole site.

The site's main colour is light cyan, `#66FFFF`. The other colours are shades of the
same cyan:

| Name | Used for | Current colour |
|------|----------|----------------|
| `--brand` | Main colour: top bar, numbered circles, text of the current page in the menu | `#66ffff` (light cyan) |
| `--brand-dark` | Deeper shade: progress bar, tick boxes, drop-down border, edges of the top bar and circles | `#008b8b` (dark cyan) |
| `--brand-text` | The main colour used as text: headings, links, big figures | `#005f5f` (deep teal) |
| `--on-brand` | Text on top of the main colour, and the marker behind the current page in the menu | `#003333` (very dark teal) |
| `--page-bg` | Page background | `#ffffff` (white) |
| `--text` | Normal text | `#102020` (near black) |
| `--muted-text` | Quieter text, such as "Source" lines and the footer | `#3f5555` (grey teal) |
| `--border` | Thin lines around boxes | `#b8e0e0` (pale cyan grey) |
| `--card-bg` | Background of boxes and the footer | `#e6fbfb` (very pale cyan) |
| `--focus-ring` | Outline shown when moving around with the keyboard | `#b45309` (amber) |

**Why the headings are not `#66FFFF`.** Light cyan is too pale to read as text on a
white page, and white text on it is just as hard to read (about 1.2 : 1, where 4.5 : 1
is the usual minimum). So the cyan fills the top bar and highlights. Text uses darker
teals of the same colour: every text colour above reads at 7 : 1 or better.

**If you choose a new main colour**, set `--on-brand` and `--brand-text` to match it:

- If the main colour is **light** (like this cyan), `--on-brand` must be **dark**.
- If the main colour is **dark** (like a dark green or navy), `--on-brand` can be **white**.
- `--brand-text` must always be dark enough to read on white.

For example, to go back to the original dark green and white theme, use:

```css
  --brand: #14532d;
  --brand-dark: #0b3a1f;
  --brand-text: #14532d;
  --on-brand: #ffffff;
  --text: #1a1a1a;
  --muted-text: #4a5550;
  --border: #cfd8d3;
  --card-bg: #eef5f0;
```

Tip: keep text easy to read. Dark text on a light background (or white text on a dark
colour) works best on a phone in daylight.

---

## Where the facts come from

Only the IFRS Foundation's own pages on IFRS 18 were used (read on 20 December 2026).
On the site, every fact has a "Source" link to the page it came from. The sources are
listed once in [`lib/sources.ts`](lib/sources.ts).

| Id | Page | Facts taken from it |
|----|------|---------------------|
| S1 | [IFRS 18 Standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/) | Effective for annual periods beginning on or after 1 January 2027, with earlier application permitted. Replaces IAS 1, with some paragraphs kept and others moved to IAS 8 and IFRS 7. Focus on the statement of profit or loss. Two new subtotals, MPM disclosures, and aggregation and disaggregation principles |
| S2 | [IFRS 18 supporting material](https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/) | Issued on 9 April 2024 |
| S3 | [IASB news release, 9 April 2024](https://www.ifrs.org/news-and-events/news/2024/04/new-ifrs-accounting-standard-will-aid-investor-analysis-of-companies-financial-performance/) | Affects all companies using IFRS Accounting Standards. Three defined categories. MPMs become subject to audit. More transparency about operating expenses |
| S4 | [IFRS 18 Project Summary, April 2024 (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf) | p.2: changes presentation and disclosure, not measurement. p.4–7: categories and subtotals. p.8: banks and insurers. p.9–11: MPMs and the single note. p.13: grouping and specified expenses by nature. p.14: cash-flow changes. p.15: retrospective application with restated comparatives, and interim statements in the first year |
| S5 | [Primary Financial Statements project page](https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/) | Backs up S1 and S2: issued April 2024, replaces IAS 1, effective 1 January 2027 |

**How the "Your dates" page works.** It takes the first 12-month financial year that
starts on or after 1 January 2027 (S1), and the year before it as the comparative year
(S4, p.15). It assumes the year ends on the last day of a month, so 52- or 53-week years
are not covered. It does not cover rules on local adoption in Pakistan: confirm those
with your auditor.

---

## Where things are

| File | What is in it |
|------|---------------|
| `app/globals.css` | All colours (at the top) and the page styles |
| `app/layout.tsx` | The frame around every page: header, page, footer |
| `app/page.tsx` | Home page |
| `app/what-changes/page.tsx` | What changes page |
| `app/your-dates/page.tsx` | Your dates page (the calculation is in `lib/ifrs18Dates.ts`) |
| `app/checklist/page.tsx` | Checklist page (the tasks are in `lib/checklistTasks.ts`) |
| `components/` | Pieces used on several pages: header, footer, source links, the month picker, the checklist |
| `lib/sources.ts` | The list of IFRS Foundation pages used |

Do not edit or commit the `node_modules` and `.next` folders. They are created
automatically, and `.gitignore` already keeps them out of GitHub.

---

## Publishing on Vercel (free account)

1. Commit and push this folder to GitHub with GitHub Desktop.
2. On <https://vercel.com>, choose **Add New → Project** and import this GitHub
   repository.
3. Vercel recognises Next.js by itself. Leave every setting as it is (no environment
   variables are needed) and click **Deploy**.
4. Each later push to GitHub publishes a new version automatically.

---

## Optional: switch off Next.js usage statistics

When you run `npm run dev` or `npm run build`, the Next.js tools send anonymous usage
statistics to the Next.js team. This is separate from the website itself, which sends
nothing. To switch it off on your computer, run once:

```
npx next telemetry disable
```
