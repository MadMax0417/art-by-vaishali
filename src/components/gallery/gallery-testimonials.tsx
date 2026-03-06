import { testimonials } from "./content";

export function GalleryTestimonials() {
  return (
    <section className="px-4 pb-16 md:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="font-display text-4xl text-white md:text-5xl">
          Client Experiences
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-white/10 bg-[#171026]/70 p-6"
            >
              <p className="mb-3 text-violet-300">★★★★★</p>
              <p className="text-violet-50/95 italic">{item.quote}</p>
              <div className="mt-6">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-violet-100/60">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
