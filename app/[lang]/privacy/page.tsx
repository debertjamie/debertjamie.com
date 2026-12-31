import { alternates } from "@/src/lib/seo";
import { getT } from "@/src/lib/i18n-server";
import type { Metadata } from "next";
import { Fragment } from "react";
import { textLink } from "@/src/components/commons/link-styles";
import { PageHeader } from "@/src/components/commons/page-header";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "zh-CN" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { t } = await getT("privacy", { lng: lang });
  const ogImage = new URL(`/${lang}/og`, "https://debertjamie.com");
  ogImage.searchParams.set("title", t("metadata.title"));
  ogImage.searchParams.set("description", t("metadata.description"));

  return {
    alternates: alternates(lang, "/privacy"),
    title: t("metadata.title"),
    description: t("metadata.description"),
    openGraph: {
      title: t("metadata.title"),
      description: t("metadata.description"),
      url: `https://debertjamie.com/${lang}/privacy`,
      locale: lang,
      images: [
        {
          url: ogImage.toString(),
          width: 1200,
          height: 630,
          alt: t("metadata.title"),
          type: "image/png",
        },
      ],
    },
    twitter: {
      title: t("metadata.title"),
      description: t("metadata.description"),
      images: [
        {
          url: ogImage.toString(),
          width: 1200,
          height: 630,
          alt: t("metadata.title"),
          type: "image/png",
        },
      ],
    },
  };
}

const SECTION_KEYS = [
  "owner",
  "counter",
  "session",
  "ip",
  "analytics",
  "cookies",
  "form",
  "thirdparties",
  "noads",
  "yourrights",
  "questions",
] as const;

const EMAIL = "hi@debertjamie.com";

// The policy text with every email address as a link.
function Body({ text }: { text: string }) {
  return (
    <p className="leading-relaxed text-pretty [:lang(zh)_&]:leading-[1.85]">
      {text.split(EMAIL).map((part, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <a
              href={`mailto:${EMAIL}`}
              className="font-semibold underline decoration-2 underline-offset-4 hover:text-leaf hover:decoration-4 active:opacity-70"
            >
              {EMAIL}
            </a>
          )}
          {part}
        </Fragment>
      ))}
    </p>
  );
}

export default async function Privacy({
  params,
}: {
  params: Promise<{ lang: "en" | "zh-CN" }>;
}) {
  const { lang } = await params;
  const { t } = await getT("privacy", { lng: lang });

  return (
    <main className="flex flex-col pb-[clamp(88px,17vh,176px)]">
      <PageHeader title={t("header.title")} description={t("header.description")}>
        <p className="text-soft">{t("header.updated")}</p>
      </PageHeader>
      <div className="grid gap-x-[clamp(32px,7vw,110px)] gap-y-14 px-4 sm:px-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,42rem)]">
        {/* Stays in view on wide screens, so people can jump to the part they care about. */}
        <nav aria-labelledby="privacy-contents" className="lg:sticky lg:top-8 lg:self-start">
          <h2 id="privacy-contents" className="mb-2 text-xl font-semibold">
            {t("contents")}
          </h2>
          <ol className="list-decimal pl-6 marker:text-soft marker:tabular-nums sm:max-lg:columns-2">
            {SECTION_KEYS.map((key) => (
              <li key={key} className="break-inside-avoid pl-1.5">
                <a href={`#${key}`} className={textLink}>
                  {t(`sections.${key}.title`)}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex flex-col gap-12">
          {SECTION_KEYS.map((key, i) => (
            <section key={key} id={key} className="scroll-mt-8">
              <h2 className="mb-3 text-[clamp(1.625rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.018em] text-balance">
                {i + 1}. {t(`sections.${key}.title`)}
              </h2>
              <Body text={t(`sections.${key}.body`)} />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
