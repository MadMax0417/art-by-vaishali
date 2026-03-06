import type { ConnectCard, ContactNavItem } from "./types";

export const contactNavItems: ContactNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const connectCards: ConnectCard[] = [
  {
    title: "Follow on Instagram",
    subtitle: "@vaishali_art_studio",
    icon: "ig",
    href: "#",
  },
  {
    title: "Message on WhatsApp",
    subtitle: "Quick response for inquiries",
    icon: "wa",
    href: "#",
  },
];
