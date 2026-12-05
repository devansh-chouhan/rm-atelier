"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectCard } from "./ProjectCard";
import { useGSAPContext, prefersReducedMotion } from "@/hooks/useGSAP";

const LAYOUT_RHYTHM: Array<
  "wide-left" | "tall-right" | "tall-left" | "wide-right" | "full-feature"
> = ["wide-left", "tall-right", "tall-left", "wide-right", "full-feature"];

export function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter(
      (project) =>
        project.category === activeCategory ||
        project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  useGSAPContext(
    gridRef,
    () => {
      const container = gridRef.current;
      if (!container || prefersReducedMotion()) return;

      const cards = container.querySelectorAll(".project-card-item");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    },
    [activeCategory]
  );

  return (
    <div className="space-y-16 lg:space-y-24">
      <ProjectFilters
        categories={PROJECT_CATEGORIES}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
        totalCount={filtered.length}
      />

      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-y-20 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-28"
      >
        {filtered.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            layoutVariant={LAYOUT_RHYTHM[index % LAYOUT_RHYTHM.length]}
          />
        ))}
      </div>
    </div>
  );
}
