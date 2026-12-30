import type { TFunction } from "i18next";
import { CodeBlock } from "../commons/codeblock";
import { ExtendedLink as Link } from "../commons/extendlink";
import { primaryButton } from "../commons/link-styles";

// How to swap links: the rules on the left, the details to copy on the right.
export function Info({ t }: { t: TFunction<"friends", undefined> }) {
  const code = {
    language: "yaml",
    filename: t("info.self.title"),
    code: `name: Debert\nlink: https://debertjamie.com/\ndesc: ${t("info.self.desc")}\navatar: https://debertjamie.com/avatar.png`,
  };
  const conditions = t("info.self.conditions", {
    returnObjects: true,
  }) as unknown as string[];

  return (
    <section className="grid items-center gap-x-[clamp(32px,6vw,88px)] gap-y-8 md:grid-cols-2">
      <div>
        <h2 className="mb-3.5 text-[clamp(1.875rem,3.4vw,2.75rem)] leading-tight font-semibold tracking-[-0.022em] text-balance">
          {t("info.title")}
        </h2>
        <p className="text-xl text-pretty">{t("info.self.description")}</p>
        <ol className="mt-3.5 mb-6 flex list-decimal flex-col gap-2 pl-5">
          {conditions.map((condition) => (
            <li key={condition} className="pl-1 text-pretty">
              {condition}
            </li>
          ))}
        </ol>
        <Link href="https://github.com/debertjamie/debertjamie.com/issues" className={primaryButton}>
          {t("info.cta")}
        </Link>
      </div>
      <div className="my-4 min-w-0">
        <CodeBlock value={code} />
      </div>
    </section>
  );
}
