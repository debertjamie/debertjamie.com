import { type TFunction } from "i18next";
import { Suspense } from "react";
import { AQI } from "./aqi";
import { GitHub } from "./github";
import { Spotify } from "./spotify";
import { Wakatime } from "./wakatime";

type Props = { t: TFunction<"about", undefined>; lang: string };

const waiting = (height: string) => <div className={`animate-pulse rounded-2xl bg-line ${height}`} aria-hidden />;

// Live data only: what is playing, the air outside, and where coding time goes.
export function Stats({ t, lang }: Props) {
  return (
    <section>
      <h2 className="text-[clamp(2.125rem,4.8vw,4rem)] leading-[1.1] font-semibold tracking-[-0.022em]">{t("stats.title")}</h2>
      <div className="mt-[clamp(28px,4vw,48px)] grid gap-x-[clamp(40px,7vw,110px)] gap-y-[clamp(48px,6vw,80px)] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Spotify />
        <Suspense fallback={waiting("h-60")}>
          <AQI t={t} lang={lang} />
        </Suspense>
        <div className="md:col-span-2">
          <Suspense fallback={waiting("h-80")}>
            <Wakatime t={t} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export function Contributions({ t, lang }: Props) {
  return (
    <section className="leaf-panel px-[clamp(24px,5vw,72px)] py-[clamp(44px,5vw,76px)] [--cut:28px_clamp(76px,11vw,160px)]">
      <Suspense fallback={waiting("h-72")}>
        <GitHub t={t} lang={lang} />
      </Suspense>
    </section>
  );
}
