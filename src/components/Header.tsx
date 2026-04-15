import Link from "next/link";
import { BmacWordmark, ChevronDownIcon, SearchIcon } from "./icons";

const NAV_LEFT = [
  { label: "FAQ", href: "#" },
  { label: "Wall of \u2661", href: "#" },
];

export function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-white">
      <div className="mx-auto flex h-[76px] w-full items-center justify-between px-6 lg:px-12">
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LEFT.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[15px] font-bold text-[color:var(--dark)] hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="flex items-center gap-1 text-[15px] font-bold text-[color:var(--dark)] hover:opacity-70"
          >
            Resources <ChevronDownIcon className="h-4 w-4" />
          </button>
        </nav>

        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 text-[color:var(--dark)]"
          aria-label="Buy me a coffee"
        >
          <BmacWordmark className="text-[22px]" />
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-full bg-[rgba(34,34,34,0.05)] px-4 py-2 md:flex">
            <SearchIcon className="h-4 w-4 text-[color:var(--grey-v1)]" />
            <input
              placeholder="Search creators"
              className="w-[160px] bg-transparent text-[14px] text-[color:var(--dark)] placeholder:text-[color:var(--grey-v1)] focus:outline-none"
            />
          </div>
          <a
            href="#"
            className="hidden text-[15px] font-bold text-[color:var(--dark)] hover:opacity-70 md:block"
          >
            Log in
          </a>
          <a
            href="#"
            className="rounded-full bg-yellow-bmac px-5 py-2 text-[15px] font-bold text-[color:var(--dark)] hover:brightness-95"
          >
            Sign up
          </a>
        </div>
      </div>
    </header>
  );
}
