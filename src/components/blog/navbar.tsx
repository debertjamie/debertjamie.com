"use client";
import { useT } from "next-i18next/client";
import { ExtendedLink as Link } from "../commons/extendlink";

const tabs = ["posts", "notes"] as const;

// The marigold dot marks the open tab, as in the menu.
export function Navbar({ activeTab }: { activeTab: (typeof tabs)[number] }) {
  const { t } = useT("blog");

  return (
    <nav aria-label={t("hero.title")} className="flex gap-7">
      {tabs.map((tab) => (
        <Link
          key={tab}
          href={`/blog?tab=${tab}`}
          scroll={false}
          aria-current={activeTab === tab ? "page" : undefined}
          className="relative min-h-12 pt-1 pb-3.5 text-[clamp(1.25rem,1.9vw,1.5rem)] leading-[1.3] font-semibold decoration-2 underline-offset-6 after:absolute after:bottom-0 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:rounded-full hover:text-leaf hover:underline active:opacity-70 [&[aria-current]]:after:bg-marigold"
        >
          {t(`navbar.${tab}`)}
        </Link>
      ))}
    </nav>
  );
}
