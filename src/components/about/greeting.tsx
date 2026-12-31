import { Fragment } from "react";

// Hokkien in Tâi-lô over Hanzi, word by word: [syllable, character] pairs, then the punctuation.
const words: { pairs: [string, string][]; end?: [string, string] }[] = [
  { pairs: [["Ta̍k", "逐"], ["ke", "家"], ["hó", "好"]], end: [",", "，"] },
  { pairs: [["tsin", "真"]] },
  { pairs: [["huann", "歡"], ["hí", "喜"]] },
  { pairs: [["kah", "佮"]] },
  { pairs: [["lí", "你"]] },
  { pairs: [["si̍k", "熟"], ["sāi", "似"]], end: ["!", "！"] },
];

const romanised = words.map(({ pairs, end }) => pairs.map(([syllable]) => syllable).join("-") + (end?.[0] ?? "")).join(" ");
const hanzi = words.map(({ pairs, end }) => pairs.map(([, character]) => character).join("") + (end?.[1] ?? "")).join("");

export function Greeting() {
  return (
    <div className="mb-5 text-[clamp(1.125rem,1.6vw,1.375rem)] leading-snug">
      {/* Screen readers get the two whole sentences instead of the pairs. */}
      <p lang="nan-Latn" className="sr-only">{romanised}</p>
      <p lang="nan-Hant" className="sr-only">{hanzi}</p>
      <div aria-hidden className="flex flex-wrap gap-x-[0.4em] gap-y-1.5">
        {words.map(({ pairs, end }) => (
          <span key={pairs[0][0]} className="grid grid-flow-col grid-rows-2 justify-items-center">
            {pairs.map(([syllable, character], i) => (
              <Fragment key={syllable}>
                {i > 0 && <span className="row-span-2">-</span>}
                <span lang="nan-Latn">{syllable}</span>
                <span lang="nan-Hant">{character}</span>
              </Fragment>
            ))}
            {end && (
              <>
                <span className="justify-self-start">{end[0]}</span>
                <span lang="nan-Hant">{end[1]}</span>
              </>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
