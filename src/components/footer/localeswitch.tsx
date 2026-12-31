"use client";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useT } from "next-i18next/client";
import { ChevronDown } from "lucide-react";

// To add a language, add it here and everywhere else "zh-CN" appears in the code,
// then add its dictionary.
const LOCALES = [
  { code: "en", label: "English" },
  { code: "zh-CN", label: "简体中文" },
];

export function LocaleSwitch() {
  const { t } = useT("nav");
  const router = useRouter();
  const pathname = usePathname();
  const { lang } = useParams<{ lang: string }>();

  function switchTo(code: string) {
    const rest = pathname.split("/").slice(2).join("/");
    // Keep the query, so /blog?tab=notes stays on Notes.
    router.push((rest ? `/${code}/${rest}` : `/${code}`) + window.location.search);
  }

  return (
    <div className="relative">
      <select
        aria-label={t("language")}
        value={lang}
        onChange={(event) => switchTo(event.target.value)}
        className="min-h-11 cursor-pointer appearance-none rounded-lg border-2 border-soft bg-paper py-1.5 pr-10 pl-3.5 font-semibold hover:border-leaf"
      >
        {LOCALES.map(({ code, label }) => (
          <option key={code} value={code} lang={code}>
            {label}
          </option>
        ))}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" aria-hidden />
    </div>
  );
}
