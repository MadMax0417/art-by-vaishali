import Link from "next/link";
import { heroContent } from "./content";

export function HeroSection() {
  return (
    <section id="hero" className="px-4 pt-20 pb-8 md:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8 rounded-[32px] p-6 md:grid-cols-2 md:p-10">
        <div className="relative overflow-hidden p-8">
          <div className="pointer-events-none absolute -left-20 -top-20 size-56 rounded-full bg-violet-300/10" />
          <span className="inline-block px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[rgb(212_150_247/1)]">
            {heroContent.badge}
          </span>

          <h1 className="font-display mt-5 font-bold text-5xl leading-[0.95] text-white md:text-6xl ">
            {heroContent.titleTop}
            <span className="mt-4 block text-[#7D4D9C] italic underline">{heroContent.titleAccent}</span>
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-7 text-violet-100/85">
            {heroContent.description}
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/gallery"
              className="rounded-xl bg-[#7D4D9C] px-7 py-3 text-md font-bold text-white transition hover:bg-[#7D4D9C]/80"
            >
              {heroContent.primaryCta} <span aria-hidden>→</span>
            </Link>
            {/* <a
              href="#process"
              className="rounded-xl border border-white/20 bg-white/5 px-7 py-3 text-md font-bold text-white transition hover:bg-white/10"
            >
              {heroContent.secondaryCta}
            </a> */}
          </div>
        </div>

        <div
          role="img"
          aria-label={heroContent.imageAlt}
          className="relative min-h-[420px] overflow-hidden rounded-[32px] border border-amber-200/20"
          style={{
            background:
              "radial-gradient(circle at 20% 30%, rgba(255,186,83,0.24), transparent 45%), radial-gradient(circle at 82% 20%, rgba(255,197,102,0.22), transparent 40%), linear-gradient(135deg, #041a28, #0b3f58 60%, #19445a)",
          }}
        >
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#b7885f]/65 to-transparent" />
          <div className="absolute bottom-8 left-1/2 h-20 w-11/12 -translate-x-1/2 rounded-3xl border border-white/20 bg-white/75 shadow-2xl backdrop-blur-sm" />
          <div className="absolute left-8 top-20 h-40 w-40 rounded-full border border-amber-200/20" />
          <div className="absolute right-8 top-10 h-48 w-48 rounded-full border border-amber-200/20" />
        </div>
      </div>
    </section>
  );
}
