"use client";
import { useParams, usePathname } from "next/navigation";
import { useT } from "next-i18next/client";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ExtendedLink as Link } from "../commons/extendlink";

const LINKS = ["about", "blog", "projects", "photos", "friends", "now", "contact"];

// One list for every screen: a row on wide screens, a menu behind a button on
// smaller ones.
export function Navbar() {
  const { t } = useT("nav");
  const pathname = usePathname();
  const { lang } = useParams<{ lang: string }>();
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointer(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      aria-label={t("menu")}
      className="relative max-lg:order-last"
      onBlur={(event) => {
        // Tabbing past the last link closes the menu.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={t("menu")}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
        className="-mr-2.5 flex size-11 items-center justify-center rounded hover:text-leaf active:opacity-70 lg:hidden"
      >
        {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
      </button>
      {/* `invisible` when closed also takes the links out of the tab order. */}
      <ul
        id="site-menu"
        className={`flex gap-x-6 max-lg:absolute max-lg:top-full max-lg:-right-2.5 max-lg:mt-2 max-lg:w-56 max-lg:flex-col max-lg:rounded-lg max-lg:rounded-tl-[2.5rem] max-lg:border-2 max-lg:border-line max-lg:bg-paper max-lg:py-4 max-lg:transition-[opacity,translate,visibility] max-lg:duration-200 motion-reduce:transition-none ${open ? "" : "max-lg:invisible max-lg:-translate-y-2 max-lg:opacity-0"}`}
      >
        {LINKS.map((label) => {
          const href = `/${lang}/${label}`;
          const current = pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined;
          return (
            <li key={label}>
              <Link
                href={`/${label}`}
                aria-current={current}
                onClick={() => setOpen(false)}
                className="relative block pt-2 pb-3 text-[1.0625rem] leading-relaxed font-semibold decoration-2 underline-offset-6 after:absolute after:size-2.5 after:rounded-full hover:text-leaf hover:underline active:opacity-70 max-lg:py-2.5 max-lg:pl-10 max-lg:text-lg max-lg:after:top-1/2 max-lg:after:left-5 max-lg:after:-translate-y-1/2 max-lg:focus-visible:-outline-offset-3 lg:after:bottom-0.5 lg:after:left-1/2 lg:after:-translate-x-1/2 [&[aria-current]]:after:bg-marigold"
              >
                {t(label)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
