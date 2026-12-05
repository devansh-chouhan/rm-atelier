"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { STUDIO_INFO } from "@/data/studio";
import { TextReveal } from "@/components/animations/TextReveal";
import {
  useGSAPContext,
  prefersReducedMotion,
  isMobileViewport,
} from "@/hooks/useGSAP";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useGSAPContext(heroRef, () => {
    const hero = heroRef.current;
    const bg = bgRef.current;
    if (!hero || !bg) return;

    if (prefersReducedMotion()) {
      gsap.set([bg, metaRef.current], { opacity: 1, y: 0, scale: 1 });
      return;
    }

    gsap.fromTo(
      bg,
      { scale: 1.06 },
      { scale: 1, duration: 1.5, ease: "power3.out", clearProps: "transform" }
    );

    if (metaRef.current) {
      gsap.fromTo(
        metaRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.4,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }

    if (!isMobileViewport()) {
      gsap.to(bg, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="RM Atelier Introduction Hero"
      className="pt-20 bg-[#FAF8F4]"
    >
      <div className="relative flex min-h-[76svh] w-full flex-col justify-end overflow-hidden bg-[#252521] text-[#FAF8F4] sm:min-h-[80svh] lg:min-h-[82svh]">
        {/* Full-bleed LCP architectural photograph */}
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          <Image
            src="/images/hero-living.jpg"
            alt="Bespoke architectural interior by RM Atelier featuring hand-troweled limewash plaster, honed travertine hearth, and northern daylight"
            fill
            preload
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#252521]/78 via-[#252521]/30 to-transparent"
          />
        </div>

        {/* Bottom-left Editorial Composition matching reference */}
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-12 pt-28 sm:px-10 sm:pb-16 lg:px-14 lg:pb-20">
          <div className="max-w-2xl space-y-5">
            <TextReveal
              as="h1"
              mode="words"
              immediate
              delay={0.1}
              className="font-editorial text-[2.65rem] font-normal leading-[1.03] tracking-[-0.015em] text-[#FAF8F4] sm:text-6xl lg:text-[4.25rem]"
            >
              {STUDIO_INFO.heroHeadline}
            </TextReveal>

            <div ref={metaRef} className="space-y-6">
              <p className="font-sans text-[10.5px] uppercase tracking-[0.26em] text-[#F3F0E9]/85 sm:text-[11px]">
                {STUDIO_INFO.heroSupporting}
              </p>

              <div>
                <Link
                  href="/collection"
                  className="inline-flex items-center justify-center bg-[#4B202A] px-7 py-3.5 text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#FAF8F4] transition-colors duration-300 hover:bg-[#38161E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF8F4]"
                >
                  Explore Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
