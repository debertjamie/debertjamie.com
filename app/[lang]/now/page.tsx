import { alternates } from "@/src/lib/seo";
import { getT } from "@/src/lib/i18n-server";
import type { Metadata } from "next";
import { nowQuery } from "@/src/lib/sanity/query";
import { sanityFetch } from "@/src/lib/sanity/client";
import { PortableTextRenderer } from "@/src/components/sanity/portableText";
import { PageHeader } from "@/src/components/commons/page-header";
import { Time } from "@/src/components/now/time";
import { toPlainText, type NowType } from "@/src/lib/blog";

function formatDate(date: string, locale: string = "en-GB") {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    timeZone: "Asia/Jakarta",
  };
  return new Date(date).toLocaleDateString(locale, options);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "zh-CN" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { t } = await getT("now", { lng: lang });
  const ogImage = new URL(`/${lang}/og`, "https://debertjamie.com");
  ogImage.searchParams.set("title", t("metadata.title"));
  ogImage.searchParams.set("description", t("metadata.description"));

  return {
    alternates: alternates(lang, "/now"),
    title: t("metadata.title"),
    description: t("metadata.description"),
    openGraph: {
      title: t("metadata.title"),
      description: t("metadata.description"),
      url: `https://debertjamie.com/${lang}/now`,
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

export default async function Now({ params }: PageProps<"/[lang]/now">) {
  const { lang } = await params;
  const { t } = await getT("now", { lng: lang });
  const now: NowType = await sanityFetch({
    query: nowQuery,
    qParams: { lang },
    tags: ["now"],
  });

  // Blank lines from the editor are dropped, so the spacing stays even.
  const content = now.content.filter((block) => block._type !== "block" || toPlainText([block]).trim());
  const fact = "border-t-2 border-line pt-5 pb-6";

  return (
    <main className="flex flex-col pb-[clamp(88px,17vh,176px)]">
      <PageHeader title={t("hero.title")} description={t("hero.description")} />
      <div className="grid items-start gap-x-[clamp(32px,7vw,110px)] gap-y-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          {/* The first line is the headline, on Home too. */}
          <div
            lang={now.lang}
            className="max-w-[36em] [&_p]:mb-5 [&_p]:tracking-normal [&>p:first-child]:mb-7 [&>p:first-child]:text-[clamp(1.75rem,3.2vw,2.625rem)] [&>p:first-child]:leading-[1.2] [&>p:first-child]:font-semibold [&>p:first-child]:tracking-[-0.02em] [&>p:first-child]:text-balance"
          >
            <PortableTextRenderer value={content} />
          </div>
          <p className="mt-7 text-soft">{t("lastUpdated", { date: formatDate(now._updatedAt, lang) })}</p>
        </div>
        <ul>
          <li className={fact}>
            <p className="text-soft">{t("time.label")}</p>
            <Time />
            <p>{t("time.note")}</p>
          </li>
          {now.highlights?.map(({ _key, label, title, note }) => (
            <li key={_key} lang={now.lang} className={fact}>
              <p className="text-soft">{label}</p>
              <h2 className="mt-1 mb-2 text-[clamp(1.75rem,2.8vw,2.375rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance wrap-break-word">
                {title}
              </h2>
              {note && <p className="text-pretty whitespace-pre-line">{note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
