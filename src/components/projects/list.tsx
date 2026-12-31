import { type TFunction } from "i18next";
import Image from "next/image";
import { projectsQuery } from "@/src/lib/sanity/query";
import { sanityFetch } from "@/src/lib/sanity/client";
import type { ProjectType } from "@/src/lib/blog";
import { ExtendedLink as Link } from "../commons/extendlink";
import { textLink } from "../commons/link-styles";
import { PortableTextRenderer } from "../sanity/portableText";

type T = TFunction<"projects", undefined>;

// Same zone as every other date on the site, so a project from 1 January doesn't land in the year before.
const yearOf = (date: string) => new Date(date).toLocaleDateString("en", { year: "numeric", timeZone: "Asia/Jakarta" });

// Projects are written in English in both languages.
function Description({ project }: { project: ProjectType }) {
  return (
    <div lang="en" className="max-w-[34em] text-pretty [&_p]:mb-0 [&_p]:tracking-normal [&_p+p]:mt-3">
      <PortableTextRenderer value={project.description} />
    </div>
  );
}

function Links({ project, t }: { project: ProjectType; t: T }) {
  const links = [
    { label: t("cta.live"), href: project.projectUrl },
    { label: t("cta.github"), href: project.repository },
  ].filter(({ href }) => href);

  return (
    links.length > 0 && (
      <div className="mt-2 flex flex-wrap gap-x-7">
        {links.map(({ label, href }) => (
          <Link key={label} href={href} aria-label={`${label}: ${project.title}`} className={textLink}>
            {label}
          </Link>
        ))}
      </div>
    )
  );
}

function Newest({ project, t }: { project: ProjectType; t: T }) {
  return (
    <section className="leaf-panel grid items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 px-[clamp(28px,5vw,72px)] py-[clamp(40px,5vw,72px)] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <Image
        src={project.mainImage.image}
        alt={project.mainImage.alt || project.title}
        width={1280}
        height={720}
        sizes="(max-width: 768px) 100vw, 620px"
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        blurDataURL={project.mainImage.lqip}
        className="aspect-video w-full rounded-[12px_clamp(40px,6vw,84px)_12px_12px] object-cover object-top"
      />
      <div>
        <p className="font-semibold tabular-nums">{t("latest", { year: yearOf(project.date) })}</p>
        <h2 lang="en" className="mt-2 mb-4 text-[clamp(2.375rem,4.8vw,4.125rem)] leading-none font-semibold tracking-[-0.035em] text-balance wrap-break-word">
          {project.title}
        </h2>
        <Description project={project} />
        <Links project={project} t={t} />
      </div>
    </section>
  );
}

// Titles share one left edge and pictures one size, so the eye goes straight down.
function Year({ year, projects, t }: { year: string; projects: ProjectType[]; t: T }) {
  return (
    <section
      aria-labelledby={`year-${year}`}
      className="grid gap-x-[clamp(24px,4vw,56px)] border-t-2 border-line lg:grid-cols-[minmax(0,150px)_minmax(0,1fr)]"
    >
      <h2
        id={`year-${year}`}
        className="pt-7 text-[clamp(1.875rem,3vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.022em] tabular-nums lg:sticky lg:top-0 lg:self-start lg:py-8.5"
      >
        {year}
      </h2>
      <ul>
        {projects.map((project) => (
          <li
            key={project._id}
            className="grid items-start gap-x-[clamp(28px,5vw,72px)] gap-y-5 border-line py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:py-9 [&+li]:border-t"
          >
            <div>
              <h3 lang="en" className="mb-2 text-[clamp(1.5rem,2.2vw,1.875rem)] leading-tight font-semibold tracking-[-0.018em] text-balance wrap-break-word">
                {project.title}
              </h3>
              <Description project={project} />
              <Links project={project} t={t} />
            </div>
            <Image
              src={project.mainImage.image}
              alt={project.mainImage.alt || project.title}
              width={640}
              height={320}
              sizes="(max-width: 768px) 100vw, 320px"
              placeholder="blur"
              blurDataURL={project.mainImage.lqip}
              className="aspect-2/1 w-full rounded-[6px_28px] object-cover object-top shadow-[0_0_0_1px_var(--color-line)] max-md:order-first"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export async function ProjectList({ t }: { t: T }) {
  const data: ProjectType[] = await sanityFetch({
    query: projectsQuery,
    tags: ["projects"],
  });
  const [newest, ...rest] = data.toSorted((a, b) => Date.parse(b.date) - Date.parse(a.date));

  if (!newest) {
    return <p className="px-4 pt-4 text-xl sm:px-8">{t("notFound")}</p>;
  }

  const years = [...new Set(rest.map((project) => yearOf(project.date)))];

  return (
    <div className="px-4 sm:px-8">
      <Newest project={newest} t={t} />
      <div className="mt-[clamp(56px,7vw,96px)] flex flex-col gap-[clamp(24px,3vw,40px)]">
        {years.map((year) => (
          <Year key={year} year={year} projects={rest.filter((project) => yearOf(project.date) === year)} t={t} />
        ))}
      </div>
    </div>
  );
}
