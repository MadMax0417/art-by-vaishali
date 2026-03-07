export function CtaBanner() {
  return (
    <section className="px-4 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-[32px] border border-violet-200/10 bg-[#4B2C5E] p-8 text-center md:p-16">
        <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
          Ready to transform your space?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[#A773C5]">
          Whether it&apos;s a small accent wall or a full-scale commercial facade,
          I&apos;m here to bring your vision to life.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block rounded-full border border-white/30 bg-white px-8 py-3 text-base font-bold text-[#2B004A] transition hover:bg-violet-100 cursor-pointer"
        >
          Let&apos;s Start Your Project
        </a>
      </div>
    </section>
  );
}
