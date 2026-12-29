import { type TFunction } from "i18next";
import Image from "next/image";
import { postsQuery } from "@/src/lib/sanity/query";
import { sanityFetch } from "@/src/lib/sanity/client";
import { formatDate, readTime, toPlainText, type PostType } from "@/src/lib/blog";
import { ExtendedLink as Link } from "../commons/extendlink";

// The newest post gets a big cover and title, the others are rows.
function Post({ post, locale, newest }: { post: PostType; locale: string; newest: boolean }) {
  return (
    <li
      className={`grid items-center gap-x-[clamp(24px,4vw,56px)] gap-y-4 ${
        newest
          ? "pb-[clamp(56px,7vw,88px)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
          : "border-t-2 border-line py-8 md:grid-cols-[220px_minmax(0,1fr)]"
      }`}
    >
      <Image
        src={post.mainImage.image}
        alt={post.mainImage.alt || ""}
        width={newest ? 1280 : 440}
        height={newest ? 960 : 330}
        sizes={newest ? "(max-width: 768px) 100vw, 680px" : "220px"}
        loading={newest ? "eager" : "lazy"}
        fetchPriority={newest ? "high" : undefined}
        placeholder="blur"
        blurDataURL={post.mainImage.lqip}
        className={`aspect-4/3 w-full object-cover ${newest ? "rounded-[24px_clamp(80px,12vw,170px)]" : "rounded-[6px_40px] max-md:max-w-55"}`}
      />
      <div>
        <h2
          lang={post.locale}
          className={`font-semibold tracking-[-0.018em] text-pretty wrap-break-word ${
            newest ? "text-[clamp(2rem,3.9vw,3.25rem)] leading-[1.2]" : "text-[clamp(1.5rem,2.4vw,1.9375rem)] leading-[1.28]"
          }`}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="inline-block py-1.75 underline decoration-line decoration-2 underline-offset-6 hover:text-leaf hover:decoration-current active:opacity-70"
          >
            {post.title}
          </Link>
        </h2>
        <p lang={post.locale} className={`mt-2 mb-2.5 max-w-[40em] text-pretty ${newest ? "text-xl" : "text-lg"}`}>
          {post.description}
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-0.5 text-soft">
          <span>{formatDate(post.date || post._createdAt, locale)}</span>
          <span>{readTime(toPlainText(post.body))}</span>
          {post.tags?.map((tag) => (
            <span key={tag.slug} lang={post.locale}>
              #{tag.tag}
            </span>
          ))}
        </p>
      </div>
    </li>
  );
}

export async function Posts({ t, locale }: { t: TFunction<"blog", undefined>; locale: string }) {
  const posts: PostType[] = await sanityFetch({
    query: postsQuery,
    tags: ["posts"],
  });

  if (posts.length === 0) {
    return <p className="text-xl">{t("notFound")}</p>;
  }

  return (
    <ol>
      {posts.map((post, i) => (
        <Post key={post._id} post={post} locale={locale} newest={i === 0} />
      ))}
    </ol>
  );
}
