import { type TFunction } from "i18next";
import { getContributions } from "@/src/lib/github";
import { Year } from "./year";

export async function GitHub({ t, lang }: { t: TFunction<"about", undefined>; lang: string }) {
  const data = await getContributions().catch(() => null);
  if (!data) {
    return (
      <>
        <h3 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.022em]">{t("stats.github.title")}</h3>
        <p className="mt-2">{t("stats.github.empty")}</p>
      </>
    );
  }

  const days = data.weeks.flatMap((week) => week.contributionDays);
  // Dates arrive as yyyy-mm-dd; read them as UTC so they never shift a day.
  const month = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { month: "long", year: "numeric", timeZone: "UTC" });
  const months = new Map<string, number>();
  for (const day of days) {
    const name = month.format(new Date(day.date));
    months.set(name, (months.get(name) ?? 0) + day.contributionCount);
  }

  return (
    <>
      <Year days={days.map((day) => ({ date: day.date, count: day.contributionCount, level: day.contributionLevel }))} offset={days[0]?.weekday ?? 0} total={data.totalContributions} lang={lang} />
      <details className="mt-3.5">
        <summary className="inline-flex min-h-11 list-none items-center font-semibold underline decoration-2 underline-offset-6 hover:text-leaf hover:decoration-4 active:opacity-70 [&::-webkit-details-marker]:hidden">
          {t("stats.github.table")}
        </summary>
        <table className="tabular-nums">
          <thead>
            <tr>
              <th scope="col" className="py-1 pr-8 text-left font-medium">{t("stats.github.month")}</th>
              <th scope="col" className="py-1 text-right font-medium">{t("stats.github.count")}</th>
            </tr>
          </thead>
          <tbody>
            {[...months].map(([name, count]) => (
              <tr key={name}>
                <th scope="row" className="py-1 pr-8 text-left font-medium">{name}</th>
                <td className="py-1 text-right">{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
