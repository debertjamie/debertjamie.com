import type { TFunction } from "i18next";

const jobs = [
  { id: "utokyo", current: true },
  { id: "breathe", current: true },
  { id: "labassistant" },
  { id: "tutor" },
  { id: "findit" },
  { id: "kmteti" },
] as const;

// Scan the roles first, open one to read about it. A marigold dot means it is happening now.
export function Experience({ t }: { t: TFunction<"about", undefined> }) {
  return (
    <section>
      <h2 className="text-[clamp(2.125rem,4.8vw,4rem)] leading-[1.1] font-semibold tracking-[-0.022em] text-balance">{t("experience.title")}</h2>
      <ol className="mt-[clamp(28px,4vw,48px)]">
        {jobs.map((job, i) => (
          <li key={job.id} className="border-t-2 border-line">
            <details open={i === 0} className="group">
              <summary className="grid list-none grid-cols-[minmax(0,1fr)_28px] items-baseline gap-x-7 gap-y-0.5 py-6 md:grid-cols-[210px_minmax(0,1fr)_32px] [&::-webkit-details-marker]:hidden">
                <span className="text-[1.0625rem] max-md:col-start-1">
                  {"current" in job && <span className="mr-2 inline-block size-2.5 rounded-full bg-marigold" aria-hidden />}
                  {t(`experience.items.${job.id}.period`)}
                </span>
                <h3 className="col-start-1 text-[clamp(1.3125rem,2vw,1.6875rem)] leading-tight font-semibold tracking-[-0.015em] decoration-2 underline-offset-5 group-hover:[summary:hover_&]:text-leaf group-hover:[summary:hover_&]:underline md:col-start-2">
                  {t(`experience.items.${job.id}.position`)}
                </h3>
                <span className="col-start-1 md:col-start-2">{t(`experience.items.${job.id}.company`)}</span>
                <span aria-hidden className="col-start-2 row-start-1 text-right text-3xl leading-none md:col-start-3">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">&minus;</span>
                </span>
              </summary>
              <p className="max-w-[38em] pb-7 leading-relaxed text-pretty md:mr-15 md:ml-[238px]">
                {t(`experience.items.${job.id}.description`)}
              </p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
