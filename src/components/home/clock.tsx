"use client";
import { useT } from "next-i18next/client";
import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
});

const read = () => format.format(new Date());

function subscribe(update: () => void) {
  const id = setInterval(update, 1000);
  return () => clearInterval(id);
}

// The server's minute can differ from the browser's, so it sends dashes first.
export function useTimeInYogyakarta() {
  return useSyncExternalStore(subscribe, read, () => "--:--");
}

export function Clock() {
  const { t } = useT("home");
  const time = useTimeInYogyakarta();

  return <p className="text-[clamp(1.25rem,1.9vw,1.5rem)] tabular-nums">{t("now.time", { time })}</p>;
}
