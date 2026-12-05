"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import {
  useGSAPContext,
  prefersReducedMotion,
  isMobileViewport,
} from "@/hooks/useGSAP";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  parallax?: boolean;
  immediate?: boolean;
  delay?: number;
}

export function ImageReveal({
  children,
  className,
  parallax = false,
  immediate = false,
  delay = 0,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAPContext(
    containerRef,
    () => {
      const container = containerRef.current;
      if (!container) return;

      const media = container.querySelector("img");
      if (prefersReducedMotion()) {
        gsap.set(container, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
        if (media) gsap.set(media, { scale: 1 });
        return;
      }

      const tweenVars: gsap.TweenVars = {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.15,
        delay,
        ease: "power3.inOut",
        clearProps: "clipPath",
      };

      if (!immediate) {
        tweenVars.scrollTrigger = {
          trigger: container,
          start: "top 88%",
          once: true,
        };
      }

      gsap.fromTo(
        container,
        { clipPath: "inset(8% 0% 0% 0%)" },
        tweenVars
      );

      if (media) {
        const scaleVars: gsap.TweenVars = {
          scale: 1,
          duration: 1.35,
          delay,
          ease: "power3.out",
          clearProps: "transform",
        };
        if (!immediate) {
          scaleVars.scrollTrigger = {
            trigger: container,
            start: "top 88%",
            once: true,
          };
        }
        gsap.fromTo(media, { scale: 1.08 }, scaleVars);

        if (parallax && !isMobileViewport()) {
          gsap.fromTo(
            media,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }
    },
    [parallax, immediate, delay]
  );

  return (
    <div
      ref={containerRef}
      className={cn("js-clip-reveal relative overflow-hidden bg-[#EBE6DC]", className)}
    >
      {children}
    </div>
  );
}
