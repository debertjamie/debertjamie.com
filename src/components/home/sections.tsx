import type { QueryParams } from "@sanity/client";
import type { TFunction } from "i18next";
import { formatDate, toPlainText, type FriendType, type NowType, type PostType } from "@/src/lib/blog";
import { sanityFetch } from "@/src/lib/sanity/client";
import { friendsQuery, nowQuery, postsQuery } from "@/src/lib/sanity/query";
import { ExtendedLink as Link } from "../commons/extendlink";
import { primaryButton, textLink } from "../commons/link-styles";
import { Print } from "../commons/print";
import { Clock } from "./clock";
import { FriendsAround } from "./friends";
import { Globe } from "./globe";

type T = TFunction<"home", undefined>;

const body = "text-[clamp(1.1875rem,1.8vw,1.4375rem)] leading-normal text-pretty";

// A section that can't load its content shows its title and link, not an error page.
async function load<Data>(query: string, tag: string, qParams?: QueryParams): Promise<Data | null> {
  try {
    return await sanityFetch<Data>({ query, qParams, tags: [tag] });
  } catch {
    return null;
  }
}

export function Hero({ t }: { t: T }) {
  return (
    // On phones it fills the first screen: what is left after the header (76px) and the page's top padding and gap.
    <section className="flex min-h-[calc(100svh-76px-clamp(28px,6vh,64px)-clamp(88px,17vh,176px))] flex-col items-start justify-center md:min-h-[min(66svh,620px)]">
      <h1 className="text-[clamp(3rem,11.4vw,10.25rem)] leading-[0.94] font-semibold tracking-[-0.05em] break-keep [:lang(zh)_&]:text-[clamp(1.75rem,9.4vw,8.4rem)] [:lang(zh)_&]:leading-[1.04]">
        {t("hero.name")}
      </h1>
      <p className="mt-6 max-w-[24em] text-[clamp(1.25rem,1.9vw,1.5rem)] leading-normal text-pretty">{t("hero.tagline")}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2.5">
        <Link href="/about" className={primaryButton}>
          {t("hero.about")}
        </Link>
        <Link href="/contact" className={textLink}>
          {t("hero.contact")}
        </Link>
      </div>
    </section>
  );
}

// The headline is the first line of the Now page, so updating that page updates this too.
export async function Now({ t, locale }: { t: T; locale: string }) {
  const now = await load<NowType>(nowQuery, "now", { lang: locale });
  const headline = now?.content.map((block) => toPlainText([block]).trim()).find(Boolean);

  return (
    <section className="grid items-center gap-x-[clamp(40px,8vw,120px)] gap-y-9 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
      <Globe />
      <div>
        <Clock />
        <h2
          lang={headline ? now?.lang : undefined}
          className="mt-4 mb-4 line-clamp-5 text-[clamp(1.875rem,3.9vw,3.25rem)] leading-[1.12] font-semibold tracking-[-0.022em] text-balance"
        >
          {headline ?? t("now.fallback")}
        </h2>
        <Link href="/now" className={textLink}>
          {t("now.link")}
        </Link>
      </div>
    </section>
  );
}

export async function LatestPost({ t, locale }: { t: T; locale: string }) {
  const post = (await load<PostType[]>(postsQuery, "posts"))?.[0];

  return (
    <section className="max-w-225">
      <p>{post ? t("post.label", { date: formatDate(post.date ?? post._createdAt, locale) }) : t("post.empty")}</p>
      {post && (
        <>
          <h2
            lang={post.locale}
            className="mt-3.5 mb-5 text-[clamp(2.25rem,6vw,5rem)] leading-[1.14] font-semibold tracking-[-0.022em] text-balance"
          >
            <Link href={`/blog/${post.slug}`} className="decoration-4 underline-offset-8 hover:text-leaf hover:underline active:opacity-70">
              {post.title}
            </Link>
          </h2>
          <p lang={post.locale} className={body}>
            {post.description}
          </p>
        </>
      )}
      <Link href="/blog" className={`${textLink} mt-4`}>
        {t("post.link")}
      </Link>
    </section>
  );
}

export function Project({ t }: { t: T }) {
  return (
    <section className="leaf-panel grid items-end gap-x-[clamp(32px,6vw,88px)] gap-y-4 px-[clamp(28px,6vw,84px)] py-[clamp(56px,7vw,100px)] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div>
        <p>{t("project.label")}</p>
        <h2 className="mt-3.5 text-[clamp(2.625rem,7.4vw,6.5rem)] leading-none font-semibold tracking-[-0.045em]">AtmoGuard</h2>
      </div>
      <div>
        <p className={body}>{t("project.description")}</p>
        <div className="mt-4 flex flex-wrap gap-x-7">
          <Link href="https://atmoguard.debertjamie.com" className={textLink}>
            {t("project.open")}
          </Link>
          <Link href="/projects" className={textLink}>
            {t("project.link")}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Photo({ t }: { t: T }) {
  return (
    <section className="grid items-center gap-x-[clamp(32px,6vw,88px)] gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,330px)]">
      <div>
        <h2 className="mb-4 text-[clamp(2.875rem,7vw,6rem)] leading-[1.05] font-semibold tracking-[-0.022em]">{t("photo.title")}</h2>
        <p className={body}>{t("photo.description")}</p>
        <Link href="/photos" className={`${textLink} mt-4`}>
          {t("photo.link")}
        </Link>
      </div>
      <Print
        src="/assets/home/baicheng.webp"
        alt={t("photo.alt")}
        caption={t("photo.caption")}
        className="mx-auto w-full max-w-62.5 rotate-3 md:max-w-none"
        photoClass="aspect-[1/1.04] object-[60%_62%]"
      />
    </section>
  );
}

export async function Friends({ t }: { t: T }) {
  const friends = (await load<FriendType[]>(friendsQuery, "friends")) ?? [];

  return (
    <section
      className={`relative grid justify-items-center gap-9 ${friends.length > 0 ? "lg:h-150 lg:place-content-center" : ""}`}
    >
      <div className="text-center">
        <h2 className="mx-auto max-w-[9.5em] text-[clamp(2.125rem,4.4vw,3.75rem)] leading-[1.1] font-semibold tracking-[-0.022em] text-balance [:lang(zh)_&]:text-wrap">
          {t("friends.title")}
        </h2>
        <Link href="/friends" className={`${textLink} mt-4`}>
          {t("friends.link")}
        </Link>
      </div>
      {friends.length > 0 && <FriendsAround friends={friends} />}
    </section>
  );
}
