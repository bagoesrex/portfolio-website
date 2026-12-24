import type { Metadata } from "next";
import MaxWidthWrapper from "@/components/layout/MaxWidthWrapper";
import PageTransition from "@/components/layout/PageTransition";
import BucketList from "@/components/manifest/BucketList";
import { LAYOUT } from "@/config/layout";
import { BUCKET_LIST } from "@/data/manifest";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Manifest",
  description: "The principles I live by.",
  alternates: { canonical: "/manifest" },
  openGraph: { url: "/manifest" },
};

export default function ManifestPage() {
  return (
    <PageTransition>
      <main id="main-content" className="min-h-[105vh]">
        <MaxWidthWrapper className="space-y-6.5 pt-28 pb-10">
          <div className="space-y-4">
            <h1 className="text-[28px] font-[490] tracking-[-2px]">Manifest</h1>
            <p className="text-sm md:text-base">
              Things I want to do and skills I’m working on.
            </p>
          </div>
          <BucketList items={BUCKET_LIST} />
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
