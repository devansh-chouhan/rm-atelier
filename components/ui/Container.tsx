import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  const maxWidth =
    size === "narrow"
      ? "max-w-5xl"
      : size === "wide"
        ? "max-w-[1600px]"
        : "max-w-[1400px]";

  return (
    <div className={cn("mx-auto w-full px-5 sm:px-8 lg:px-14", maxWidth, className)}>
      {children}
    </div>
  );
}
