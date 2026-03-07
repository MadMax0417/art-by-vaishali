import { footerGroups } from "./home/content";
import { Logo } from "./home/logo";

export function Footer () {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#0e0918] px-4 py-14 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-violet-100/80">
            Creating unique, hand-painted wall murals that transform living and
            working environments into inspiring spaces.
          </p>
    {/* Social links here :  TODO */}
          {/* <div className="mt-6 flex gap-3 text-xs text-violet-100">
            <span className="grid size-8 place-items-center rounded-full border border-white/20">
              in
            </span>
            <span className="grid size-8 place-items-center rounded-full border border-white/20">
              @
            </span>
          </div> */}
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-semibold text-white">{group.title}</h3>
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-violet-100/80 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-violet-100/60">
        <p>© {new Date().getFullYear()} {" "} Vaishali Art. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="/privacy" className="hover:text-violet-100">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-violet-100">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
