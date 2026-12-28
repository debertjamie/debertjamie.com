import { type TFunction } from "i18next";
import { getAQI } from "@/src/lib/aqi";

// The standard colours for each level, so they stay as they are. `to` is where a level ends.
const levels = [
  { id: "good", to: 50, colour: "#22c55e" },
  { id: "moderate", to: 100, colour: "#facc15" },
  { id: "sensitive", to: 150, colour: "#f97316" },
  { id: "unhealthy", to: 200, colour: "#ef4444" },
  { id: "very_unhealthy", to: 300, colour: "#a855f7" },
  { id: "hazardous", to: 500, colour: "#881337" },
] as const;

// Every level is equally wide on the scale, whatever its range.
function place(aqi: number) {
  const i = Math.max(0, levels.findIndex((level) => aqi <= level.to));
  const from = levels[i - 1]?.to ?? 0;
  const part = aqi > 500 ? levels.length : i + (aqi - from) / (levels[i].to - from);
  return (part / levels.length) * 100;
}

export async function AQI({ t, lang }: { t: TFunction<"about", undefined>; lang: string }) {
  const reading = await getAQI().catch(() => null);

  if (reading?.status !== "success") {
    return (
      <div>
        <p className="text-[1.0625rem]">{t("stats.aqi.header")}</p>
        <p className="mt-2 text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.022em]">{t("stats.aqi.unknown")}</p>
      </div>
    );
  }

  const { classification, current } = reading.data;
  const { aqius, ts } = current.pollution;
  const time = new Date(ts).toLocaleString(lang === "en" ? "en-GB" : lang, {
    timeZone: "Asia/Jakarta",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div>
      <p className="text-[1.0625rem]">{t("stats.aqi.header")}</p>
      <p className="text-[clamp(4.25rem,8vw,7.25rem)] leading-none font-semibold tracking-[-0.045em]">{aqius}</p>
      <p className="mt-1 text-[1.3125rem] font-semibold">{t(`stats.aqi.classification.${classification}`)}</p>
      <div className="relative mt-4.5 mb-3.5 flex gap-0.5" aria-hidden>
        {levels.map((level) => (
          <span key={level.id} className="h-2 flex-1 first:rounded-l last-of-type:rounded-r" style={{ background: level.colour }} />
        ))}
        <b
          className="absolute -top-1.5 -ml-2.5 size-5 rounded-full border-3 border-wall bg-ink"
          style={{ left: `${place(aqius)}%` }}
        />
      </div>
      <p className="text-[1.0625rem]">{t("stats.aqi.updated", { time })}</p>
    </div>
  );
}
