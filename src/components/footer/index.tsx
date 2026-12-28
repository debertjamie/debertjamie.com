"use client";
import { useT } from "next-i18next/client";
import { ExtendedLink as Link } from "../commons/extendlink";
import { LeavesSwitch } from "../light/leaves-switch";
import { LocaleSwitch } from "./localeswitch";
import { VisitorCount } from "./visitorcount";

const linkClass =
  "inline-flex min-h-11 items-center underline decoration-line decoration-2 underline-offset-6 hover:text-leaf hover:decoration-current active:opacity-70";

export function Footer({ copyrightYear }: { copyrightYear: number }) {
  const { t } = useT("nav");

  return (
    <footer className="mx-auto w-full max-w-306 px-4 sm:px-8">
      <div className="flex flex-col gap-y-3 border-t-2 border-line pt-6 pb-10 text-[1.0625rem]">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="text-xl font-semibold">{t("quote")}</p>
          <LocaleSwitch />
        </div>
        <div className="flex flex-wrap items-center gap-x-7">
          <p className="mr-auto">&#169; {copyrightYear} Debert Jamie Chanderson</p>
          <VisitorCount />
          <LeavesSwitch />
          {/* A plain link: the feed has no language prefix and isn't a page. */}
          <a href="/feed.xml" type="application/rss+xml" className={linkClass}>
            RSS
          </a>
          <Link href="/privacy" className={linkClass}>
            {t("privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
