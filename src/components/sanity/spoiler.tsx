"use client";

import { useState, type ReactNode } from "react";
import { useT } from "next-i18next/client";

// Covered until it is clicked, tapped or opened with the keyboard; the mouse can also peek.
export function Spoiler({ children }: { children: ReactNode }) {
  const { t } = useT();
  const [revealed, setRevealed] = useState(false);

  if (revealed) return <span>{children}</span>;

  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={t("sanity.spoiler")}
      onClick={() => setRevealed(true)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setRevealed(true);
        }
      }}
      className="rounded-sm bg-soft box-decoration-clone text-transparent transition-colors duration-200 select-none **:text-transparent hover:bg-paper hover:text-ink hover:**:text-ink motion-reduce:transition-none"
    >
      {children}
    </span>
  );
}
