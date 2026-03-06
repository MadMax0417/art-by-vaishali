export function CtaBanner() {
  return (
    <section className="px-4 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-[32px] border border-violet-200/10 bg-[#5d3586] p-8 text-center md:p-16">
        <h2 className="font-display text-5xl text-white md:text-6xl">
          Ready to transform your space?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-violet-100/85">
          Whether it&apos;s a small accent wall or a full-scale commercial facade,
          I&apos;m here to bring your vision to life.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block rounded-full border border-white/30 bg-white px-8 py-3 text-base font-semibold text-[#321554] transition hover:bg-violet-100"
        >
          Let&apos;s Start Your Project
        </a>
      </div>
    </section>
  );
}
