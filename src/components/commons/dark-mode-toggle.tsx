"use client";
import { useTheme } from "next-themes";
import { useT } from "next-i18next/client";
import { Sun, Moon } from "lucide-react";

export function DarkModeToggle() {
  const { t } = useT("nav");
  const { resolvedTheme, setTheme } = useTheme();

  // CSS picks the icon, so it is right before the theme is known to React.
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="-mr-3 flex size-11 items-center justify-center rounded hover:text-leaf active:opacity-70"
      aria-label={t("theme")}
    >
      <Sun size={22} className="hidden dark:block" aria-hidden />
      <Moon size={22} className="dark:hidden" aria-hidden />
    </button>
  );
}
