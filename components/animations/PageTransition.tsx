"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAPContext, prefersReducedMotion } from "@/hooks/useGSAP";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAPContext(
    wrapperRef,
    () => {
      const el = wrapperRef.current;
      if (!el || prefersReducedMotion()) return;

      gsap.fromTo(
        el,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    },
    [pathname]
  );

  return (
    <div ref={wrapperRef} className="min-h-screen flex flex-col">
      {children}
    </div>
  );
}
