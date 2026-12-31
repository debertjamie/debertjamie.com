"use client";
import { useT } from "next-i18next/client";
import Image from "next/image";
import { Fragment, useId, useState, type CSSProperties, type MouseEvent } from "react";
import { flushSync } from "react-dom";

// In the dictionary, {webdev|web} is the word "web" that unfolds stories.webdev.
const LINK = /\{(\w+)\|(.+?)\}([.,，。；、]?)/g;

// One sticker for each story: file, its size, the width to show (px) and its tilt (degrees).
// The widths differ so that wide and tall ones look equally big.
const STICKERS: Record<string, [string, number, number, number, number]> = {
  discord: ["robot", 400, 502, 128, 5],
  psychology: ["book", 400, 302, 176, -4],
  webdev: ["keyboard", 400, 270, 188, 4],
  camera: ["camera", 400, 329, 168, -5],
  ml: ["weather", 400, 376, 152, 4],
  music: ["music", 400, 221, 196, -3],
  teaching: ["board", 400, 399, 148, 4],
};

function Sticker({ story }: { story: string }) {
  const [file, width, height, shown, tilt] = STICKERS[story];
  return (
    <Image
      src={`/assets/stickers/${file}.webp`}
      alt=""
      width={width}
      height={height}
      loading="eager"
      unoptimized
      style={{ "--w": `${shown}px`, rotate: `${tilt}deg` } as CSSProperties}
      className="float-right mt-1 mb-2 ml-4 h-auto w-[calc(var(--w)*0.62)] select-none md:order-last md:m-0 md:w-(--w) md:shrink-0"
    />
  );
}

// One paragraph. Each underlined word unfolds its story in place, one at a time.
export function Stories() {
  const { t } = useT("about");
  const id = useId();
  const [open, setOpen] = useState<string | null>(null);
  // Splitting on the pattern gives: text, key, words, punctuation, text, ...
  const parts = t("stories.sentence").split(LINK);

  function toggle(event: MouseEvent, key: string) {
    // Closing a story further up would move this word away, so scroll by the same amount.
    const word = event.currentTarget;
    const top = word.getBoundingClientRect().top;
    flushSync(() => setOpen(open === key ? null : key));
    window.scrollBy({ top: word.getBoundingClientRect().top - top, behavior: "instant" });
  }

  return (
    <section>
      <h2 className="text-[clamp(2.125rem,4.8vw,4rem)] leading-[1.1] font-semibold tracking-[-0.022em]">{t("stories.title")}</h2>
      <p className="mt-3.5">{t("stories.hint")}</p>
      <div className="mt-[clamp(20px,2.6vw,32px)] max-w-[23em] text-[clamp(1.625rem,3.3vw,2.75rem)] leading-normal tracking-[-0.02em]">
        {parts.map((text, i) => {
          if (i % 4 !== 0) return null;
          const [key, words, end] = parts.slice(i + 1, i + 4);
          return (
            <Fragment key={i}>
              {text}
              {key && (
                <>
                  <span className="whitespace-nowrap">
                    <button
                      type="button"
                      aria-expanded={open === key}
                      aria-controls={`${id}${key}`}
                      onClick={(event) => toggle(event, key)}
                      className="-mx-[0.12em] min-h-11 rounded-lg px-[0.12em] leading-[1.3] font-semibold text-leaf underline decoration-2 underline-offset-[0.2em] hover:decoration-4 active:opacity-70 aria-expanded:text-inherit aria-expanded:decoration-marigold aria-expanded:decoration-6 aria-expanded:[text-decoration-skip-ink:none]"
                    >
                      {words}
                    </button>
                    {end}
                  </span>
                  <span
                    id={`${id}${key}`}
                    hidden={open !== key}
                    className="story pt-3.5 pb-6 text-[clamp(1.1875rem,1.6vw,1.3125rem)] leading-[1.6] tracking-normal text-pretty not-[[hidden]]:flow-root md:not-[[hidden]]:flex md:items-center md:gap-10"
                  >
                    {open === key && <Sticker story={key} />}
                    <span className="max-w-[36em]">{t(`stories.${key}`)}</span>
                  </span>
                </>
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
