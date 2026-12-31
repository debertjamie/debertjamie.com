import type { PortableTextBlock, PortableTextBlockComponent, PortableTextComponents } from "@portabletext/react";
import { toPlainText } from "@/src/lib/blog";
import { ExtendedLink as Link } from "../commons/extendlink";
import { CodeBlock } from "../commons/codeblock";
import { ImageComponent } from "./image";
import { GalleryComponent } from "./gallery";
import { BlockQuoteComponent, CalloutComponent } from "./blockquote";
import { TableComponent } from "./table";
import { Spoiler } from "./spoiler";

// From the block, not its children: formatted words arrive there as elements, not text.
function toSlug(block: PortableTextBlock) {
  return toPlainText([block])
    .toLowerCase()
    .replace(/[^a-z0-9\p{Script=Han}]+/gu, "-")
    .replace(/(^-|-$)+/g, "");
}

const Heading: PortableTextBlockComponent = ({ children, value }) => {
  const id = toSlug(value);

  return (
    <h2
      id={id}
      className="mt-14 mb-4 scroll-mt-10 text-[clamp(1.75rem,2.6vw,2.125rem)] leading-tight font-semibold tracking-[-0.018em] text-balance wrap-break-word"
    >
      <Link
        href={`#${id}`}
        className="before:absolute before:-translate-x-full before:pr-1 before:text-soft before:opacity-0 before:content-['#'] hover:text-leaf hover:before:opacity-100"
      >
        {children}
      </Link>
    </h2>
  );
};

const list = "mb-5 flex flex-col gap-2 pl-6 leading-relaxed marker:text-leaf [li_&]:mt-2 [li_&]:mb-0";

export const CustomPortableTextComponents: PortableTextComponents = {
  types: {
    image: ImageComponent,
    code: ({ value }) => (
      <div className="my-7">
        <CodeBlock value={value} />
      </div>
    ),
    blockquote: BlockQuoteComponent,
    callout: CalloutComponent,
    gallery: GalleryComponent,
    table: TableComponent,
  },
  marks: {
    link: ({ value, children }) => (
      <Link
        href={value?.href ?? "#"}
        className="font-semibold underline decoration-2 underline-offset-4 wrap-break-word hover:text-leaf hover:decoration-4 active:opacity-70"
      >
        {children}
      </Link>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    "strike-through": ({ children }) => <s>{children}</s>,
    code: ({ children }) => (
      <code className="rounded-sm bg-paper box-decoration-clone px-1.5 py-0.5 font-mono text-[0.9em] wrap-break-word">
        {children}
      </code>
    ),
    spoiler: ({ children }) => <Spoiler>{children}</Spoiler>,
  },
  block: {
    normal: ({ children }) => <p className="mb-5 text-lg leading-relaxed text-pretty">{children}</p>,
    h1: Heading,
    h2: Heading,
    h3: ({ children, value }) => (
      <h3 className="mt-9 mb-3 scroll-mt-10 text-2xl leading-snug font-semibold tracking-[-0.012em]" id={toSlug(value)}>
        {children}
      </h3>
    ),
    h4: ({ children }) => <h4 className="mt-7 mb-2 text-xl leading-snug font-semibold">{children}</h4>,
  },
  list: {
    bullet: ({ children }) => <ul className={`list-disc ${list}`}>{children}</ul>,
    number: ({ children }) => <ol className={`list-decimal ${list}`}>{children}</ol>,
  },
  listItem: ({ children }) => <li className="pl-1">{children}</li>,
};
