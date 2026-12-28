"use client";
import { useT } from "next-i18next/client";
import { Fragment, useId, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

// In the dictionary, {webdev|web} is the word "web" that unfolds stories.webdev.
const LINK = /\{(\w+)\|(.+?)\}([.,，。；、]?)/g;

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
                    className="story max-w-[36em] pt-3.5 pb-6 text-[clamp(1.1875rem,1.6vw,1.3125rem)] leading-[1.6] tracking-normal text-pretty not-[[hidden]]:block"
                  >
                    {t(`stories.${key}`)}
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
