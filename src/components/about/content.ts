import type { AboutNavItem, MoodCard, ProcessStep, WhyChooseItem } from "./types";

export const aboutNavItems: AboutNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Murals", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const moodCards: MoodCard[] = [
  {
    title: "Color selection arc",
    gradient:
      "linear-gradient(140deg, #3c6f79, #f0cd79 45%, #8fb3a3)",
  },
  {
    title: "Texture inspiration",
    gradient:
      "linear-gradient(135deg, #edd7b4, #bb9d7b 45%, #f4e8ce)",
  },
  {
    title: "Initial sketches",
    gradient:
      "linear-gradient(135deg, #b1dbdc, #f8d5b0 52%, #d39a7f)",
  },
  {
    title: "Final palette",
    gradient:
      "linear-gradient(130deg, #ccddcd, #90aab0 48%, #4d6f86)",
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Conceptualization",
    description:
      "We begin by discussing your vision and the story you want your wall to tell, creating custom sketches that fit your environment.",
  },
  {
    title: "Vibrant Execution",
    description:
      "Using bright, lasting pigments and professional-grade paints, the design is meticulously applied with attention to every fine detail.",
  },
  {
    title: "Quality Finish",
    description:
      "A protective layer is applied to ensure the colors remain vivid and the art stays durable for years to come.",
  },
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    title: "Unique Designs",
    description:
      "No templates or copies. Every mural is one-of-a-kind creation tailored specifically to your personality and space requirements.",
  },
  {
    title: "Lasting Colors",
    description:
      "I source only premium, UV-resistant paints that ensure your mural stays as vibrant as the day it was finished for years.",
  },
  {
    title: "Friendly Process",
    description:
      "Art should be joyful. I maintain open communication, cleanliness, and a collaborative spirit from start to finish.",
  },
];
