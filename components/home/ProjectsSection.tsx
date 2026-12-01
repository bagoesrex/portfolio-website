import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import MaxWidthWrapper from "../layout/MaxWidthWrapper";
import { cn } from "@/lib/utils";
import { LAYOUT } from "@/config/layout";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function ProjectsSection() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <section id="projects">
      <MaxWidthWrapper className="space-y-6 pt-10 pb-10">
        <div className="flex items-center justify-between">
          <h2 className="text-[21.5px] font-[640] tracking-tighter">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "group inline-flex items-center gap-1.5 text-xs md:text-sm",
            )}
          >
            <span>All projects</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </Link>
        </div>
        <div className="space-y-5.5">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} headingAs="h3" />
          ))}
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
