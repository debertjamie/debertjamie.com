import { Signature } from "@/src/components/commons/signature";
import { alternates } from "@/src/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { singlePostQuery } from "@/src/lib/sanity/query";
import { sanityFetch } from "@/src/lib/sanity/client";
import {
  formatDate,
  readTime,
  toPlainText,
  type PostType,
} from "@/src/lib/blog";
import { PortableTextRenderer } from "@/src/components/sanity/portableText";
import { ExtendedLink as Link } from "@/src/components/commons/extendlink";
import { textLink } from "@/src/components/commons/link-styles";
import { getT } from "@/src/lib/i18n-server";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;

  const post: PostType = await sanityFetch({
    query: singlePostQuery,
    qParams: { slug },
    tags: ["post"],
  });

  if (!post) {
    notFound();
  }

  const ogImage = new URL(`/${lang}/og`, "https://debertjamie.com");
  ogImage.searchParams.set("title", post.title);
  ogImage.searchParams.set("description", post.description);

  return {
    alternates: alternates(lang, `/blog/${slug}`),
    title: post.title,
    description: post.description,
    keywords: post.tags.map((t) => t.tag),
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://debertjamie.com/${lang}/blog/${post.slug}`,
      authors: post.author.name,
      tags: post.tags.map((t) => t.tag),
      publishedTime: post.date || post._createdAt,
      modifiedTime: post._updatedAt || "",
      images: [
        {
          url: ogImage.toString(),
          width: 1200,
          height: 630,
          alt: post.title,
          type: "image/png",
        },
      ],
      locale: post.locale,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [
        {
          url: ogImage.toString(),
          width: 1200,
          height: 630,
          alt: post.title,
          type: "image/png",
        },
      ],
      creator: `@${post.author.twitterUrl.split(".com/")[1]}`,
      site: `@${post.author.twitterUrl.split(".com/")[1]}`,
    },
  };
}

export default async function PostPage({
  params,
}: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;

  const post: PostType = await sanityFetch({
    query: singlePostQuery,
    qParams: { slug },
    tags: ["post"],
  });

  if (!post) {
    notFound();
  }

  const { t } = await getT("blog", { lng: lang });
  const date = post.date || post._createdAt;

  return (
    <main className="flex flex-col px-4 pb-[clamp(88px,17vh,176px)] sm:px-8">
      <header className="grid items-center gap-x-[clamp(24px,4vw,56px)] gap-y-8 pt-12 pb-[clamp(48px,6vw,80px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:pt-16">
        <div lang={post.locale}>
          <h1 className="text-[clamp(2.125rem,4.1vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.022em] text-balance break-keep wrap-break-word [&:lang(zh)]:leading-[1.25]">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-5 text-[clamp(1.1875rem,1.6vw,1.375rem)] leading-normal text-pretty">{post.description}</p>
          )}
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-0.5 text-soft">
            <span>{post.author.name}</span>
            <time dateTime={date} lang={lang}>
              {formatDate(date, lang)}
            </time>
            <span>{readTime(toPlainText(post.body))}</span>
            {post.tags?.map((tag) => (
              <span key={tag.slug}>#{tag.tag}</span>
            ))}
          </p>
        </div>
        <Image
          src={post.mainImage.image}
          alt={post.mainImage.alt || ""}
          width={1280}
          height={960}
          sizes="(max-width: 768px) 100vw, 540px"
          loading="eager"
          fetchPriority="high"
          placeholder={post.mainImage.lqip ? "blur" : "empty"}
          blurDataURL={post.mainImage.lqip}
          className="aspect-4/3 w-full rounded-[24px_clamp(80px,12vw,170px)] object-cover"
        />
      </header>
      <article lang={post.locale} className="mx-auto w-full max-w-[42rem] *:first:mt-0 [&:lang(zh)_p]:leading-[1.85]">
        <PortableTextRenderer value={post.body} />
      </article>
      <div className="mx-auto w-full max-w-[42rem]">
        <Signature className="mt-12 ml-auto block w-50" />
      </div>
      <p className="mx-auto mt-12 w-full max-w-[42rem] border-t-2 border-line pt-5">
        <Link href="/blog" className={textLink}>
          {t("allPosts")}
        </Link>
      </p>
    </main>
  );
}
