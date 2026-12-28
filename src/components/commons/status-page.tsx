import type { ReactNode } from "react";

// Shared layout for the 404 and error pages: a big code, a title, one line of
// explanation, and the actions that get the visitor moving again.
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
    <main className="flex flex-col justify-center gap-6 px-4 sm:px-8 py-24 md:py-32">
      <p className="text-[clamp(5rem,20vw,14rem)] font-semibold tracking-tighter leading-none text-line" aria-hidden>
        {code}
      </p>
      <h1 className="text-[clamp(2.625rem,6vw,5rem)] leading-none font-semibold tracking-tight text-balance">{title}</h1>
      <p className="text-[clamp(1.25rem,1.9vw,1.5rem)] max-w-2xl text-pretty">{description}</p>
      <div className="flex flex-wrap items-center gap-6 pt-2">{children}</div>
    </main>
  );
}

export const primaryButton =
  "inline-block rounded bg-leaf text-leaf-ink px-6 py-3 text-lg font-semibold hover:brightness-115 active:translate-y-px";
