import { connectCards } from "./content";

export function ContactMainSection() {
  return (
    <section className="px-4 pb-16 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_1fr]">
        <form className="rounded-[30px] border border-white/15 bg-[linear-gradient(145deg,#80733f,#c8b48a_52%,#6e6b43)] p-6 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-950/70">
                Full Name
              </span>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl border border-violet-100/10 bg-[#1a2b48] px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
              />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-950/70">
                Email Address
              </span>
              <input
                type="email"
                placeholder="hello@example.com"
                className="w-full rounded-2xl border border-violet-100/10 bg-[#1a2b48] px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
              />
            </label>
          </div>

          <label className="mt-5 block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-950/70">
              Subject
            </span>
            <input
                type="subject"
                placeholder="Enter your subject"
                className="w-full rounded-2xl border border-violet-100/10 bg-[#1a2b48] px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
              />

            {/* <select className="w-full rounded-2xl border border-violet-100/10 bg-[#1a2b48] px-4 py-3 text-white focus:outline-none">
              <option>Custom Commission</option>
              <option>Residential Mural</option>
              <option>Commercial Project</option>
            </select> */}
          </label>

          <label className="mt-5 block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-950/70">
              Message
            </span>
            <textarea
              rows={6}
              placeholder="Tell me about your vision..."
              className="w-full rounded-2xl border border-violet-100/10 bg-[#1a2b48] px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
            />
          </label>

          <button
            type="button"
            className="mt-6 w-full rounded-full bg-violet-700 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-violet-600"
          >
            Send Message
          </button>
        </form>

        <div className="space-y-6">
          <div>
            <h2 className="font-display text-5xl text-white md:text-6xl">Let&apos;s Connect</h2>
            <p className="mt-4 text-lg leading-8 text-violet-100/80">
              Every space has a story waiting to be told through art. Reach out
              via the form or through my social channels.
            </p>
          </div>

          {connectCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="flex items-center gap-4 rounded-3xl border border-white/10 bg-[#20142f]/85 p-5 transition hover:border-violet-300/35"
            >
              <div
                className={`grid size-12 place-items-center rounded-full text-xs font-bold ${
                  card.icon === "ig"
                    ? "bg-[linear-gradient(135deg,#f8cf5a,#f56040,#d62976)] text-white"
                    : "bg-[#25D366] text-[#0f2117]"
                }`}
              >
                {card.icon.toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="text-2xl font-semibold text-white">{card.title}</p>
                <p className="text-sm text-violet-100/70">{card.subtitle}</p>
              </div>
              <span className="text-2xl text-violet-200">→</span>
            </a>
          ))}

          <article className="rounded-3xl border border-white/10 bg-[#20142f]/85 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300/80">
              Based In
            </p>
            <h3 className="mt-2 text-3xl font-semibold text-white">Mumbai, India</h3>
            <p className="mt-2 text-violet-100/70">
              Available for international shipping and commissions
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
