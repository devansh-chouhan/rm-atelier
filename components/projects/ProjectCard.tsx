import Link from "next/link";
import Image from "next/image";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  layoutVariant: "wide-left" | "tall-right" | "tall-left" | "wide-right" | "full-feature";
}

export function ProjectCard({ project, layoutVariant }: ProjectCardProps) {
  const gridSpan =
    layoutVariant === "wide-left"
      ? "lg:col-span-7"
      : layoutVariant === "tall-right"
        ? "lg:col-span-4 lg:col-start-9 lg:mt-20"
        : layoutVariant === "tall-left"
          ? "lg:col-span-5"
          : layoutVariant === "wide-right"
            ? "lg:col-span-6 lg:col-start-7 lg:mt-14"
            : "lg:col-span-10 lg:col-start-2";

  const aspectClass =
    layoutVariant === "wide-left" || layoutVariant === "wide-right"
      ? "aspect-[16/10]"
      : layoutVariant === "full-feature"
        ? "aspect-[16/9]"
        : "aspect-[3/4]";

  const sizes =
    layoutVariant === "full-feature"
      ? "(max-width: 1024px) 100vw, 80vw"
      : layoutVariant === "tall-right"
        ? "(max-width: 1024px) 100vw, 34vw"
        : "(max-width: 1024px) 100vw, 54vw";

  return (
    <article className={cn("project-card-item group", gridSpan)}>
      <Link
        href={`/collection/${project.slug}`}
        data-cursor="view"
        className="block space-y-5"
      >
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#EBE6DC]",
            aspectClass
          )}
        >
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-col justify-between gap-2 border-b border-[#D7D0C5] pb-4 sm:flex-row sm:items-baseline">
          <div>
            <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              {project.number} · {project.category}
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-light text-[#252521] transition-colors group-hover:text-[#51463C]">
              {project.title}
            </h2>
          </div>
          <p className="font-technical text-xs text-[#51463C]">
            {project.location} · {project.year}
          </p>
        </div>

        <p className="max-w-lg text-sm leading-relaxed text-[#51463C]">
          {project.shortDescription}
        </p>
      </Link>
    </article>
  );
}
