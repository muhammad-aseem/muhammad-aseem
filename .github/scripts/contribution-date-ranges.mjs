export function offsetDate(date, offset) {
  const result = new Date(`${date}T12:00:00Z`);
  result.setUTCDate(result.getUTCDate() + offset);
  return result.toISOString().slice(0, 10);
}

export function contributionDateRanges(today) {
  const rolling365Start = offsetDate(today, -364);
  const calendarYearStart = `${today.slice(0, 4)}-01-01`;
  const firstDate =
    calendarYearStart < rolling365Start ? calendarYearStart : rolling365Start;
  const dates = [];

  for (
    let date = firstDate;
    date <= today;
    date = offsetDate(date, 1)
  ) {
    dates.push(date);
  }

  return { firstDate, rolling365Start, calendarYearStart, dates };
}

export function sumContributions(days) {
  return days.reduce((total, day) => total + day.contributions, 0);
}
