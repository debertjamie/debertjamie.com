"use client";
import { useState } from "react";
import Image from "next/image";
import { ExtendedLink as Link } from "../commons/extendlink";
import { Monogram } from "../commons/monogram";
import type { FriendType } from "@/src/lib/blog";

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

// Hover fills the card with the accent, like the site's CTA buttons.
export function Card({ props }: { props: FriendType }) {
  const [hasError, setHasError] = useState(false);
  return (
    <Link
      href={props.url}
      className="group flex h-full flex-col gap-6 rounded-3xl border border-mist-300 bg-mist-100 p-6 transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink active:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
    >
      {hasError || !props.avatar ? (
        <Monogram name={props.name} className="size-20 shrink-0 rounded-2xl text-2xl" />
      ) : (
        <Image
          src={props.avatar}
          alt=""
          width={80}
          height={80}
          className="size-20 shrink-0 rounded-2xl object-cover"
          unoptimized
          onError={() => setHasError(true)}
        />
      )}
      <span className="flex flex-col gap-2">
        <span className="text-2xl font-semibold leading-tight tracking-tight wrap-anywhere">
          {props.name}
        </span>
        <span className="text-base text-mist-700 text-pretty wrap-anywhere transition-colors group-hover:text-accent-ink">
          {props.desc}
        </span>
      </span>
      <span className="mt-auto truncate border-t border-mist-300 pt-4 text-sm text-mist-600 transition-colors group-hover:border-accent-ink/25 group-hover:text-accent-ink">
        {host(props.url)}
      </span>
    </Link>
  );
}
