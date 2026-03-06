export function StoryHero() {
  return (
    <section className="px-4 pt-10 md:px-8">
      <div
        className="mx-auto w-full max-w-6xl overflow-hidden rounded-[26px] border border-white/10 p-8 md:p-12"
        style={{
          background:
            "linear-gradient(120deg, #f0e8dc 0%, #d4d6d7 14%, #e67a3c 22%, #0f4e60 32%, #58afc2 45%, #f0d97a 58%, #e86d41 68%, #42a9bf 82%, #557aa2 100%)",
        }}
      >
        <div className="max-w-3xl rounded-2xl bg-[#180f28]/60 p-6 backdrop-blur-sm md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">
            The Visionary
          </p>
          <h1 className="font-display mt-2 text-5xl leading-[0.95] text-white md:text-7xl">
            Every Wall Has a Story to Tell
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-violet-100/90 md:text-lg">
            Transforming ordinary spaces into extraordinary narratives through
            the power of color and imagination.
          </p>
        </div>
      </div>
    </section>
  );
}
