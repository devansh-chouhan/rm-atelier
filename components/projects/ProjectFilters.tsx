"use client";

import type { ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectFiltersProps {
  categories: Array<"All" | ProjectCategory>;
  activeCategory: "All" | ProjectCategory;
  onSelect: (category: "All" | ProjectCategory) => void;
  totalCount: number;
}

export function ProjectFilters({
  categories,
  activeCategory,
  onSelect,
  totalCount,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col justify-between gap-6 border-y border-[#D7D0C5] py-5 lg:flex-row lg:items-center">
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-x-7 gap-y-3"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => onSelect(cat)}
              className={cn(
                "relative pb-1 text-xs uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2",
                isActive
                  ? "font-medium text-[#252521]"
                  : "text-[#A6A198] hover:text-[#252521]"
              )}
            >
              {cat}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-[#252521]"
                />
              )}
            </button>
          );
        })}
      </div>

      <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
        Showing {String(totalCount).padStart(2, "0")}{" "}
        {totalCount === 1 ? "Commission" : "Commissions"}
      </p>
    </div>
  );
}
