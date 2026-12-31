import { alternates } from "@/src/lib/seo";
import { getT } from "@/src/lib/i18n-server";
import type { Metadata } from "next";
import { Email } from "@/src/components/contact/email";
import { EmailForm } from "@/src/components/contact/form";
import { Grid } from "@/src/components/contact/grid";
import { PageHeader } from "@/src/components/commons/page-header";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "zh-CN" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { t } = await getT("contact", { lng: lang });
  const ogImage = new URL(`/${lang}/og`, "https://debertjamie.com");
  ogImage.searchParams.set("title", t("metadata.title"));
  ogImage.searchParams.set("description", t("metadata.description"));

  return {
    alternates: alternates(lang, "/contact"),
    title: t("metadata.title"),
    description: t("metadata.description"),
    openGraph: {
      title: t("metadata.title"),
      description: t("metadata.description"),
      url: `https://debertjamie.com/${lang}/contact`,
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

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  const { t } = await getT("contact", { lng: lang });

  return (
    <main className="flex flex-col pb-[clamp(88px,17vh,176px)]">
      <PageHeader title={t("header.title")} description={t("header.description")} />
      <div className="px-4 sm:px-8">
        <Email />
        <div className="mt-[clamp(72px,10vw,128px)] grid gap-x-[clamp(40px,8vw,120px)] gap-y-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <EmailForm />
          <Grid title={t("elsewhere.title")} wechatHandle={t("elsewhere.wechat")} />
        </div>
      </div>
    </main>
  );
}
