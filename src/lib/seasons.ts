export type SeasonId = "christmas" | "newyear";

type Season = {
  id: SeasonId;
  /** Inclusive range as "MM-DD", evaluated in Asia/Jakarta time. May wrap past the year end. */
  start: string;
  end: string;
};

// Lunar seasons (CNY, Mid-Autumn) move every year; add them with per-year dates.
const SEASONS: Season[] = [
  { id: "christmas", start: "12-01", end: "12-30" },
  { id: "newyear", start: "12-31", end: "01-03" },
];

const SEASON_IDS = new Set<string>(SEASONS.map((s) => s.id));

function todayInJakarta(now: Date): string {
  // en-CA formats as YYYY-MM-DD; keep the MM-DD part.
  return now.toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" }).slice(5);
}

/** `?season=newyear` forces a season for previewing, `?season=none` disables it. */
export function getActiveSeason(now: Date, search: string): SeasonId | null {
  const forced = new URLSearchParams(search).get("season");
  if (forced === "none") return null;
  if (forced && SEASON_IDS.has(forced)) return forced as SeasonId;

  const today = todayInJakarta(now);
  return (
    SEASONS.find((s) =>
      s.start <= s.end
        ? s.start <= today && today <= s.end
        : s.start <= today || today <= s.end,
    )?.id ?? null
  );
}
