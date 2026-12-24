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
    className: "w-25 dark:hue-rotate-180 dark:invert",
  },
  {
    src: "/images/favorites/roblox.webp",
    alt: "Roblox",
    className: "w-25 dark:invert",
  },
  {
    src: "/images/favorites/ori.webp",
    alt: "Ori and the Will of the Wisps",
    className: "w-25 scale-100 dark:drop-shadow-none",
  },
];

const artists = [
  {
    name: "XXXTENTACION",
    src: "/images/favorites/jahseh.webp",
    className: "object-cover",
    description:
      "Jahseh Onfroy was an American artist whose music blended rap, rock, and R&B.",
  },
  {
    name: "Tatsuki Fujimoto",
    src: "/images/favorites/tatsumaki.webp",
    className: "bg-white object-contain",
    description:
      "Tatsuki Fujimoto is a Japanese manga artist who created Chainsaw Man, Look Back, and Goodbye, Eri.",
  },
  {
    name: "Kenshi Yonezu",
    src: "/images/favorites/kenshi.webp",
    className: "object-cover",
    description:
      "Kenshi Yonezu is a Japanese singer-songwriter known for “Lemon” and “KICK BACK,” the opening theme for Chainsaw Man.",
  },
];

export default function FavoritesPage() {
  return (
    <PageTransition>
      <main id="main-content" className="min-h-[105vh]">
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
            <ul className="flex flex-wrap items-center gap-2">
              {games.map((game) => (
                <li key={game.src} className="h-20 overflow-hidden">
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
            <ul className="space-y-5">
              {artists.map((artist) => (
                <li key={artist.src} className="flex items-start gap-4">
                  <Image
                    src={artist.src}
                    alt=""
                    width={144}
                    height={96}
                    className={`size-20 shrink-0 rounded-md md:size-24 ${artist.className}`}
                  />
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-semibold">{artist.name}</h3>
                    <p className="text-muted-foreground text-xs font-[380] md:text-sm">
                      {artist.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </MaxWidthWrapper>
      </main>
    </PageTransition>
  );
}
