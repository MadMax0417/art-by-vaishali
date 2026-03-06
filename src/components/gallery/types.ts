export type GalleryNavItem = {
  label: string;
  href: string;
};

export type GalleryCategory = {
  label: string;
  active?: boolean;
};

export type Artwork = {
  title: string;
  meta: string;
  gradient: string;
  tall?: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};
