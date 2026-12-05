import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-editorial text-3xl font-light leading-[1.08] tracking-[-0.015em] text-[#252521] sm:text-5xl lg:text-[3.35rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-sm leading-relaxed text-[#51463C]/90 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
