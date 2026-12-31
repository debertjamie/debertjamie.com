"use client";
import { useTimeInYogyakarta } from "../home/clock";

export function Time() {
  return (
    <p className="my-2 text-[clamp(3.75rem,7.4vw,6.25rem)] leading-none font-semibold tracking-[-0.04em] tabular-nums">
      {useTimeInYogyakarta()}
    </p>
  );
}
