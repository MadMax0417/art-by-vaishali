import type {
  Artwork,
  GalleryCategory,
  GalleryNavItem,
  Testimonial,
} from "./types";

export const galleryNavItems: GalleryNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const galleryCategories: GalleryCategory[] = [
  { label: "All Projects", active: true },
  // { label: "Floral & Botanical" },
  // { label: "Abstract Geometry" },
  // { label: "Commercial Spaces" },
  // { label: "Residential" },
];

export const artworks: Artwork[] = [
  {
    title: "Enchanted Garden",
    meta: "Residential · Mumbai",
    gradient:
      "radial-gradient(circle at 22% 28%, rgba(255,196,111,0.85), transparent 24%), radial-gradient(circle at 70% 30%, rgba(219,90,42,0.9), transparent 23%), radial-gradient(circle at 35% 55%, rgba(245,148,96,0.9), transparent 24%), linear-gradient(150deg, #0c3b43, #184d4f 45%, #275048)",
  },
  {
    title: "Urban Jungle",
    meta: "Commercial · Vegan Cafe",
    gradient:
      "radial-gradient(circle at 20% 42%, rgba(198,239,206,0.45), transparent 25%), radial-gradient(circle at 70% 10%, rgba(196,241,211,0.35), transparent 24%), linear-gradient(160deg, #1a4f43, #2c6b5d 42%, #234c3f)",
    tall: true,
  },
  {
    title: "Golden Petals",
    meta: "Art Gallery · Metallic",
    gradient:
      "radial-gradient(circle at 62% 45%, rgba(190,132,44,0.75), transparent 22%), radial-gradient(circle at 52% 52%, rgba(151,104,180,0.6), transparent 26%), linear-gradient(140deg, #f1f1f1, #ececec 55%, #f8f8f8)",
  },
  {
    title: "Lavender Dreams",
    meta: "Master Bedroom · Minimalist",
    gradient:
      "radial-gradient(circle at 24% 30%, rgba(174,141,224,0.6), transparent 35%), linear-gradient(150deg, #f1eaf8, #cdbce9 45%, #dfd5f3)",
  },
  {
    title: "Midnight Flora",
    meta: "Gallery · Texture Study",
    gradient:
      "radial-gradient(circle at 48% 28%, rgba(245,217,228,0.75), transparent 28%), radial-gradient(circle at 58% 30%, rgba(147,134,197,0.48), transparent 32%), linear-gradient(150deg, #082033, #0e3043 48%, #13334a)",
  },
  {
    title: "Serene Sanctuary",
    meta: "Wellness Center · Watercolor",
    gradient:
      "radial-gradient(circle at 62% 37%, rgba(177,223,218,0.72), transparent 34%), radial-gradient(circle at 65% 72%, rgba(189,213,236,0.8), transparent 36%), linear-gradient(160deg, #efece0, #d9eadf 44%, #cdd9eb)",
    tall: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The mural Vaishali created for our cafe has become the most photographed spot in the building. Her attention to detail is incredible.",
    name: "Ananya R.",
    role: "Cafe Owner",
  },
  {
    quote:
      "Working with Vaishali was a dream. She understood exactly the serene vibe I wanted for my daughter's room and delivered beyond expectations.",
    name: "Vikram S.",
    role: "Residential Client",
  },
];
