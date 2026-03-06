import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { artworks } from "./content";

function ArtworkCard({
  title,
  meta,
  gradient,
  tall,
}: {
  title: string;
  meta: string;
  gradient: string;
  tall?: boolean;
}) {
  return (
    <Dialog>
      <DialogTrigger
        className={`group relative w-full overflow-hidden rounded-[24px] border border-white/10 text-left ${
          tall ? "min-h-[520px]" : "min-h-[420px]"
        }`}
        aria-label={`Open ${title} image`}
      >
        <div className="absolute inset-0" style={{ background: gradient }} />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/75 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <h3 className="font-display text-4xl text-white">{title}</h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-violet-100/85">
            {meta}
          </p>
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-5xl border-white/15 bg-[#160f27] p-3 sm:max-w-5xl">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div
          className="h-[78vh] w-full rounded-2xl border border-white/15"
          style={{ background: gradient }}
        />
      </DialogContent>
    </Dialog>
  );
}

export function GalleryGrid() {
  return (
    <section className="px-4 pb-16 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-5 md:grid-cols-3">
        {artworks.map((artwork) => (
          <ArtworkCard key={artwork.title} {...artwork} />
        ))}
      </div>
    </section>
  );
}
