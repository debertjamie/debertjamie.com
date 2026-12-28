"use client";
import { useT } from "next-i18next/client";
import { setLeavesMoving, useLeavesMoving } from "./leaves";

// The leaves never stop by themselves, so they need a pause control.
export function LeavesSwitch() {
  const { t } = useT("nav");
  const moving = useLeavesMoving();

  return (
    <button
      type="button"
      onClick={() => setLeavesMoving(!moving)}
      className="min-h-11 underline decoration-line decoration-2 underline-offset-6 hover:text-leaf hover:decoration-current active:opacity-70 motion-reduce:hidden"
    >
      {moving ? t("leaves.pause") : t("leaves.play")}
    </button>
  );
}
