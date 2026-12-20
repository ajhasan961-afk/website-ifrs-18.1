// Works out a company's first IFRS 18 financial year and the comparative year to restate.
//
// The rule (IFRS 18 Standard page): IFRS 18 applies to annual reporting periods
// beginning on or after 1 January 2027.
// Assumption: the financial year is 12 months long and ends on the last day of a month.

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// The year in which IFRS 18 takes effect (periods beginning on or after 1 January 2027).
const EFFECTIVE_YEAR = 2027;

export type SimpleDate = { day: number; month: number; year: number }; // month: 1 = January
export type Period = { start: SimpleDate; end: SimpleDate };

// Number of days in a month, for example 29 for February 2028 (a leap year).
function daysInMonth(month: number, year: number): number {
  // Day 0 of the next month is the last day of this month.
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// Builds a 12-month period that starts on the 1st of startMonth in startYear.
function twelveMonthsFrom(startMonth: number, startYear: number): Period {
  const endMonth = startMonth === 1 ? 12 : startMonth - 1;
  const endYear = startMonth === 1 ? startYear : startYear + 1;
  return {
    start: { day: 1, month: startMonth, year: startYear },
    end: { day: daysInMonth(endMonth, endYear), month: endMonth, year: endYear },
  };
}

// yearEndMonth: the month the financial year ends in (1 = January ... 12 = December).
export function getIfrs18Years(yearEndMonth: number): {
  firstYear: Period;
  comparativeYear: Period;
} {
  // The financial year starts the month after the year-end month.
  const startMonth = yearEndMonth === 12 ? 1 : yearEndMonth + 1;
  // Every month of 2027 is on or after 1 January 2027, so the first
  // IFRS 18 year is the one that starts in 2027.
  const firstYear = twelveMonthsFrom(startMonth, EFFECTIVE_YEAR);
  // The comparative year is the 12 months just before it.
  const comparativeYear = twelveMonthsFrom(startMonth, EFFECTIVE_YEAR - 1);
  return { firstYear, comparativeYear };
}

// Turns a date into text such as "30 June 2028".
export function formatDate(date: SimpleDate): string {
  return `${date.day} ${MONTH_NAMES[date.month - 1]} ${date.year}`;
}
