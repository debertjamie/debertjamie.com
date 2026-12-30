"use client";
import { useT } from "next-i18next/client";
import type { SanityImageSource } from "@sanity/image-url";
import { ImageComponent } from "./image";

type GalleryValue = {
  title: string;
  images: {
    caption: string;
    alt: string;
    asset: { _ref: SanityImageSource; _type: string };
  }[];
};

export function GalleryComponent({ value }: { value: GalleryValue }) {
  const { t } = useT();
  return (
    <section aria-label={value.title} className="my-8 rounded-xl bg-paper py-5">
      <h3 className="px-5 text-xl font-semibold">{value.title}</h3>
      <div className="thin-scrollbar flex gap-4 overflow-x-auto px-5 pt-4 pb-4">
        {value.images.map((image, index) => (
          <div key={index} className="w-48 shrink-0">
            <ImageComponent
              value={{
                caption: image.caption,
                alt: image.alt,
                src: image.asset._ref,
                openImage: true,
              }}
            />
          </div>
        ))}
      </div>
      <p className="px-5 text-base text-soft">{t("sanity.gallery")}</p>
    </section>
  );
}
