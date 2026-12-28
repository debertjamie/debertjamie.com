"use client";
import { useT } from "next-i18next/client";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { ContributionLevel } from "@/src/lib/github";

type Day = { date: string; count: number; level: ContributionLevel };

const TONES: Record<ContributionLevel, string> = {
  NONE: "#2f6647",
  FIRST_QUARTILE: "#5fa579",
  SECOND_QUARTILE: "#8ccb9f",
  THIRD_QUARTILE: "#b8e6c5",
  FOURTH_QUARTILE: "#effdf2",
};
const STEPS: Record<string, number> = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 };
const leaf = "aspect-square rounded-[0_55%]";

// A year of contributions, one column per week. Each day is a small leaf; point at one or use the arrow keys to read it.
export function Year({ days, offset, total, lang }: { days: Day[]; offset: number; total: number; lang: string }) {
  const { t } = useT("about");
  const [at, setAt] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const locale = lang === "en" ? "en-GB" : lang;
  const weeks = Math.ceil((offset + days.length) / 7);
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(12px, 1fr))` };
  const day = at === null ? null : days[at];

  // Where the year doesn't fit, start at today instead of a year ago.
  useEffect(() => {
    scroller.current?.scrollTo({ left: scroller.current.scrollWidth, behavior: "instant" });
  }, []);

  function point(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const column = Math.floor(((event.clientX - box.x) / box.width) * weeks);
    const row = Math.floor(((event.clientY - box.y) / box.height) * 7);
    const i = column * 7 + row - offset;
    setAt(days[i] ? i : null);
  }

  function step(event: KeyboardEvent) {
    const by = STEPS[event.key];
    if (!by) return;
    event.preventDefault();
    const next = at === null ? days.length - 1 : Math.max(0, Math.min(days.length - 1, at + by));
    setAt(next);
    grid.current?.children[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-7 gap-y-1 md:pr-[clamp(20px,5vw,70px)]">
        <h3 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.022em]">{t("stats.github.title")}</h3>
        <p className="text-[1.1875rem] tabular-nums" aria-live="polite">
          {day
            ? t("stats.github.day", {
                count: day.count,
                date: new Date(day.date).toLocaleDateString(locale, { dateStyle: "long", timeZone: "UTC" }),
              })
            : t("stats.github.total", { count: total })}
        </p>
      </div>
      <div ref={scroller} className="thin-scrollbar mt-6 overflow-x-auto p-1">
        <div className="min-w-211">
          <div className="mb-2 grid gap-1 text-[0.9375rem]" style={columns} aria-hidden>
            {days.map((d, i) =>
              d.date.endsWith("-01") ? (
                <span key={d.date} className="whitespace-nowrap" style={{ gridColumn: `${Math.min(weeks - 2, Math.floor((i + offset) / 7) + 1)} / span 3` }}>
                  {new Date(d.date).toLocaleDateString(locale, { month: "short", timeZone: "UTC" })}
                </span>
              ) : null,
            )}
          </div>
          <div
            ref={grid}
            role="group"
            tabIndex={0}
            aria-label={t("stats.github.help")}
            onPointerMove={point}
            onPointerDown={point}
            onPointerLeave={(event) => event.pointerType === "mouse" && setAt(null)}
            onBlur={() => setAt(null)}
            onKeyDown={step}
            className="grid grid-flow-col grid-rows-7 gap-1"
            style={columns}
          >
            {days.map((d, i) => (
              <span
                key={d.date}
                className={`${leaf} ${i === at ? "outline-2 outline-offset-1 outline-white" : ""}`}
                style={{ background: TONES[d.level], gridRowStart: i === 0 ? offset + 1 : undefined }}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-[0.9375rem]" aria-hidden>
        {t("stats.github.less")}
        {Object.values(TONES).map((tone) => (
          <span key={tone} className={`${leaf} w-3.75`} style={{ background: tone }} />
        ))}
        {t("stats.github.more")}
      </p>
    </>
  );
}
