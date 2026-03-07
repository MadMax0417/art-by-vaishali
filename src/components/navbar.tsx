"use client"
import Link from "next/link";
import { navItems } from "./home/content";
import { Logo } from "./home/logo";
import { usePathname } from "next/navigation";

export function Navbar() {

  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#120b1f]/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-2 py-4 md:px-8">
        <Link href="/" aria-label="Vaishali Art Home">
          <Logo />
        </Link>

        <div className="items-center gap-2 md:gap-8 flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-sm transition ${pathname === item.href ?  "text-violet-400 hover:text-violet-500" : "text-violet-100/85  hover:text-white "} `}
            >
              {item.label}
            </Link>
          ))}
        </div>


      </nav>
    </header>
  );
}
