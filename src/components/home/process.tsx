const steps = [
  {
    title: "1. Discovery",
    description: "Understanding your style, story, and the energy of your space.",
  },
  {
    title: "2. Concept Design",
    description: "Mood boards, color planning, and sketch direction before paint.",
  },
  {
    title: "3. Hand-Painted Delivery",
    description: "Meticulous brushwork and finishing details for a premium mural.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="px-4 pb-20 md:px-8">
      <div className="mx-auto w-full max-w-6xl rounded-[28px] border border-white/10 bg-[#1a102b]/75 p-6 md:p-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl text-white md:text-5xl">Creative Process</h2>
          <p className="max-w-2xl text-violet-100/80">
            A transparent, collaborative workflow from concept to final wall art.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <h3 className="font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-violet-100/80">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
