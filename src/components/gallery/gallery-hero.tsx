import { galleryCategories } from "./content";

export function GalleryHero() {
  return (
    <section className="px-4 pb-8 pt-14 md:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-300/80">
          Curated Works
        </p>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-6xl leading-[0.95] text-white md:text-7xl">
              Portfolio Gallery
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-violet-100/80">
              A collection of hand-painted mural art and wall transformations by
              Vaishali. From ethereal botanical studies to bold contemporary abstracts.
            </p>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-violet-300/20 bg-white/5 text-violet-300"
            aria-label="Share portfolio"
          >
            ↗
          </button>
        </div>

        <div className="mt-9 flex flex-wrap gap-5 border-b border-white/10 pb-5">
          {galleryCategories.map((category) => (
            <button
              key={category.label}
              type="button"
              className={`text-sm font-semibold transition ${
                category.active
                  ? "border-b-2 border-violet-400 pb-2 text-white"
                  : "text-violet-100/80 hover:text-white"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
