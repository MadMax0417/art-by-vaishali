export function MeetArtistSection() {
  return (
    <section className="px-4 py-6 md:px-8">
      <div className="mx-auto grid w-full max-w-5xl gap-9 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div className="relative mx-auto h-[390px] w-[290px] overflow-hidden rounded-[48%] border border-white/15 bg-gradient-to-b from-[#c08f57] to-[#9f6a43] sm:w-[320px]">
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1a102c] via-[#1a102c]/70 to-transparent" />
        </div>

        <div>
          <h2 className="font-display text-5xl text-violet-400 md:text-6xl">Meet Vaishali</h2>
          <p className="mt-4 text-violet-100/85">
            Vaishali is a dedicated mural artist who believes that blank walls
            are canvases for stories waiting to be told. With a keen eye for
            detail and a passion for transformation, she brings spaces to life
            using high-quality, lasting colors.
          </p>
          <p className="mt-4 text-violet-100/85">
            Her journey started with a simple brush and a desire to make the
            world more colorful. Today, her work adorns homes, boutiques, and
            corporate offices, each piece tailored to the unique energy of the
            space.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-5 text-violet-300">
            <div>
              <p className="text-3xl font-bold">150+</p>
              <p className="text-xs uppercase tracking-wide text-violet-200/85">
                Murals Created
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold">12+</p>
              <p className="text-xs uppercase tracking-wide text-violet-200/85">
                Years Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
