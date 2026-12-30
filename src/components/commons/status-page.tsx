import type { ReactNode } from "react";

// Shared layout for the 404 and error pages, on the same leaf panel as the newest project.
export function StatusPage({
  code,
  title,
  description,
  children,
}: {
  code: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="px-4 pt-8 pb-[clamp(72px,12vh,128px)] sm:px-8 md:pt-12">
      <div className="leaf-panel flex min-h-[min(60vh,560px)] flex-col-reverse justify-center gap-x-12 gap-y-7 md:flex-row md:items-center md:justify-between px-[clamp(28px,6vw,88px)] pt-[clamp(40px,5vw,72px)] pb-[clamp(88px,10vw,128px)] md:py-16">
        <div className="max-w-[30rem]">
          <h1 className="text-[clamp(2.375rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.022em] text-balance">
            {title}
          </h1>
          <p className="mt-5 text-[clamp(1.1875rem,1.6vw,1.375rem)] leading-normal text-pretty">{description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">{children}</div>
        </div>
        <p
          aria-hidden
          className="text-[clamp(6.5rem,19vw,15rem)] leading-[0.85] font-semibold tracking-[-0.05em] text-leaf tabular-nums"
        >
          {code}
        </p>
      </div>
    </main>
  );
}
