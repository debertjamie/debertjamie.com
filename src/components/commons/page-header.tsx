import type { ReactNode } from "react";

// Shared header for content pages, so every page opens the same way.
export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-5 px-4 sm:px-8 pt-12 pb-10 md:pt-20 md:pb-14">
      <h1 className="text-[clamp(min(2.625rem,11vw),6vw,5rem)] font-semibold tracking-[-0.022em] leading-none text-balance break-keep">
        {title}
      </h1>
      <p className="text-[clamp(1.25rem,1.9vw,1.5rem)] leading-normal text-pretty max-w-[34em]">
        {description}
      </p>
      {children}
    </header>
  );
}
