import type { Metadata } from "next";
import Image from "next/image";
import MaxWidthWrapper from "@/components/layout/MaxWidthWrapper";
import PageTransition from "@/components/layout/PageTransition";
import { LAYOUT } from "@/config/layout";
import { PHOTOS } from "@/data/photos";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Photos",
  description: "A few moments from Bagus Rahmawan’s camera roll.",
  alternates: { canonical: "https://bagoesrex.com/photos" },
  openGraph: { url: "https://bagoesrex.com/photos" },
};

export default function PhotosPage() {
  return (
    <PageTransition>
      <main id="main-content">
        <MaxWidthWrapper className="space-y-6.5 pt-28 pb-10">
          <div className="space-y-4">
            <h1 className="text-[28px] font-[490] tracking-[-2px]">Photos</h1>
            <p className="text-sm md:text-base">
              A few moments from my camera roll.
            </p>
          </div>
          <ul className="columns-1 gap-3 min-[480px]:columns-2">
            {PHOTOS.map(({ src, alt }, index) => (
              <li key={src.src} className="mb-3 break-inside-avoid">
                <Image
                  src={src}
                  alt={alt}
                  sizes="(min-width: 670px) 315px, (min-width: 480px) calc(50vw - 20px), calc(100vw - 28px)"
                  loading={index === 0 ? "eager" : "lazy"}
                  placeholder="blur"
                  className="block h-auto w-full rounded-xl"
                />
              </li>
            ))}
          </ul>
        </MaxWidthWrapper>
        <hr
          className={cn(
            "mx-auto w-[93%] border-t-2 border-dotted border-gray-200",
            LAYOUT.container,
          )}
        />
      </main>
    </PageTransition>
  );
}
