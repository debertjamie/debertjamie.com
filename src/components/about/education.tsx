import type { TFunction } from "i18next";
import Image from "next/image";

export function Education({ t }: { t: TFunction<"about", undefined> }) {
  return (
    <section>
      <h2 className="text-[clamp(2.125rem,4.8vw,4rem)] leading-[1.1] font-semibold tracking-[-0.022em]">{t("education.title")}</h2>
      <div className="mt-[clamp(28px,4vw,48px)] flex max-w-240 flex-col-reverse overflow-hidden rounded-2xl bg-paper shadow-[0_1px_2px_#14231a40,0_14px_30px_#14231a2e] md:flex-row">
        <div className="p-7 md:flex-1 md:self-center md:py-9 md:pr-2 md:pl-10">
          <h3 className="text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.15] font-semibold tracking-[-0.018em]">{t("education.school")}</h3>
          <p className="mt-2 text-[1.0625rem] text-pretty">{t("education.degree")}</p>
          <p className="mt-1 text-soft">{t("education.period")}</p>
        </div>
        {/* A patch of window light, in both themes. The logo lies on it whole and in its own colours, with
            clear space around it: UGM doesn't allow cropping, fading or recolouring (brand.ugm.ac.id). */}
        <div className="flex items-center justify-center bg-[#fff4d4] px-7 pt-9 pb-14 [clip-path:polygon(0_0,100%_0,100%_calc(100%-28px),0_100%)] md:w-[54%] md:py-9 md:pr-10 md:pl-20 md:[clip-path:polygon(0_0,100%_0,100%_100%,40px_100%)]">
          <Image src="/assets/ugm.svg" alt="" width={2915} height={557} unoptimized className="h-auto w-full max-w-80 md:max-w-none" />
        </div>
      </div>
    </section>
  );
}
