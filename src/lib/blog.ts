import type { PortableTextBlock } from "@portabletext/types";

export type FriendType = {
  _id: string;
  name: string;
  desc: string;
  url: string;
  avatar?: string;
}

export type ProjectType = {
  _id: string;
  name: string;
  title: string;
  projectUrl: string;
  repository: string;
  date: string;
  logo: string;
  mainImage: {
    image: string;
    alt: string | null;
    lqip: string;
  };
  description: PortableTextBlock[];
};

export type PostType = {
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  description: string;
  date?: string;
  mainImage: {
    image: string;
    lqip: string;
    alt: string | null;
  };
  tags: { tag: string; slug: string }[];
  locale: string;
  author: {
    name: string;
    twitterUrl: string;
  };
  body: PortableTextBlock[];
  isPublished: boolean;
};

export type NowType = {
  lang: string;
  _updatedAt: string;
  content: PortableTextBlock[];
  highlights: { _key: string; label: string; title: string; note?: string }[] | null;
};

export type NoteType = {
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  content: PortableTextBlock[];
  title: string;
  date: string;
  slug: number;
  locale: string;
  series: string;
};

export function formatDate(date: string, locale: string = "en-GB") {
  const parsedDate = new Date(date);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    // Fixed zone so the server (UTC) and every browser show the same day.
    timeZone: "Asia/Jakarta",
  };

  const targetLocale = locale === "en-US" ? "en-GB" : locale;
  return parsedDate.toLocaleDateString(targetLocale, options);
}

export function readTime(content: string) {
  const trimmed = content.trim();
  if (!trimmed) return "0 min";

  const charRegex = /[\u4e00-\u9fa5]/g;
  const cMatches = trimmed.match(charRegex);
  const cCount = cMatches ? cMatches.length : 0;

  const alphabetText = trimmed.replace(charRegex, " ");
  const aWordsArray = alphabetText.split(/\s+/).filter(Boolean);
  const aWordCount = aWordsArray.length;

  const AVG_WPM = 225;
  const AVG_CPM = 250;

  const aTime = aWordCount / AVG_WPM;
  const cTime = cCount / AVG_CPM;
  const totalMinutes = Math.ceil(aTime + cTime);

  return `${totalMinutes} min`;
}

export function toPlainText(blocks: PortableTextBlock[] = []) {
  return blocks
    .map((block: PortableTextBlock) => {
      if (block._type !== "block" || !Array.isArray(block.children)) {
        return "";
      }

      const children: unknown[] = block.children;
      return children
        .map((child) => {
          if (
            typeof child === "object" &&
            child !== null &&
            "text" in child &&
            typeof child.text === "string"
          ) {
            return child.text;
          }
          return "";
        })
        .join("");
    })
    .join("\n\n");
}
