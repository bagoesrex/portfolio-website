import type { Metadata } from "next";
import MaxWidthWrapper from "@/components/layout/MaxWidthWrapper";
import PageTransition from "@/components/layout/PageTransition";
import ToolGrid from "@/components/uses/ToolGrid";
import { LAYOUT } from "@/config/layout";
import { TOOLS } from "@/data/tools";
import { cn } from "@/lib/utils";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "Tools, software, and apps Bagus Rahmawan (BagoesRex) uses daily for development and productivity.",
  alternates: { canonical: "https://bagoesrex.com/uses" },
  openGraph: { url: "https://bagoesrex.com/uses" },
};

export default function UsesPage() {
  return (
    <PageTransition>
      <main id="main-content">
        <MaxWidthWrapper className="space-y-6.5 pt-28 pb-20">
          <div className="space-y-4">
            <h1 className="text-[28px] font-[490] tracking-[-2px]">
              What do I use?
            </h1>
            <p className="text-sm md:text-base">
              Here are the tools, software, and apps I use on a daily basis.
            </p>
          </div>
          <div className="space-y-5">
            <h2 className="text-[21.5px] font-[640] tracking-tighter">
              Everyday
            </h2>
            <div className="grid grid-cols-2 border-t border-l border-gray-300 text-center md:grid-cols-3">
              {TOOLS.everyday.map((tool, i) => (
                <div
                  key={tool.name}
                  className="flex min-h-40 flex-col items-center gap-2 border-r border-b border-gray-300 px-4 py-5"
                >
                  <div className="relative size-20">
                    <Image
                      src={tool.icon}
                      alt={`${tool.name} Image`}
                      fill
                      priority={i < 3}
                      sizes="80px"
                      draggable={false}
                      className={cn(
                        "pointer-events-none object-contain drop-shadow-[0_0_5.5px_rgba(0,0,0,0.21)] select-none",
                        tool.className,
                      )}
                    />
                  </div>
                  <div>
                    <h3 className="text-md font-semibold capitalize">
                      {tool.type}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-5 font-[380] md:text-sm">
                      {tool.name}
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {tool.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="bg-primary/5 size-fit rounded-4xl px-2.5 py-0.5 text-[10px] md:text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <h2 className="text-[21.5px] font-[640] tracking-tighter">
              Software
            </h2>
            <ToolGrid tools={TOOLS.software} />
          </div>
          <div id="coding" className="scroll-mt-24 space-y-5">
            <h2 className="text-[21.5px] font-[640] tracking-tighter">
              Coding
            </h2>
            <ToolGrid tools={TOOLS.coding} />
          </div>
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
