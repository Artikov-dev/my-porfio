// Numbers for the GitHub section, computed from public data (no token needed).
export interface Contribution {
  date: string;
  count: number;
}

// Longest run of consecutive days with at least one contribution
export const longestStreak = (days: Contribution[]) => {
  let best = 0;
  let run = 0;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
};

// Most used language across the user's own (non-fork) repositories
export const topLanguage = (repos: { language: string | null; fork: boolean }[]) => {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
};
