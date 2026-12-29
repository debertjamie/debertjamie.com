import type { TFunction } from "i18next";
import { friendsQuery } from "@/src/lib/sanity/query";
import { sanityFetch } from "@/src/lib/sanity/client";
import type { FriendType } from "@/src/lib/blog";
import { ExtendedLink as Link } from "../commons/extendlink";
import { textLink } from "../commons/link-styles";
import { FriendsWindow } from "./window";

export async function Links({ t }: { t: TFunction<"friends", undefined> }) {
  const links: FriendType[] = await sanityFetch({
    query: friendsQuery,
    tags: ["friends"],
  });

  if (links.length === 0) {
    return <p className="text-xl">{t("empty")}</p>;
  }

  return (
    <>
      <FriendsWindow friends={links} hint={t("hint")} />
      {/* Everyone at a glance. The faces are in the window, so this stays small. */}
      <ul className="grid gap-x-[clamp(24px,4vw,56px)] gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link._id} className="wrap-anywhere">
            <Link href={link.url} className={textLink}>
              {link.name}
            </Link>
            <p className="-mt-1 text-base text-pretty text-soft">{link.desc}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
