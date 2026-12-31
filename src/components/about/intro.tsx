import type { TFunction } from "i18next";
import { Draggable } from "../commons/draggable";
import { ExtendedLink as Link } from "../commons/extendlink";
import { primaryButton, textLink } from "../commons/link-styles";
import { Print } from "../commons/print";
import { Greeting } from "./greeting";

const photos = [
  { id: "sunrise", src: "/images/debert_4-640.webp", tilt: 5, place: "top-0 right-0", crop: "object-[50%_60%]" },
  { id: "bike", src: "/images/debert_6-640.webp", tilt: -4, place: "bottom-0 left-0", crop: "object-top" },
] as const;

export function Intro({ t }: { t: TFunction<"about", undefined> }) {
  return (
    <section className="grid items-center gap-x-[clamp(32px,5vw,72px)] gap-y-12 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div>
        <Greeting />
        <h1 className="text-[clamp(2.875rem,7.2vw,6.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance break-keep">
          {t("header.title")}
        </h1>
        <p className="mt-5 max-w-[34em] text-[clamp(1.25rem,1.9vw,1.5rem)] leading-normal text-pretty">{t("header.description")}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2.5">
          <Link
            href="https://drive.google.com/file/d/1BFeDRuwmBnkxIqzXwUrP_6oYO_JO_izs/view?usp=sharing"
            className={primaryButton}
          >
            {t("links.cv")}
          </Link>
          <Link href="/now" className={textLink}>
            {t("links.now")}
          </Link>
          <Link href="/projects" className={textLink}>
            {t("links.projects")}
          </Link>
        </div>
      </div>

      {/* Two prints you can push around, like on a desk. Above the sections below, under the header (z-50). */}
      <div className="relative z-10 aspect-[1/1.18] w-full max-w-82 md:max-w-107 md:justify-self-end">
        {photos.map((photo) => (
          <Draggable key={photo.id} initialRotation={photo.tilt} className={`absolute w-3/5 ${photo.place}`}>
            <Print
              src={photo.src}
              alt={t(`photos.${photo.id}`)}
              small
              eager
              className="pointer-events-none"
              photoClass={`aspect-4/5 ${photo.crop}`}
            />
          </Draggable>
        ))}
      </div>
    </section>
  );
}
