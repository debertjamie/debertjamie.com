"use client";
import { useT } from "next-i18next/client";
import Image from "next/image";
import useSWR from "swr";
import { ExtendedLink as Link } from "../commons/extendlink";
import { textLink } from "../commons/link-styles";

type NowPlaying =
  | { isPlaying: false }
  | { isPlaying: true; album: string; albumImageUrl: string; artist: string; songUrl: string; title: string };

async function fetcher(url: string): Promise<NowPlaying> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Now playing: ${response.status}`);
  return response.json();
}

const title = "text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.022em] text-balance wrap-anywhere";

// Spotify's own logo files, unchanged: black on the light wall, white on the dark one.
function Logo() {
  return (
    <>
      <Image src="/assets/spotify/logo-black.svg" alt="Spotify" width={102} height={28} unoptimized className="dark:hidden" />
      <Image src="/assets/spotify/logo-white.svg" alt="Spotify" width={102} height={28} unoptimized className="hidden dark:block" />
    </>
  );
}

// Follows https://developer.spotify.com/documentation/design: the cover stays as it is
// (no crop, blur or overlay, corners of 4px or 8px), with the full logo and a link back.
export function Spotify() {
  const { t } = useT("about");
  const { data, error } = useSWR("/api/now-playing", fetcher, { refreshInterval: 10000 });

  if (data?.isPlaying) {
    return (
      <div className="grid grid-cols-[clamp(104px,12vw,168px)_minmax(0,1fr)] items-center gap-x-[clamp(20px,2.6vw,36px)]">
        <Image
          src={data.albumImageUrl}
          alt={t("stats.spotify.cover", { album: data.album })}
          width={168}
          height={168}
          unoptimized
          className="h-auto w-full rounded-[4px] md:rounded-[8px]"
        />
        <div>
          <p className="text-[1.0625rem]">{t("stats.spotify.title")}</p>
          <h3 className={title}>
            <Link href={data.songUrl} className="decoration-3 underline-offset-6 hover:text-leaf hover:underline active:opacity-70">
              {data.title}
            </Link>
          </h3>
          <p className="mt-1 text-[1.3125rem]">{data.artist}</p>
          <p className="mt-1 text-[1.0625rem]">{data.album}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
            <Logo />
            <Link href={data.songUrl} className={textLink}>
              {t("stats.spotify.link")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!data && !error) {
    return (
      <div aria-busy>
        <Logo />
        <div className="mt-4 h-11 w-3/5 animate-pulse rounded-lg bg-line motion-reduce:animate-none" aria-hidden />
      </div>
    );
  }

  const message = error ? "stats.spotify.error" : "stats.spotify.noTracks";
  return (
    <div>
      <Logo />
      <h3 className={`mt-4 ${title}`}>{t(`${message}.header`)}</h3>
      <p className="mt-2">{t(`${message}.description`)}</p>
    </div>
  );
}
