"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, isMobileViewport } from "@/hooks/useGSAP";

/**
 * Subtle editorial desktop pointer indicator that expands gently
 * over interactive links and architectural image plates.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      prefersReducedMotion() ||
      isMobileViewport() ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      cursor.style.opacity = "1";
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest("a, button, [data-cursor='view']");
      if (interactive?.getAttribute("data-cursor") === "view") {
        gsap.to(cursor, {
          scale: 2.2,
          backgroundColor: "rgba(37, 37, 33, 0.14)",
          borderColor: "#252521",
          duration: 0.25,
        });
      } else if (interactive) {
        gsap.to(cursor, {
          scale: 1.5,
          backgroundColor: "rgba(81, 70, 60, 0.08)",
          borderColor: "#51463C",
          duration: 0.25,
        });
      } else {
        gsap.to(cursor, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(37, 37, 33, 0.35)",
          duration: 0.25,
        });
      }
    };

    const onLeave = () => {
      cursor.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#252521]/35 opacity-0 transition-opacity duration-300 md:block"
    />
  );
}
