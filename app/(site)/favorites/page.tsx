import type { Metadata } from "next";
import Image from "next/image";
import MaxWidthWrapper from "@/components/layout/MaxWidthWrapper";
import PageTransition from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: "Favorites",
  description: "A collection of things I love.",
  alternates: { canonical: "/favorites" },
  openGraph: { url: "/favorites" },
};

const games = [
  {
    src: "/images/favorites/dying.webp",
    alt: "Dying Light",
    className: "w-28 md:w-36 dark:hue-rotate-180 dark:invert",
  },
  {
    src: "/images/favorites/ori.webp",
    alt: "Ori and the Will of the Wisps",
    className:
      "w-36 drop-shadow-[0_0_2px_#071733] md:w-44 dark:drop-shadow-none",
  },
  {
    src: "/images/favorites/roblox.webp",
    alt: "Roblox",
    className: "w-28 scale-125 md:w-36 dark:invert",
  },
];

export default function FavoritesPage() {
  return (
    <PageTransition>
      <main id="main-content">
        <MaxWidthWrapper className="space-y-6.5 pt-28 pb-10">
          <div className="space-y-4">
            <h1 className="text-[28px] font-[490] tracking-[-2px]">
              Favorites
            </h1>
            <p className="text-sm md:text-base">
              A few games and artists I love.
            </p>
          </div>
          <section className="space-y-5">
            <h2 className="text-[21.5px] font-[640] tracking-tighter">Games</h2>
            <ul className="flex flex-wrap items-center gap-6">
              {games.map((game) => (
                <li key={game.src} className="h-20 overflow-hidden md:h-28">
                  <Image
                    src={game.src}
                    alt={game.alt}
                    width={176}
                    height={112}
                    className={`h-full object-contain ${game.className}`}
                  />
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-5">
            <h2 className="text-[21.5px] font-[640] tracking-tighter">
              Artists
            </h2>
            <div className="flex items-start gap-4">
              <Image
                src="/images/favorites/jahseh.webp"
                alt=""
                width={144}
                height={96}
                className="size-20 shrink-0 rounded-md object-cover md:size-24"
              />
              <div className="min-w-0 space-y-1">
                <h3 className="font-semibold">XXXTENTACION</h3>
                <p className="text-muted-foreground text-xs font-[380] md:text-sm">
                  Jahseh Onfroy was an American artist whose music blended rap,
                  rock, and R&amp;B.
                </p>
              </div>
            </div>
          </section>
        </MaxWidthWrapper>
      </main>
    </PageTransition>
  );
}
