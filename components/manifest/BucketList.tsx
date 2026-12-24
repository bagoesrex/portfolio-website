import { Check } from "lucide-react";
import Image from "next/image";
import type { BucketItem } from "@/data/manifest";

const month = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function BucketList({
  items,
}: {
  items: readonly BucketItem[];
}) {
  const completed = items.filter((item) => item.doneAt).length;

  return (
    <section className="rounded-[14px] bg-linear-125 from-[#65bea8] via-[#8a9ce5] to-[#ec9c87] p-1 dark:from-[#408d7b] dark:via-[#697ac2] dark:to-[#c97a68]">
      <div className="bg-background rounded-lg px-3 pt-4 pb-1.5 md:px-5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[21.5px] font-[640] tracking-tighter">
            Bucket List
          </h2>
          {items.length > 0 && (
            <div className="flex grow items-center justify-end gap-2 text-xs whitespace-nowrap tabular-nums md:gap-3 md:text-sm">
              <progress
                aria-label="Bucket list completion"
                value={completed}
                max={items.length}
                className="bg-border [&::-moz-progress-bar]:bg-foreground [&::-webkit-progress-bar]:bg-border [&::-webkit-progress-value]:bg-foreground h-1.5 min-w-14 flex-1 appearance-none overflow-hidden rounded-full min-[360px]:max-w-14 md:max-w-27.5 [&::-webkit-progress-value]:rounded-full"
              />
              {completed} of {items.length} done
            </div>
          )}
        </div>
        {items.length === 0 ? (
          <p className="pb-3 text-sm">No goals yet.</p>
        ) : (
          <ul className="divide-y divide-dotted text-sm md:text-base">
            {items.map(({ title, doneAt, image }) => (
              <li
                key={title}
                className="flex min-h-13.5 items-center gap-3 py-3"
              >
                {doneAt ? (
                  <Check
                    aria-hidden="true"
                    strokeWidth={3}
                    className="bg-foreground text-background size-4 shrink-0 rounded-full p-0.5"
                  />
                ) : (
                  <span className="size-4 shrink-0 rounded-full border border-current">
                    <span className="sr-only">Not done</span>
                  </span>
                )}
                <div className="wrap-anywhere">
                  {doneAt ? <s>{title}</s> : title}
                  {doneAt && (
                    <time
                      dateTime={doneAt}
                      className="text-muted-foreground mt-0.5 block text-xs md:text-sm"
                    >
                      Done {month.format(new Date(`${doneAt}-01T00:00:00Z`))}
                    </time>
                  )}
                </div>
                {image && (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={48}
                    height={48}
                    className="ml-auto size-10 shrink-0 rounded-md object-cover md:size-12"
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
