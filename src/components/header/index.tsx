import { ExtendedLink as Link } from "../commons/extendlink";
import { Navbar } from "./nav";
import { DarkModeToggle } from "../commons/dark-mode-toggle";

export function Header() {
  return (
    <header className="relative z-50 mx-auto flex w-full max-w-306 items-center gap-x-6 max-lg:gap-x-4 px-4 py-4 sm:px-8">
      <Link href="/" className="mr-auto flex min-h-11 items-center text-[1.375rem] font-semibold tracking-tight hover:text-leaf">
        debertjamie
      </Link>
      <Navbar />
      <DarkModeToggle />
    </header>
  );
}
