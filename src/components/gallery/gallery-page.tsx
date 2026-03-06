import { GalleryCta } from "./gallery-cta";
import { GalleryGrid } from "./gallery-grid";
import { GalleryHero } from "./gallery-hero";
import { GalleryTestimonials } from "./gallery-testimonials";

export function GalleryPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_8%,#2d1b46_0,#191127_44%,#120b1e_100%)] text-white">
      <main>
        <GalleryHero />
        <GalleryGrid />
        <GalleryCta />
        <GalleryTestimonials />
      </main>
    </div>
  );
}
