import type { IconType } from "react-icons";
import { SiGo, SiRust } from "react-icons/si";

export interface BucketItem {
  title: string;
  doneAt?: string; // YYYY-MM
  image?: { src: string; alt: string };
}

export const BUCKET_LIST: readonly BucketItem[] = [
  {
    title: "Photograph the coast at sunrise",
    doneAt: "2025-01",
    image: {
      src: "/images/photos/4.webp",
      alt: "Clear water along a rocky coast",
    },
  },
  { title: "Take an overnight train across Java" },
  { title: "Publish my first portfolio", doneAt: "2025-06" },
  { title: "Run a half marathon" },
  { title: "Make a photo book for my friends" },
];

export const LEARNING_GOALS: readonly {
  title: string;
  description: string;
  icon: IconType;
  iconClassName: string;
}[] = [
  {
    title: "Learn Rust",
    description: "Build a command-line tool to organize my photos.",
    icon: SiRust,
    iconClassName: "size-6 text-[#af471e] dark:text-[#ffa17c]",
  },
  {
    title: "Learn Go",
    description: "Write a small API for my portfolio.",
    icon: SiGo,
    iconClassName: "size-7.5 text-[#067c94] dark:text-[#62d7e8]",
  },
];
