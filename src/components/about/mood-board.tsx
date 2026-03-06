import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { moodCards } from "./content";

export function MoodBoardSection() {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto w-full max-w-5xl rounded-[20px] border border-white/10 bg-[#261a34] p-8 md:p-10">
        <h2 className="font-display text-4xl text-violet-300 md:text-5xl">
          The Artist&apos;s Mood Board
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {moodCards.map((card, index) => (
            <article key={card.title} className="space-y-2">
              <Dialog>
                <DialogTrigger
                  className={`h-40 w-full rounded-sm border border-white/35 shadow-lg ${
                    index % 2 === 0 ? "-rotate-2" : "rotate-2"
                  }`}
                  style={{ background: card.gradient }}
                  aria-label={`Open ${card.title} preview`}
                />
                <DialogContent className="max-w-3xl border-white/15 bg-[#1a102b] p-3 sm:max-w-3xl">
                  <DialogTitle className="sr-only">{card.title}</DialogTitle>
                  <div
                    className="h-[70vh] w-full rounded-2xl border border-white/20"
                    style={{ background: card.gradient }}
                  />
                </DialogContent>
              </Dialog>
              <p className="text-xs text-violet-100/80">{card.title}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-4xl text-sm leading-7 text-violet-100/80 md:text-base">
          Every stroke is a conversation between the wall and the soul. I find
          beauty in the messy process of creation, the drips, the splatters, and
          the evolution of a simple idea into a living space.
        </p>
      </div>
    </section>
  );
}
