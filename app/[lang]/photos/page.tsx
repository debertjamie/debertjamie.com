import { alternates } from "@/src/lib/seo";
import { getT } from "@/src/lib/i18n-server";
import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { db } from "@/src/lib/db";
import { gallery } from "@/src/lib/db/schema";
import { PageHeader } from "@/src/components/commons/page-header";
import { OpenImage } from "@/src/components/commons/openimage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: "en" | "zh-CN" }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { t } = await getT("gallery", { lng: lang });
  const ogImage = new URL(`/${lang}/og`, "https://debertjamie.com");
  ogImage.searchParams.set("title", t("metadata.title"));
  ogImage.searchParams.set("description", t("metadata.description"));

  return {
    alternates: alternates(lang, "/photos"),
    title: t("metadata.title"),
    description: t("metadata.description"),
    openGraph: {
      title: t("metadata.title"),
      description: t("metadata.description"),
      url: `https://debertjamie.com/${lang}/photos`,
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

export default async function Gallery({
  params,
}: PageProps<"/[lang]/photos">) {
  const { lang } = await params;
  const { t } = await getT("gallery", { lng: lang });
  const images = await db
    .select()
    .from(gallery)
    .orderBy(desc(gallery.createdAt));

  return (
    <main className="flex flex-col pb-[clamp(88px,17vh,176px)]">
      <PageHeader title={t("header.title")} description={t("header.description")} />
      {images.length === 0 ? (
        <p className="px-4 sm:px-8 text-xl">{t("empty")}</p>
      ) : (
        // Columns keep every photo in its own shape: no cropping.
        <ul className="columns-1 gap-4 px-4 sm:columns-2 sm:px-8 lg:columns-3 xl:columns-4">
          {images.map((img, i) => {
            const name = inLanguage(img.alt, lang);
            return (
              <li key={img.id} className="mb-4 break-inside-avoid">
                <figure className="group">
                  <OpenImage
                    src={img.url}
                    alt={name}
                    caption={name}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1280px) 280px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading={i < 4 ? "eager" : "lazy"}
                    buttonClass="w-full rounded-2xl"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  {/* Touch screens have no hover, so there the caption always shows. */}
                  <figcaption className="px-1 pt-2 text-base leading-snug transition-opacity duration-200 pointer-fine:opacity-0 pointer-fine:group-has-focus-visible:opacity-100 pointer-fine:group-hover:opacity-100">
                    {name}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

// Captions are saved as "English | 中文". One without a Chinese part shows as it is.
function inLanguage(text: string, lang: string) {
  const [english, chinese] = text.split("|").map((part) => part.trim());
  return lang === "zh-CN" ? chinese || english : english;
}
