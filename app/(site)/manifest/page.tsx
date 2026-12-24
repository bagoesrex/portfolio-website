import type { Metadata } from "next";
import MaxWidthWrapper from "@/components/layout/MaxWidthWrapper";
import PageTransition from "@/components/layout/PageTransition";
import BucketList from "@/components/manifest/BucketList";
import { LAYOUT } from "@/config/layout";
import { BUCKET_LIST, LEARNING_GOALS } from "@/data/manifest";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Manifest",
  description: "Things I want to do and skills I’m working on.",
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
            <p className="text-sm md:text-base">{metadata.description}</p>
          </div>
          <BucketList items={BUCKET_LIST} />
          <section className="space-y-5">
            <h2 className="text-[21.5px] font-[640] tracking-tighter">
              Learning Goals
            </h2>
            <ul className="space-y-5">
              {LEARNING_GOALS.map(
                ({ title, description, icon: Icon, iconClassName }) => (
                  <li key={title} className="flex items-start gap-3">
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 size-10 shrink-0 rounded-lg bg-current/10 dark:bg-current/15",
                        iconClassName,
                      )}
                    />
                    <div className="min-w-0 space-y-1 wrap-anywhere">
                      <h3 className="font-semibold">{title}</h3>
                      <p className="text-muted-foreground text-xs font-[380] md:text-sm">
                        {description}
                      </p>
                    </div>
                  </li>
                ),
              )}
            </ul>
          </section>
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
