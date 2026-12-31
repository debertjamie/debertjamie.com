"use client";
import { useT } from "next-i18next/client";
import { createTreeTheme, DesignQR } from "designqr";
import { useState, useSyncExternalStore } from "react";
import { wechatUrl } from "@/src/lib/env";
import { primaryButton } from "@/src/components/commons/link-styles";
import usePrefersReducedMotion from "@/src/hooks/useReducedMotion";

function getLowPerformanceDevice() {
  const browserNavigator = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  const { connection, deviceMemory, hardwareConcurrency } = browserNavigator;

  return (
    connection?.saveData === true ||
    (deviceMemory !== undefined && deviceMemory <= 4) ||
    (hardwareConcurrency !== undefined && hardwareConcurrency <= 4)
  );
}

const subscribeToPerformanceChanges = () => () => {};

const seasons = ["spring", "summer", "autumn", "winter"] as const;
type Season = (typeof seasons)[number];

// The library's summer code has corners too pale to scan, so they get a deeper green.
const summer = createTreeTheme("summer", {
  qrFinderColor: "#4f8a2f",
  qrFinderHighlightColor: "#6d9a34",
  qrFinderShadowColor: "#2f6b2a",
  qrFinderPaletteColors: ["#2f6b2a", "#4f8a2f", "#5d8f30", "#6d9a34"],
});

// The tree opens in the season you visit in, and you can walk it through
// the other three before it turns into the QR code.
function currentSeason(): Season {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "autumn";
  return "winter";
}

export default function WeChat() {
  const { t } = useT("wechat");
  const prefersReducedMotion = usePrefersReducedMotion();
  const isLowPerformanceDevice = useSyncExternalStore(
    subscribeToPerformanceChanges,
    getLowPerformanceDevice,
    () => false,
  );
  const [current, setCurrent] = useState<"tree" | "qr">("tree");
  const [season, setSeason] = useState<Season>(currentSeason);
  const showOnlyQr = prefersReducedMotion || isLowPerformanceDevice;
  const view = showOnlyQr ? "qr" : current === "tree" ? "design" : "qr";

  // On phones the tree comes before its controls, so changing the season is visible right away.
  return (
    <main className="grid content-start gap-x-[clamp(24px,4vw,56px)] gap-y-8 px-4 pt-12 pb-[clamp(88px,17vh,176px)] sm:px-8 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:pt-10">
      <header className="lg:self-end">
        <h1 className="text-[clamp(2.875rem,7.2vw,6.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] break-keep">
          {t("header.title")}
        </h1>
        <div className="mt-5 max-w-[34em] text-[clamp(1.25rem,1.9vw,1.5rem)] leading-normal text-pretty">
          {showOnlyQr ? (
            <p>{t("header.description")}</p>
          ) : (
            <>
              {/* All four lines share one spot, so the tree stays put when a longer one shows. */}
              <div className="grid font-semibold">
                {seasons.map((s) => (
                  <p key={s} className={`col-start-1 row-start-1 ${s === season ? "" : "invisible"}`}>
                    {t(`lines.${s}`)}
                  </p>
                ))}
              </div>
              <p>{t("header.tree")}</p>
            </>
          )}
        </div>
      </header>

      {/* No backdrop: the tree stands in the page's own window light. The QR code keeps its light card, for scanning. */}
      <div className="mx-auto aspect-square w-[min(100%,78vh,44rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <DesignQR
          key={season}
          style={{
            WebkitTapHighlightColor: "transparent",
            display: "block",
            borderWidth: "0",
            boxShadow: "none",
          }}
          details={{ border: { padding: 10 } }}
          transparentBackground
          className="h-full w-full"
          value={wechatUrl!}
          theme={season === "summer" ? summer : season}
          view={view}
          ariaLabel={t("instructions.qr")}
          onViewChange={(nextView) => setCurrent(nextView === "qr" ? "qr" : "tree")}
        />
      </div>

      <div>
        {!showOnlyQr && (
          <>
            <fieldset>
              <legend>{t("seasons.label")}</legend>
              {/* The marigold dot marks the chosen one, as in the menu. */}
              <div className="mt-1 flex flex-wrap gap-x-4.5 sm:gap-x-7">
                {seasons.map((s) => (
                  <label
                    key={s}
                    className="relative min-h-12 cursor-pointer rounded pt-1 pb-3.5 text-[clamp(1.25rem,1.9vw,1.5rem)] leading-[1.3] font-semibold decoration-2 underline-offset-6 after:absolute after:bottom-0 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:rounded-full hover:text-leaf hover:underline active:opacity-70 has-checked:after:bg-marigold has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-leaf"
                  >
                    <input
                      type="radio"
                      name="season"
                      value={s}
                      checked={season === s}
                      onChange={() => {
                        setSeason(s);
                        setCurrent("tree");
                      }}
                      className="sr-only"
                    />
                    {t(`seasons.${s}`)}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => setCurrent((c) => (c === "tree" ? "qr" : "tree"))}
                className={primaryButton}
              >
                {current === "tree" ? t("actions.showQr") : t("actions.showTree")}
              </button>
              <p aria-live="polite">{t(`instructions.${current}`)}</p>
            </div>
          </>
        )}
        {/* Touch screens only: a phone can't scan its own screen. */}
        {view === "qr" && <p className="mt-4 hidden max-w-[34em] text-pretty pointer-coarse:block">{t("instructions.phone")}</p>}
      </div>
    </main>
  );
}
