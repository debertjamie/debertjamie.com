import { type TFunction } from "i18next";
import { getWakatimeData } from "@/src/lib/wakatime";

// Ranked bars: length is the information, so one colour is enough and the top language gets the green.
export async function Wakatime({ t }: { t: TFunction<"about", undefined> }) {
  const data = await getWakatimeData().catch(() => null);
  const languages = (data?.languages ?? []).filter((l) => l.total_seconds > 0).slice(0, 8);
  const max = languages[0]?.total_seconds ?? 1;

  return (
    <div>
      <h3 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.022em]">{t("stats.wakatime.languages")}</h3>
      {languages.length === 0 ? (
        <p className="mt-2">{t("stats.wakatime.empty")}</p>
      ) : (
        <ol className="mt-5 grid gap-3.5 font-semibold">
          {languages.map((language, i) => (
            <li key={language.name} className="grid grid-cols-[98px_minmax(0,1fr)] items-center gap-2.5 md:grid-cols-[140px_minmax(0,1fr)] md:gap-4">
              <span className="wrap-anywhere">{language.name}</span>
              {/* The longest bar leaves 100px for its number. */}
              <span className="flex items-center gap-3 whitespace-nowrap tabular-nums">
                <span
                  className={`h-4 shrink-0 rounded-r ${i === 0 ? "bg-leaf" : "bg-[#6f8a78]"}`}
                  style={{ width: `calc((100% - 100px) * ${(language.total_seconds / max).toFixed(3)})` }}
                />
                {t("stats.wakatime.hours", { hours: (language.total_seconds / 3600).toFixed(1) })}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
