import type { Metadata } from "next";
import { getT } from "@/src/lib/i18n-server";
import { alternates } from "@/src/lib/seo";
import { Signature } from "@/src/components/commons/signature";
import { Friends, Hero, LatestPost, Now, Photo, Project } from "@/src/components/home/sections";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(lang) };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const { t } = await getT("home", { lng: lang });

  return (
    <main className="flex flex-col gap-[clamp(88px,17vh,176px)] px-4 pt-[clamp(28px,6vh,64px)] pb-[clamp(88px,17vh,176px)] sm:px-8">
      <Hero t={t} />
      <Now t={t} locale={lang} />
      <LatestPost t={t} locale={lang} />
      <Project t={t} />
      <Photo t={t} />
      <Friends t={t} />
      <Signature className="mx-auto w-full max-w-72" />
    </main>
  );
}
