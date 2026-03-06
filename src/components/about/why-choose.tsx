import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { whyChooseItems } from "./content";

const galleryTiles = [
  "linear-gradient(140deg, #d8e0d8, #f7d5b7 45%, #8cb0a8)",
  "linear-gradient(140deg, #f5e2ca, #5ea8bf 45%, #1f678f)",
  "linear-gradient(140deg, #f7efe3, #d6cab7 45%, #f8f3ea)",
  "linear-gradient(140deg, #ead7c5, #f5f0e7 45%, #bb9b79)",
];

export function WhyChooseSection() {
  return (
    <section className="px-4 py-4 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-8 rounded-[28px] border border-white/10 bg-[#28193b]/95 p-7 md:grid-cols-[1.05fr_1fr] md:p-10">
        <div>
          <h2 className="font-display text-5xl leading-[0.95] text-white md:text-6xl">
            Why Choose Art by Vaishali?
          </h2>
          <div className="mt-8 space-y-5">
            {whyChooseItems.map((item) => (
              <article key={item.title} className="flex items-start gap-3">
                <div className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-white/25 bg-white/5 text-violet-100">
                  +
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-violet-100/80">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {galleryTiles.map((tile, index) => {
            const label = `Artwork ${index + 1}`;
            return (
              <Dialog key={tile}>
                <DialogTrigger
                  aria-label={`Open ${label} preview`}
                  className={`min-h-40 rounded-2xl border border-white/20 ${
                    index === 3 ? "min-h-48" : ""
                  }`}
                  style={{ background: tile }}
                />
                <DialogContent className="max-w-3xl border-white/15 bg-[#1a102b] p-3 sm:max-w-3xl">
                  <DialogTitle className="sr-only">{label}</DialogTitle>
                  <div
                    className="h-[70vh] w-full rounded-2xl border border-white/20"
                    style={{ background: tile }}
                  />
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>
    </section>
  );
}
