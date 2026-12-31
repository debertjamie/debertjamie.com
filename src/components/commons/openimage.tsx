"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type ImageProps } from "next/image";
import { useT } from "next-i18next/client";
import { REDUCED_MOTION_QUERY } from "@/src/hooks/useReducedMotion";
import { primaryButton } from "./link-styles";

type OpenImageProps = Omit<ImageProps, "width" | "height"> & {
  /** The photo's real size, so the large view keeps its shape and is never stretched past it. */
  width: number;
  height: number;
  caption?: string;
  buttonClass?: string;
};

const RADIUS = 16;

/** A photo that moves to the centre of the screen when clicked, over the blurred page, and back again. */
export function OpenImage({ caption, buttonClass = "", alt, ...props }: OpenImageProps) {
  const { t } = useT();
  // Address of the small photo while the large one is open.
  const [small, setSmall] = useState<string | null>(null);
  const open = small !== null;
  // The large file waits for the photo to land: loading it on the way makes the movement stutter.
  const [landed, setLanded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const moving = useRef<HTMLDivElement>(null);
  const flight = useRef<Animation>(null);

  // Moves the large photo between its place in the page and the centre. It starts from
  // wherever it is now, so closing it halfway through opening simply turns it around.
  function fly(to: "page" | "centre") {
    const photo = moving.current!;
    const now = photo.getBoundingClientRect();
    const style = flight.current && getComputedStyle(photo);
    const start = style && { transform: style.transform, clipPath: style.clipPath };
    flight.current?.cancel();

    const place = photo.getBoundingClientRect();
    const frame = button.current!.getBoundingClientRect();
    // The photo inside the frame can be larger than it: zoomed by the pointer, or cropped (blog galleries).
    const thumb = button.current!.querySelector("img")!.getBoundingClientRect();
    const scale = Math.max(thumb.width / place.width, thumb.height / place.height);
    const cut = [
      frame.top - thumb.top,
      place.width * scale - (frame.right - thumb.left),
      place.height * scale - (frame.bottom - thumb.top),
      frame.left - thumb.left,
    ].map((side) => `${Math.max(0, side / scale)}px`);
    const radius = parseFloat(getComputedStyle(button.current!).borderTopLeftRadius) / scale;
    const inPage = {
      transform: `matrix(${scale}, 0, 0, ${scale}, ${thumb.x - place.x}, ${thumb.y - place.y})`,
      clipPath: `inset(${cut.join(" ")} round ${radius}px)`,
    };
    const inCentre = { transform: "matrix(1, 0, 0, 1, 0, 0)", clipPath: `inset(0px 0px 0px 0px round ${RADIUS}px)` };

    flight.current = photo.animate(
      [start && now.width ? start : to === "centre" ? inPage : inCentre, to === "centre" ? inCentre : inPage],
      {
        duration: window.matchMedia(REDUCED_MOTION_QUERY).matches ? 0 : 440,
        easing: "cubic-bezier(.4,0,.2,1)",
        fill: "both",
      },
    );
    return flight.current;
  }

  useLayoutEffect(() => {
    if (!open) return;
    dialog.current!.showModal();
    const start = fly("centre");
    start.onfinish = () => setLanded(true);
    // Setting off only once everything is drawn: the first drawing is slow and would swallow the start.
    start.pause();
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        start.play();
        if (dialog.current) dialog.current.dataset.on = "";
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  function close() {
    const box = dialog.current;
    if (!box || box.dataset.on === undefined) return;
    delete box.dataset.on;
    setLanded(false);
    fly("page").onfinish = () => {
      // Show the small photo first and give it two frames to be drawn, so there is never a moment without either.
      button.current!.style.opacity = "1";
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          box.close();
          flight.current = null;
          setSmall(null);
        }),
      );
    };
  }

  const ratio = props.width / props.height;

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => setSmall(event.currentTarget.querySelector("img")!.currentSrc)}
        style={{ opacity: open ? 0 : undefined }}
        className={`block cursor-zoom-in! overflow-hidden bg-paper ${buttonClass}`}
      >
        <Image {...props} alt={alt} />
      </button>

      {/* In <body>, so pointing at the large photo does not also zoom the small one. */}
      {open && createPortal(
        <dialog
          ref={dialog}
          aria-label={alt}
          className="viewer"
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
          onClick={(event) => {
            if (!moving.current!.contains(event.target as Node)) close();
          }}
        >
          <button type="button" className={`${primaryButton} absolute top-4 right-4`}>
            {t("viewer.close")}
          </button>
          <figure className="grid justify-items-center">
            <div
              ref={moving}
              className="origin-top-left bg-cover will-change-transform"
              style={{
                width: `min(92vw, ${props.width}px, calc((100dvh - 176px) * ${ratio}))`,
                aspectRatio: ratio,
                // The small photo is already loaded, so it does the moving.
                backgroundImage: `url("${small}")`,
              }}
            >
              {landed && (
                <Image
                  src={props.src}
                  alt={alt}
                  width={props.width}
                  height={props.height}
                  loading="eager"
                  sizes={`min(92vw, calc((100vh - 176px) * ${ratio}))`}
                  className="h-full w-full"
                />
              )}
            </div>
            {caption && <figcaption className="max-w-[40em] pt-4 text-center text-lg leading-snug text-balance">{caption}</figcaption>}
          </figure>
        </dialog>,
        document.body,
      )}
    </>
  );
}
