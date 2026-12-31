import { Signature } from "@/src/components/commons/signature";
import { alternates } from "@/src/lib/seo";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { singleNoteQuery } from "@/src/lib/sanity/query";
import { sanityFetch } from "@/src/lib/sanity/client";
import { formatDate, type NoteType } from "@/src/lib/blog";
import { series } from "@/src/components/blog/notes";
import { PortableTextRenderer } from "@/src/components/sanity/portableText";
import { ExtendedLink as Link } from "@/src/components/commons/extendlink";
import { textLink } from "@/src/components/commons/link-styles";
import { getT } from "@/src/lib/i18n-server";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/notes/[num]">): Promise<Metadata> {
  const { lang, num } = await params;
  const slug = Number(num);

  const note: NoteType = await sanityFetch({
    query: singleNoteQuery,
    qParams: { slug },
    tags: ["notes"],
  });

  if (!note) {
    notFound();
  }

  return {
    alternates: alternates(lang, `/blog/notes/${num}`),
    title: note.title,
    description: "A short note about " + note.title,
    keywords: [note.series],
    openGraph: {
      title: note.title,
      description: "A short note about " + note.title,
      url: `https://debertjamie.com/${lang}/blog/notes/${note.slug}`,
      authors: "Debert Jamie",
      tags: [note.series],
      publishedTime: note.date || note._createdAt,
      modifiedTime: note._updatedAt || "",
      locale: note.locale,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: note.title,
      description: "A short note about " + note.title,
      creator: "@debertjamie",
      site: "@debertjamie",
    },
  };
}

export default async function NotePage({
  params,
}: PageProps<"/[lang]/blog/notes/[num]">) {
  const { lang, num } = await params;
  const slug = Number(num);

  const note: NoteType = await sanityFetch({
    query: singleNoteQuery,
    qParams: { slug },
    tags: ["notes"],
  });

  if (!note) {
    notFound();
  }

  const { t } = await getT("blog", { lng: lang });
  const date = note.date || note._createdAt;

  // Notes are short, so the title shares the text's column.
  return (
    <main className="px-4 pb-[clamp(88px,17vh,176px)] sm:px-8">
      <article lang={note.locale} className="mx-auto w-full max-w-[42rem]">
        <header className="border-b-2 border-line pt-12 pb-7 md:pt-16">
          <h1 className="text-[clamp(2.375rem,5vw,3.75rem)] leading-[1.1] font-semibold tracking-[-0.022em] text-balance break-keep wrap-break-word [&:lang(zh)]:leading-[1.25]">
            {note.title}
          </h1>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-0.5 text-soft">
            <span>{series[note.series as keyof typeof series] || note.series}</span>
            <time dateTime={date} lang={lang}>
              {formatDate(date, lang)}
            </time>
          </p>
        </header>
        <div className="pt-9 *:first:mt-0 [&:lang(zh)_p]:leading-[1.85]">
          <PortableTextRenderer value={note.content} />
        </div>
        <Signature className="mt-12 ml-auto block w-50" />
      </article>
      <p className="mx-auto mt-12 w-full max-w-[42rem] border-t-2 border-line pt-5">
        <Link href="/blog?tab=notes" className={textLink}>
          {t("allNotes")}
        </Link>
      </p>
    </main>
  );
}
