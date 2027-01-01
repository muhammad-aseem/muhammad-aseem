import assert from "node:assert/strict";
import test from "node:test";
import {
  contributionDateRanges,
  sumContributions,
} from "./contribution-date-ranges.mjs";
import {
  currentContributionStreak,
  longestContributionStreak,
} from "../../activity/streak-utils.mjs";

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

test("calendar-year longest streak starts fresh on January 1", () => {
  const days = [
    { date: "2026-12-30", contributions: 1 },
    { date: "2026-12-31", contributions: 1 },
    { date: "2027-01-01", contributions: 1 },
  ];
  const calendarYearDays = days.filter((day) => day.date >= "2027-01-01");

  assert.equal(longestContributionStreak(calendarYearDays), 1);
});

test("rolling longest streak stays continuous across January 1", () => {
  const days = [
    { date: "2026-12-30", contributions: 1 },
    { date: "2026-12-31", contributions: 1 },
    { date: "2027-01-01", contributions: 1 },
  ];

  assert.equal(longestContributionStreak(days), 3);
});

test("current streak remains continuous across January 1", () => {
  const days = [
    { date: "2026-12-30", contributions: 1 },
    { date: "2026-12-31", contributions: 1 },
    { date: "2027-01-01", contributions: 1 },
  ];

  assert.equal(currentContributionStreak(days), 3);
});

test("current streak can continue from the prior year when today is inactive", () => {
  const days = [
    { date: "2026-12-30", contributions: 0 },
    { date: "2026-12-31", contributions: 1 },
    { date: "2027-01-01", contributions: 0 },
  ];

  assert.equal(currentContributionStreak(days), 1);
});

test("calendar-year longest streak is zero before a contribution in the new year", () => {
  const days = [
    { date: "2026-12-30", contributions: 1 },
    { date: "2026-12-31", contributions: 1 },
    { date: "2027-01-01", contributions: 0 },
  ];
  const calendarYearDays = days.filter((day) => day.date >= "2027-01-01");

  assert.equal(longestContributionStreak(calendarYearDays), 0);
});
