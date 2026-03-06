export type NavItem = {
  label: string;
  href: string;
};

export type HeroContent = {
  badge: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  imageAlt: string;
};

export type Project = {
  category: string;
  title: string;
  gradient: string;
};

export type FooterLinkGroup = {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
};
