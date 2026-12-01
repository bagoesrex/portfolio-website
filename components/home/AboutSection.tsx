import { Suspense } from "react";
import { LAYOUT } from "@/config/layout";
import { cn } from "@/lib/utils";
import { getTopTrack } from "@/api/lastfm";
import MaxWidthWrapper from "../layout/MaxWidthWrapper";
import Image from "next/image";
import { SiSpotify } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import MarqueeText from "./MarqueeText";

const TOOL_ITEMS = [
  {
    icon: "/icons/home/tools/typescript.svg",
    label: "TypeScript",
  },
  {
    icon: "/icons/home/tools/nextjs.svg",
    label: "Next.js",
  },
  {
    icon: "/icons/home/tools/bun.svg",
    label: "Bun",
  },
  {
    icon: "/icons/home/tools/claude.svg",
    label: "Claude",
  },
  // {
  //   icon: "/icons/home/tools/codex.svg",
  //   label: "Codex",
  // },
  {
    icon: "/icons/home/tools/vscode.svg",
    label: "VSCode",
  },
];

async function loadRecentFavorite() {
  try {
    return await getTopTrack("7day");
  } catch {
    return null;
  }
}

function RecentFavoriteFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading recent favorite track"
      className="flex flex-1 flex-col gap-2.5"
    >
      <div className="min-w-0 space-y-1.5 pr-8">
        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-32 animate-pulse rounded bg-gray-100" />
        <div className="h-2.5 w-20 animate-pulse rounded bg-gray-100" />
      </div>
      <div className="mt-auto h-3 w-16 animate-pulse rounded bg-gray-100" />
      <div className="absolute -right-9 -bottom-13 z-10 size-30 rounded-full bg-black" />
    </div>
  );
}

