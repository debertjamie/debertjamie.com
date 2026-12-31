import { type TFunction } from "i18next";
import { ExtendedLink as Link } from "../commons/extendlink";
import { textLink } from "../commons/link-styles";
import { notesQuery } from "@/src/lib/sanity/query";
import { sanityFetch } from "@/src/lib/sanity/client";
import type { NoteType } from "@/src/lib/blog";
import { formatDate } from "@/src/lib/blog";

export const series = {
  inspiration: "Inspiration 灵感",
  "daily-life": "Daily Life 日常",
  college: "College 大学",
  programming: "Programming 编程",
  technology: "Technology 科技",
  til: "Today I Learned 今天学到了",
  other: "Other 其他",
};

export async function Notes({
  t,
  locale,
}: {
  t: TFunction<"blog", undefined>;
  locale: string;
}) {
  const notes: NoteType[] = await sanityFetch({
    query: notesQuery,
    tags: ["notes"],
  });

  const groupNotes = notes.reduce<{ series: string; notes: NoteType[] }[]>(
    (groups, note) => {
      const existingGroup = groups.find(
        (group) => group.series === note.series,
      );

      if (existingGroup) {
        existingGroup.notes.push(note);
        return groups;
      }

      groups.push({ series: note.series, notes: [note] });
      return groups;
    },
    [],
  );

  if (groupNotes.length === 0) {
    return <p className="text-xl">{t("notFound")}</p>;
  }

  // The series on the left, its notes on the right.
  return (
    <ul>
      {groupNotes.map((group) => (
        <li
          key={group.series}
          className="grid gap-x-[clamp(24px,4vw,56px)] gap-y-2.5 border-t-2 border-line py-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
        >
          <h2 className="text-[clamp(1.75rem,3.2vw,2.625rem)] leading-tight font-semibold tracking-[-0.022em] text-balance break-keep">
            {series[group.series as keyof typeof series] || group.series}
          </h2>
          <ul>
            {group.notes.map((note) => (
              <li key={note._id} className="flex flex-wrap items-center gap-x-7 max-sm:py-2">
                <span className="w-42.5 text-soft">{formatDate(note.date, locale)}</span>
                <Link href={`/blog/notes/${note.slug}`} lang={note.locale} className={`${textLink} text-[1.375rem]`}>
                  {note.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
