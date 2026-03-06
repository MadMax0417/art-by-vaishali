import Link from "next/link";
import { navItems } from "./home/content";
import { Logo } from "./home/logo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#120b1f]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" aria-label="Vaishali Art Home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-violet-100/85 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="rounded-full border border-violet-300/25 bg-violet-500/25 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500/40"
        >
          Hire Me
        </Link>
      </div>
    </header>
  );
}
