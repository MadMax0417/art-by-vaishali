import Link from "next/link";

export function GalleryCta() {
  return (
    <section className="px-4 pb-16 md:px-8">
      <div className="mx-auto w-full max-w-6xl rounded-[24px] border border-white/10 bg-[#1d1330]/85 p-8 md:p-12">
        <h2 className="font-display max-w-2xl text-5xl leading-[0.95] text-white md:text-6xl">
          Transform your walls into a masterpiece
        </h2>
        <p className="mt-4 max-w-2xl text-violet-100/80">
          Vaishali is currently accepting commissions for residential and commercial
          mural projects. Let&apos;s bring your vision to life.
        </p>
        <div className="mt-7 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-violet-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            Book a Consultation
          </Link>
          <button
            type="button"
            className="rounded-full border border-violet-300/20 bg-transparent px-7 py-3 text-sm font-semibold text-violet-300"
          >
            Pricing Guide
          </button>
        </div>
      </div>
    </section>
  );
}
