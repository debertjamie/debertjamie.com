"use client";
import { useEffect, useState } from "react";
import { useT } from "next-i18next/client";
import { GrowingOak } from "@/src/components/commons/growing-oak";

export default function Loading() {
  const { t } = useT("layout");
  const messages = t("loading", {
    returnObjects: true,
  }) as unknown as string[];
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    // Fades in after a moment, so pages that open quickly don't flash it.
    <main className="loading flex min-h-[70vh] flex-col items-center justify-center gap-8 px-4 py-24 text-center sm:px-8" aria-busy="true">
      <p role="status" className="sr-only">
        {t("loadingLabel")}
      </p>
      <GrowingOak />
      <p className="text-[clamp(1.5rem,2.6vw,2.125rem)] leading-snug font-semibold tracking-[-0.018em] text-balance" aria-hidden>
        {messages[messageIndex]}
      </p>
    </main>
  );
}
