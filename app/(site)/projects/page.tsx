import type { Metadata } from "next";
import MaxWidthWrapper from "@/components/layout/MaxWidthWrapper";
import PageTransition from "@/components/layout/PageTransition";
import ProjectCard from "@/components/projects/ProjectCard";
import { LAYOUT } from "@/config/layout";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects built by Bagus Rahmawan (BagoesRex) — web apps and open source work using Next.js and modern frontend technologies.",
  alternates: { canonical: "https://bagoesrex.com/projects" },
  openGraph: { url: "https://bagoesrex.com/projects" },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <main id="main-content">
        <MaxWidthWrapper className="space-y-6.5 pt-28 pb-10">
          <div className="space-y-4">
            <h1 className="text-[28px] font-[490] tracking-[-2px]">Projects</h1>
            <p className="text-sm md:text-base">
              Here are some of the projects I&apos;ve worked on. Each project
              represents a unique challenge and learning experience.
            </p>
          </div>
          <div className="space-y-5.5">
            {PROJECTS.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                priority={i < 2}
                headingAs="h2"
              />
            ))}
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
