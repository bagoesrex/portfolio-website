import type { IconType } from "react-icons";
import { SiRust } from "react-icons/si";
import { TbInfinity } from "react-icons/tb";

export interface BucketItem {
  title: string;
  doneAt?: string; // YYYY-MM
  image?: { src: string; alt: string };
}

export const BUCKET_LIST: readonly BucketItem[] = [
  { title: "Buy a high-end gaming PC" },
  { title: "Buy a DJI Osmo 3" },
  { title: "Get a PR merged into a major open-source project" },
  { title: "Attend a tech conference" },
  { title: "Earn $1,000", doneAt: "2024-01" },
  { title: "Launch a product used by 1,000+ people" },
  { title: "Get 100+ GitHub stars on my own open-source project" },
  {
    title: "Buy a laptop with an RTX-series GPU",
    doneAt: "2026-08",
  },
  { title: "Buy an M4 MacBook Air" },
  { title: "Travel solo to several cities outside Java" },
];

export const LEARNING_GOALS: readonly {
  title: string;
  description: string;
  icon: IconType;
  iconClassName: string;
}[] = [
  {
    title: "Learn Rust",
    description: "Dive into systems programming.",
    icon: SiRust,
    iconClassName: "p-2 text-[#af471e] dark:text-[#ffa17c]",
  },
  {
    title: "Learn DevOps",
    description: "Automate testing and deployment with CI/CD.",
    icon: TbInfinity,
    iconClassName: "p-1.5 text-blue-700 dark:text-blue-300",
  },
];
