import Image from "next/image";
import { cn } from "@/lib/utils";
import type { BrandBookEdition } from "@/data/publications";

interface BrandBookCoverProps {
  edition: BrandBookEdition;
  size?: "sm" | "lg";
  className?: string;
}

const COVER_PLATE_BY_YEAR: Record<string, { src: string; cloth: string; ink: string; spine: string }> = {
  "2026": {
    src: "/images/hero-living.jpg",
    cloth: "bg-[#EBE6DC] border-[#D7D0C5]",
    ink: "text-[#252521]",
    spine: "border-[#D7D0C5]/90",
  },
  "2025": {
    src: "/images/project-kyoto.jpg",
    cloth: "bg-[#252521] border-[#3A3A34]",
    ink: "text-[#F3F0E9]",
    spine: "border-[#F3F0E9]/15",
  },
  "2024": {
    src: "/images/project-copenhagen.jpg",
    cloth: "bg-[#51463C] border-[#66594D]",
    ink: "text-[#F3F0E9]",
    spine: "border-[#F3F0E9]/20",
  },
};

export function BrandBookCover({
  edition,
  size = "sm",
  className,
}: BrandBookCoverProps) {
  const palette = COVER_PLATE_BY_YEAR[edition.year] ?? COVER_PLATE_BY_YEAR["2026"];
  const isLarge = size === "lg";

  return (
    <div
      className={cn(
        "relative aspect-[3/4] w-full overflow-hidden border transition-transform duration-700",
        palette.cloth,
        palette.ink,
        className
      )}
    >
      {/* Subtle bookbinding spine crease */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-3.5 w-px border-l sm:left-5",
          palette.spine
        )}
      />

      <div
        className={cn(
          "flex h-full flex-col justify-between",
          isLarge ? "p-7 pl-9 sm:p-11 sm:pl-14" : "p-5 pl-7 sm:p-7 sm:pl-9"
        )}
      >
        {/* Top monograph colophon */}
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-technical text-[10px] uppercase tracking-[0.25em] opacity-75">
            RM Atelier
          </span>
          <span className="font-technical text-[10px] uppercase tracking-[0.25em] opacity-75">
            {edition.editionNumber} · {edition.year}
          </span>
        </div>

        {/* Center architectural plate inset */}
        <div className="my-auto py-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={palette.src}
              alt={edition.coverAlt}
              fill
              sizes={isLarge ? "(max-width: 1024px) 90vw, 42vw" : "(max-width: 768px) 90vw, 28vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Bottom blind-debossed serif title */}
        <div className="space-y-2 border-t border-current/15 pt-4">
          <p className="font-technical text-[9px] uppercase tracking-[0.26em] opacity-65">
            Annual Monograph
          </p>
          <h3
            className={cn(
              "font-editorial font-light leading-[1.05] tracking-tight",
              isLarge ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.65rem]"
            )}
          >
            {edition.title}
          </h3>
        </div>
      </div>
    </div>
  );
}
