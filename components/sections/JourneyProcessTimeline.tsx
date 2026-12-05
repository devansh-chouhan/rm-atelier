"use client";

import { useRef } from "react";
import gsap from "gsap";
import type { ProcessStage } from "@/data/studio";
import {
  useGSAPContext,
  prefersReducedMotion,
  isMobileViewport,
} from "@/hooks/useGSAP";

export function JourneyProcessTimeline({ stages }: { stages: ProcessStage[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  useGSAPContext(listRef, () => {
    const container = listRef.current;
    if (!container || prefersReducedMotion() || isMobileViewport()) return;

    const items = container.querySelectorAll(".process-row");
    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: container,
          start: "top 82%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <div ref={listRef} className="divide-y divide-[#D7D0C5] border-y border-[#D7D0C5]">
      {stages.map((item) => (
        <div
          key={item.stage}
          className="process-row grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-baseline lg:py-10"
        >
          <div className="flex items-baseline gap-5 lg:col-span-4">
            <span className="font-technical text-xs tracking-[0.2em] text-[#A6A198]">
              {item.stage}
            </span>
            <h3 className="font-editorial text-3xl font-light text-[#252521]">
              {item.title}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-[#51463C] lg:col-span-5">
            {item.summary}
          </p>
          <p className="font-technical text-[11px] uppercase tracking-[0.16em] text-[#A6A198] lg:col-span-3 lg:text-right">
            {item.deliverable}
          </p>
        </div>
      ))}
    </div>
  );
}
