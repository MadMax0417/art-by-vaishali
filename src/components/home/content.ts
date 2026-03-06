import type { FooterLinkGroup, HeroContent, NavItem, Project } from "./types";

export const navItems: NavItem[] = [
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "/contact" },
];

export const heroContent: HeroContent = {
  badge: "Bespoke Wall Artistry",
  titleTop: "Bringing walls to",
  titleAccent: "life with art!",
  description:
    "Turning empty walls into vibrant expressions of personality. Specializing in bespoke wall murals that tell your unique story through artistic strokes.",
  primaryCta: "View Gallery",
  secondaryCta: "Learn Process",
  imageAlt: "Decorative wall mural in a stylish living room",
};

export const projects: Project[] = [
  {
    category: "Residential",
    title: "Floral Sanctuary",
    gradient:
      "radial-gradient(circle at 20% 25%, rgba(255,209,187,0.45), transparent 35%), radial-gradient(circle at 75% 18%, rgba(228,128,108,0.48), transparent 42%), linear-gradient(135deg, #335b57, #3f6777 55%, #705569)",
  },
  {
    category: "Commercial",
    title: "Ethereal Branches",
    gradient:
      "radial-gradient(circle at 60% 20%, rgba(255,211,128,0.2), transparent 40%), linear-gradient(150deg, #042540 20%, #0a4259 65%, #1f4054)",
  },
  {
    category: "Boutique",
    title: "Nature's Whisper",
    gradient:
      "radial-gradient(circle at 80% 15%, rgba(195,226,238,0.45), transparent 40%), linear-gradient(135deg, #f4f3f0, #dce4e9 70%, #e9ece6)",
  },
];

export const footerGroups: FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Portfolio", href: "/gallery" },
      { label: "Service Packages", href: "#" },
      { label: "Design Process", href: "#process" },
      { label: "FAQs", href: "#" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Studio 42, Art District", href: "#" },
      { label: "+1 (555) 000-0000", href: "tel:+15550000000" },
    ],
  },
];
