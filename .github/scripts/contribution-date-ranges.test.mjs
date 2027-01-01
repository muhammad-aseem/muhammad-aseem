import assert from "node:assert/strict";
import test from "node:test";
import {
  contributionDateRanges,
  sumContributions,
} from "./contribution-date-ranges.mjs";

test("keeps a full rolling 365-day range across New Year's Day", () => {
  const ranges = contributionDateRanges("2027-01-01");

  assert.equal(ranges.rolling365Start, "2026-01-02");
  assert.equal(ranges.firstDate, "2026-01-02");
  assert.equal(ranges.calendarYearStart, "2027-01-01");
  assert.equal(ranges.dates.length, 365);
  assert.equal(ranges.dates.at(-1), "2027-01-01");
  assert.equal(
    ranges.dates.filter((date) => date >= ranges.calendarYearStart).length,
    1,
  );
});

test("includes leap day in calendar-year totals without shortening rolling 365", () => {
  const ranges = contributionDateRanges("2024-12-31");
  const calendarYearDays = ranges.dates.filter(
    (date) => date >= ranges.calendarYearStart,
  );
  const rolling365Days = ranges.dates.filter(
    (date) => date >= ranges.rolling365Start,
  );

  assert.equal(ranges.firstDate, "2024-01-01");
  assert.equal(calendarYearDays.length, 366);
  assert.equal(rolling365Days.length, 365);
  assert.equal(rolling365Days[0], "2024-01-02");
});

test("sums the exact daily values supplied for a displayed period", () => {
  assert.equal(
    sumContributions([
      { contributions: 2 },
      { contributions: 0 },
      { contributions: 3 },
    ]),
    5,
  );
});
