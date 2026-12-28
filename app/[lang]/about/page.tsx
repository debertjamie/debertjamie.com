import { alternates } from "@/src/lib/seo";
import { getT } from "@/src/lib/i18n-server";
import type { Metadata } from "next";
import { Intro } from "@/src/components/about/intro";
import { Education } from "@/src/components/about/education";
import { Experience } from "@/src/components/about/experience";
import { Contributions, Stats } from "@/src/components/about/stats";
import { Stories } from "@/src/components/about/stories";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "zh-CN" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { t } = await getT("about", { lng: lang });
  const ogImage = new URL(`/${lang}/og`, "https://debertjamie.com");
  ogImage.searchParams.set("title", t("metadata.title"));
  ogImage.searchParams.set("description", t("metadata.description"));

  return {
    alternates: alternates(lang, "/about"),
    title: t("metadata.title"),
    description: t("metadata.description"),
    openGraph: {
      title: t("metadata.title"),
      description: t("metadata.description"),
      url: `https://debertjamie.com/${lang}/about`,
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

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  const { t } = await getT("about", { lng: lang });
  return (
    <main className="flex flex-col gap-[clamp(88px,17vh,176px)] px-4 pt-[clamp(28px,6vh,64px)] pb-[clamp(88px,17vh,176px)] sm:px-8">
      <Intro t={t} />
      <Stories />
      <Education t={t} />
      <Experience t={t} />
      <Stats t={t} lang={lang} />
      <Contributions t={t} lang={lang} />
      <blockquote className="max-w-[24em] text-[clamp(1.6875rem,3.7vw,3.125rem)] leading-[1.24] font-semibold tracking-[-0.022em] text-pretty">
        {t("stats.quote")}
      </blockquote>
    </main>
  );
}
