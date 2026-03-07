import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { projects } from "./content";

function ProjectCard({
  category,
  title,
  gradient,
}: {
  category: string;
  title: string;
  gradient: string;
}) {
  return (
    <Dialog>
      <DialogTrigger
        className="relative min-h-[360px] w-full overflow-hidden rounded-[28px] border border-white/10 text-left"
        aria-label={`Open ${title} preview`}
      >
        <div className="absolute inset-0" style={{ background: gradient }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-6 left-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">
            {category}
          </p>
          <h3 className="font-display mt-1 text-3xl text-white">{title}</h3>
        </div>
      </DialogTrigger>
      {/* Opens Models */}
      {/* <DialogContent className="max-w-4xl border-white/15 bg-[#1a102b] p-3 sm:max-w-4xl">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div
          className="h-[70vh] w-full rounded-2xl border border-white/20"
          style={{ background: gradient }}
        />
      </DialogContent> */}
    </Dialog>
  );
}

export function ProjectsSection() {
  return (
    <section id="gallery" className="px-4 py-24 md:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-5xl text-white">The Art of Murals</h2>
            <p className="mt-4 max-w-2xl text-lg leading-7 text-violet-100/80">
              Every wall is a canvas waiting for a soul. From delicate floral
              branches to bold geometric patterns, I help you redefine your space
              with custom-painted murals.
            </p>
          </div>
          <a
            href="#"
            className="text-sm font-semibold text-violet-300 transition hover:text-violet-200"
          >
            Explore All Projects <span aria-hidden>↗</span>
          </a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
