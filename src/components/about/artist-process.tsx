import { processSteps } from "./content";

export function ArtistProcessSection() {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto w-full max-w-5xl text-center">
        <h2 className="font-display text-5xl text-white">The Artistic Process</h2>
        <p className="mx-auto mt-3 max-w-2xl text-violet-100/75">
          From the first sketch to the final protective coat, every step is
          handled with meticulous care and artistic integrity.
        </p>
      </div>

      <div className="mx-auto mt-10 grid w-full max-w-5xl gap-5 md:grid-cols-3">
        {processSteps.map((step) => (
          <article
            key={step.title}
            className="rounded-2xl border border-white/10 bg-[#1c1230]/70 p-5 text-left"
          >
            <div className="mb-4 size-8 rounded-full bg-violet-500/20" />
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-violet-100/80">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
