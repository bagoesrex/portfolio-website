import { PROJECT_VARIANT_STYLES } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  headingAs?: "h2" | "h3";
}

export default function ProjectCard({
  project,
  priority = false,
  headingAs = "h3",
}: ProjectCardProps) {
  const Heading = headingAs;
  const variantStyles = PROJECT_VARIANT_STYLES[project.variant];

  return (
    <article className="group">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-visible:ring-ring flex gap-4 rounded-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <div className={cn("size-fit rounded-md p-3", variantStyles.iconBg)}>
          <div className="relative h-9.25 min-w-9.25">
            <Image
              src={project.coverImage}
              alt={`${project.title} Image`}
              fill
              priority={priority}
              sizes="37px"
              className="pointer-events-none object-contain drop-shadow-xs transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>
        <div className="space-y-3">
          <header className="space-y-2">
            <div className="-space-y-px">
              <Heading className="font-semibold underline decoration-transparent decoration-[1.75px] transition-[text-decoration-color] duration-200 ease-out group-hover:decoration-current">
                {project.title}
              </Heading>
              <p className="line-clamp-2 text-xs font-[380] md:text-sm">
                {project.description}
              </p>
            </div>
            <p className="text-muted-foreground line-clamp-2 text-xs font-[360] md:text-sm">
              {project.longDescription}
            </p>
          </header>
        </div>
      </a>
    </article>
  );
}
