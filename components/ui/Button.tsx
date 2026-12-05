import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
}

export function Button({
  href,
  onClick,
  type = "button",
  disabled = false,
  children,
  variant = "primary",
  className,
  showArrow = true,
  ariaLabel,
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#51463C] disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#252521] text-[#F3F0E9] px-7 py-4 hover:bg-[#51463C] border border-[#252521] hover:border-[#51463C]",
    outline:
      "bg-transparent text-[#252521] px-7 py-4 border border-[#252521]/40 hover:border-[#252521] hover:bg-[#252521] hover:text-[#F3F0E9]",
    ghost:
      "bg-transparent text-[#252521] py-2 border-b border-[#252521]/30 hover:border-[#252521]",
  };

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(base, variants[variant], className)}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, variants[variant], className)}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