async function RecentFavoriteCard() {
  const recentFavorite = await loadRecentFavorite();

  return (
    <>
      {recentFavorite ? (
        <>
          <div className="min-w-0 pr-8">
            <MarqueeText
              text={recentFavorite.artist}
              className="text-[14.5px] font-semibold"
            />
            <p className="truncate text-[11px]">{recentFavorite.name}</p>
            <p className="-mt-0.5 text-[10px] text-gray-500">
              {recentFavorite.playcount}{" "}
              {recentFavorite.playcount === 1 ? "play" : "plays"} this week
            </p>
          </div>
          <a
            href={recentFavorite.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${recentFavorite.name} by ${recentFavorite.artist} on Last.fm`}
            className="group/link focus-visible:ring-ring mt-auto flex w-fit items-center gap-1.5 rounded-xs font-semibold text-green-500 focus-visible:ring-2 focus-visible:outline-none"
          >
            <span className="text-[10.5px] group-hover/link:underline">
              View track
            </span>
            <span
              aria-hidden="true"
              className="inline-flex transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/link:translate-none"
            >
              <ArrowUpRight size={9} />
            </span>
          </a>
        </>
      ) : (
        <p className="max-w-36 text-xs leading-5 text-gray-500">
          Weekly listening data is unavailable.
        </p>
      )}
      <div className="absolute right-0 bottom-0 z-10 size-30 translate-x-9 translate-y-13 overflow-hidden rounded-full bg-black transition-transform duration-500 group-hover/card:translate-x-6.5 group-hover/card:translate-y-6.5 motion-reduce:transition-none motion-reduce:group-hover/card:translate-x-9 motion-reduce:group-hover/card:translate-y-13">
        <div className="flex size-full items-center justify-center">
          <div className="relative size-14.5 overflow-hidden rounded-full">
            <Image
              src={recentFavorite?.imageUrl ?? "/images/placeholder.svg"}
              alt={
                recentFavorite?.imageUrl ? `${recentFavorite.name} artwork` : ""
              }
              fill
              sizes="58px"
              draggable={false}
              className="pointer-events-none object-cover select-none"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default function AboutSection() {
  return (
    <section id="about">
      <MaxWidthWrapper className="space-y-5 pt-10 pb-5">
        <div className="space-y-1">
          <h2 className="text-[21.5px] font-[640] tracking-tighter">About</h2>
          <p className="text-sm md:text-base">
            Crafting purposeful digital experiences centered on clarity,
            performance, and real-world usefulness.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3">
          <div className="relative flex min-h-35 flex-col justify-between rounded-xl bg-blue-200 p-4.5">
            <div className="h-1 w-17 rounded-md bg-white/45"></div>
            <div className="size-fit self-end rounded-full bg-yellow-400 px-2 py-1">
              <p className="text-xs">About me</p>
            </div>
          </div>
          <div className="relative flex min-h-35 flex-col justify-between rounded-xl bg-pink-200 p-4.5">
            <p className="text-sm font-bold">Full Stack Developer</p>
            <p className="text-xs uppercase">current role</p>
            <div className="absolute right-3 bottom-3.5">
              <div className="relative size-7 overflow-hidden rounded-full">
                <Image
                  src="/images/about/me.webp"
                  alt="Me"
                  fill
                  sizes="28px"
                  draggable={false}
                  className="pointer-events-none object-cover select-none"
                />
              </div>
            </div>
          </div>
          <div className="relative col-span-2 h-full min-h-45 overflow-hidden rounded-xl border border-gray-200 md:col-span-1 md:row-span-2">
            <Image
              src="/images/about/ranpo.webp"
              alt="Ranpo"
              fill
              sizes="(min-width: 768px) 220px, 100vw"
              priority
              draggable={false}
              className="pointer-events-none scale-x-[-1] object-cover select-none md:mt-3 md:scale-x-[-1.3] md:scale-y-[1.3]"
            />
          </div>
          <div className="flex min-h-35 flex-col justify-between rounded-xl bg-emerald-400 p-4.5 text-white">
            <p className="font-architects-daughter text-[16px] font-bold tracking-[1.3px]">
              Welcome to my corner on the internet :)
            </p>
            <Link
              className="group/link flex w-fit items-center gap-1.5 rounded-xs font-semibold focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              href="/about"
            >
              <span className="text-[10.5px] group-hover/link:underline">
                My journey
              </span>
              <span
                aria-hidden="true"
                className="inline-flex transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/link:translate-none"
              >
                <ArrowUpRight size={9} />
              </span>
            </Link>
          </div>
          <div className="group/card relative flex min-h-35 flex-col gap-2.5 overflow-hidden rounded-xl border border-gray-200 bg-white p-4.5">
            <div className="flex items-center justify-between text-green-500">
              <p className="text-xs font-semibold uppercase">recent favorite</p>
              <span>
                <span className="sr-only">Spotify</span>
                <SiSpotify aria-hidden="true" size={19} />
              </span>
            </div>
            <Suspense fallback={<RecentFavoriteFallback />}>
              <RecentFavoriteCard />
            </Suspense>
          </div>
          <div className="col-span-2 flex min-h-35 flex-col gap-3 rounded-xl bg-yellow-200 p-4.5 md:col-span-1">
            <p className="text-sm leading-snug font-bold">
              Thoughts, experiments, and things I learn along the way.
            </p>
            <p className="line-clamp-2 text-xs leading-5">
              A small collection of notes about development, design, and ideas
              worth remembering.
            </p>
            <span className="mt-auto text-[10.5px] font-bold text-black/65">
              Logs — coming soon
            </span>
          </div>
          <div className="col-span-2 flex min-h-35 flex-col gap-3 rounded-xl bg-mauve-600 p-4.5">
            <p className="text-sm font-semibold text-white">
              Constantly Learning
            </p>
            <p className="line-clamp-3 text-xs leading-5 text-white/78">
              Always learning, experimenting, and finding better ways to build,
              while sharpening my skills with TypeScript and exploring tools
              that help me create better products.
            </p>
            <div className="mt-auto flex items-end justify-between gap-2">
              <p className="text-[10.5px] font-medium tracking-wider text-white/78 uppercase">
                my primary tools
              </p>
              <ul className="dock" aria-label="My primary tools">
                {TOOL_ITEMS.map(({ icon, label }, i) => (
                  <li key={i} className="dock-item">
                    <Link
                      href="/uses#coding"
                      aria-label={`${label} — view in Uses`}
                      className="dock-btn"
                    >
                      <span className="dock-label" role="tooltip">
                        {label}
                      </span>
                      <span className="dock-tile">
                        <span className="relative size-3.5">
                          <Image
                            src={icon}
                            alt=""
                            fill
                            sizes="14px"
                            draggable={false}
                            className="pointer-events-none object-contain drop-shadow-xs select-none"
                          />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
      <hr
        className={cn(
          "mx-auto w-[93%] border-t-2 border-dotted border-gray-200",
          LAYOUT.container,
        )}
      />
    </section>
  );
}
