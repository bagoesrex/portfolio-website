import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiSpotify } from "react-icons/si";
import { getRecentFavorite } from "@/lib/statsfm/get-recent-favorite";
import MarqueeText from "./MarqueeText";

export default async function RecentFavoriteCard() {
  const { track, profileUrl } = await getRecentFavorite();
  const href = track?.spotifyUrl ?? profileUrl;

  return (
    <div className="group/card relative flex min-h-35 flex-col gap-2.5 overflow-hidden rounded-xl border border-gray-200 bg-white p-4.5">
      <div className="flex items-center justify-between gap-1 text-green-500">
        <p className="text-xs font-semibold text-green-700 uppercase">
          recent favorite
        </p>
        <SiSpotify aria-hidden="true" size={19} />
      </div>
      {track ? (
        <div className="min-w-0">
          <div className="pr-8">
            <MarqueeText
              text={track.artist}
              className="text-[14.5px] font-semibold"
            />
            <p className="truncate text-[11px]" title={track.name}>
              {track.name}
            </p>
          </div>
          <p className="-mt-0.5 text-[10px] text-gray-500">
            Top track · Last 4 weeks
          </p>
        </div>
      ) : (
        <p className="max-w-36 text-xs leading-5 text-gray-500">
          Listening data is unavailable.
        </p>
      )}
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            track?.spotifyUrl
              ? `View track: ${track.name} by ${track.artist} on Spotify`
              : "View profile on stats.fm"
          }
          className="group/link focus-visible:ring-ring relative z-10 mt-auto flex w-fit items-center gap-1.5 rounded-xs font-semibold text-green-700 focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="text-[10.5px] group-hover/link:underline">
            {track?.spotifyUrl ? "View track" : "View profile"}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/link:translate-none"
          >
            <ArrowUpRight size={9} />
          </span>
        </a>
      )}
      <div className="pointer-events-none absolute right-0 bottom-0 size-24 translate-x-8 translate-y-1/2 overflow-hidden rounded-full bg-black motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:translate-x-6 md:size-30 md:translate-x-9">
        <div className="flex size-full items-center justify-center">
          <div className="relative size-14.5 overflow-hidden rounded-full">
            <Image
              src={track?.imageUrl ?? "/images/placeholder.svg"}
              alt={track?.imageUrl ? `${track.name} artwork` : ""}
              fill
              sizes="58px"
              draggable={false}
              className="pointer-events-none object-cover select-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
