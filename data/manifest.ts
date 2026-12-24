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
