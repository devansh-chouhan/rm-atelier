"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import {
  useGSAPContext,
  prefersReducedMotion,
  isMobileViewport,
} from "@/hooks/useGSAP";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "words" | "lines";
  immediate?: boolean;
  delay?: number;
  className?: string;
}

export function TextReveal({
  children,
  as: Tag = "h2",
  mode = "words",
  immediate = false,
  delay = 0,
  className,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAPContext(
    ref,
    () => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }

      // On mobile, keep text reveal subtle and instantaneous without heavy splitting
      if (isMobileViewport() && !immediate) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
        return;
      }

      const split = new SplitType(el, {
        types: mode === "lines" ? "lines" : "words",
        tagName: "span",
      });

      const targets = mode === "lines" ? split.lines : split.words;
      if (!targets || targets.length === 0) {
        return;
      }

      targets.forEach((node) => {
        node.style.display = "inline-block";
        node.style.willChange = "transform, opacity";
      });

      const animConfig: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: mode === "lines" ? 0.09 : 0.035,
        delay,
        ease: "power3.out",
        clearProps: "transform,willChange",
      };

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y: 22 },
        animConfig
      );

      return () => {
        split.revert();
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === el) st.kill();
        });
      };
    },
    [children, mode, immediate, delay]
  );

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children}
    </Tag>
  );
}
