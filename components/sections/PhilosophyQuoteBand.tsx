"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { ElephantWatermark } from "@/components/ui/ElephantWatermark";
import { RMalviSignature } from "@/components/ui/RMalviSignature";
import {
  useGSAPContext,
  prefersReducedMotion,
  isMobileViewport,
} from "@/hooks/useGSAP";

export function PhilosophyQuoteBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const elephantRef = useRef<HTMLDivElement>(null);

  useGSAPContext(sectionRef, () => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    if (quoteRef.current) {
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );
    }

    if (elephantRef.current && !isMobileViewport()) {
      gsap.fromTo(
        elephantRef.current,
        { opacity: 0, x: 24 },
        {
          opacity: 1,
          x: 0,
          duration: 1.3,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Design Philosophy Statement"
      className="relative overflow-hidden border-b border-[#D7D0C5] bg-[#FAF8F4] py-20 sm:py-28 lg:py-32"
    >
      {/* Background Elephant Watermark emerging softly from bottom-right */}
      <div
        ref={elephantRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 right-0 z-0 w-56 select-none opacity-75 sm:w-72 md:right-4 lg:right-10 lg:w-[340px]"
      >
        <ElephantWatermark className="h-auto w-full" />
      </div>

      <Container size="narrow" className="relative z-10 text-center">
        <div ref={quoteRef} className="mx-auto max-w-2xl space-y-6">
          <blockquote className="font-editorial text-[1.85rem] font-normal leading-[1.24] tracking-[-0.01em] text-[#252521] sm:text-4xl lg:text-[2.65rem]">
            We believe in the art of thoughtful curation,
            <br className="hidden sm:inline" /> weaving heritage and modern
            comfort into the
            <br className="hidden sm:inline" /> places you call home.
          </blockquote>

          <div className="flex justify-center pt-1 text-[#51463C]">
            <RMalviSignature className="h-12 w-40 sm:h-14 sm:w-44" />
          </div>
        </div>
      </Container>
    </section>
  );
}
