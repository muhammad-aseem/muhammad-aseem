function previousDate(date) {
  const previous = new Date(`${date}T12:00:00Z`);
  previous.setUTCDate(previous.getUTCDate() - 1);
  return previous.toISOString().slice(0, 10);
}

export function currentContributionStreak(days) {
  let streak = 0;
  let currentDate;

  for (let index = days.length - 1; index >= 0; index -= 1) {
    const { date, contributions } = days[index];
    if (contributions === 0) {
      if (index === days.length - 1) continue;
      break;
    }
    if (currentDate && previousDate(currentDate) !== date) break;
    streak += 1;
    currentDate = date;
  }

  return streak;
}

export function longestContributionStreak(days) {
  let longest = 0;
  let running = 0;
  let priorDate;

  for (const { date, contributions } of days) {
    running =
      contributions > 0 && priorDate === previousDate(date)
        ? running + 1
        : contributions > 0
          ? 1
          : 0;
    longest = Math.max(longest, running);
    priorDate = date;
  }

  return longest;
}
