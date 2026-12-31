"use client";
import { useT } from "next-i18next/client";
import { useEffect, useReducer, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { ExtendedLink as Link } from "../commons/extendlink";
import usePrefersReducedMotion from "@/src/hooks/useReducedMotion";

const prefix = [
  "hi",
  "nihao",
  "you-can-email-me-at-almost-anything",
  "like-this",
  "or.this",
  "but not this :(",
  "you.can.also.use.specific.topics.like",
  "another.banger",
  "debertjamie.com",
  "yyds",
  "pyq",
  "nb.tql",
  "3Q",
  "thanks",
];

const LONGEST = prefix.toSorted((a, b) => b.length - a.length).slice(0, 2);

function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef<() => void>(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!delay) return;
    const id = setInterval(() => savedCallback.current?.(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

interface AnimationState {
  id: number;
  message: string;
  char: number;
  isActive: boolean;
}

type AnimationAction =
  | { type: "TICK"; hold: number }
  | { type: "PAUSE" }
  | { type: "RESUME"; maxId: number };

function startOf(id: number): AnimationState {
  return {
    id,
    message: prefix[id].slice(0, 1),
    char: 2,
    isActive: true,
  };
}

function animationReducer(
  state: AnimationState,
  action: AnimationAction,
): AnimationState {
  switch (action.type) {
    case "TICK": {
      if (state.id >= prefix.length) {
        return state;
      }
      const finished = state.char - action.hold >= prefix[state.id].length;
      if (!finished) {
        return {
          ...state,
          message: prefix[state.id].slice(0, state.char),
          char: state.char + 1,
          isActive: true,
        };
      }
      const nextId = state.id + 1;
      if (nextId === prefix.length) {
        return startOf(0);
      }
      return startOf(nextId);
    }
    case "PAUSE":
      return { ...state, isActive: false };
    case "RESUME":
      return {
        ...state,
        isActive: state.id < action.maxId,
      };
    default:
      return state;
  }
}

export function Email() {
  const { t } = useT("contact");
  const reduced = usePrefersReducedMotion();

  const [state, dispatch] = useReducer(animationReducer, {
    id: 0,
    message: prefix[0],
    char: prefix[0].length,
    isActive: true,
  });

  useEffect(() => {
    if (reduced) dispatch({ type: "PAUSE" });
  }, [reduced]);

  // The prefix keeps cycling, so it needs an explicit pause control.
  const [stopped, setStopped] = useState(false);

  useInterval(
    () => {
      dispatch({ type: "TICK", hold: 50 });
    },
    state.isActive && !reduced && !stopped ? 50 : null,
  );

  const displayMessage = reduced ? prefix[0] : state.message;

  function handlePause() {
    dispatch({ type: "PAUSE" });
  }
  function handleResume() {
    if (!reduced) dispatch({ type: "RESUME", maxId: prefix.length });
  }

  // The address is the focal point of the page: anything before the @ works,
  // and the cycling prefix shows that instead of saying it.
  return (
    <section onMouseEnter={handlePause} onMouseLeave={handleResume}>
      {/* The longest prefixes are laid out unseen in the same place, so the page below never moves. */}
      <div className="grid items-end text-[max(29px,9vw)] leading-[1.2] font-semibold tracking-[-0.045em] wrap-anywhere sm:text-[clamp(2.75rem,6.4vw,5.5rem)]">
        {LONGEST.map((text) => (
          <span key={text} aria-hidden className="invisible col-start-1 row-start-1">
            {text}
            <span className="whitespace-nowrap">@debertjamie.com</span>
          </span>
        ))}
        <Link
          href="mailto:hi@debertjamie.com"
          className="col-start-1 row-start-1 w-fit max-w-full underline decoration-marigold decoration-[0.06em] underline-offset-[0.16em] [text-decoration-skip-ink:none] hover:text-leaf active:opacity-70"
          onFocus={handlePause}
          onBlur={handleResume}
        >
          <span className="sr-only">Email hi@debertjamie.com</span>
          <span aria-hidden>
            <span className="text-leaf">{displayMessage}</span>
            <span className="whitespace-nowrap">@debertjamie.com</span>
          </span>
        </Link>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-1">
        <p className="text-xl">{t("email")}</p>
        {!reduced && (
          <button
            type="button"
            onClick={() => setStopped((s) => !s)}
            className="inline-flex min-h-11 items-center gap-2 underline decoration-line decoration-2 underline-offset-6 hover:text-leaf hover:decoration-current active:opacity-70"
          >
            {stopped ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            {stopped ? t("animation.play") : t("animation.pause")}
          </button>
        )}
      </div>
    </section>
  );
}
