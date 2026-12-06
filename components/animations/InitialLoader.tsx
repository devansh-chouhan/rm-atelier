"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ensureGSAPRegistered, prefersReducedMotion } from "@/hooks/useGSAP";

/**
 * Minimal architectural SVG stroke draw-on loader using the exact
 * RM Atelier elephant emblem proportions (216x261) and solid final reveal.
 * Engineered for iOS/iPadOS WebKit compatibility and ~2.85s total duration.
 */
export function InitialLoader() {
  const [complete, setComplete] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const solidLogoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const svg = svgRef.current;
    const solidLogo = solidLogoRef.current;
    if (!overlay || !svg || !solidLogo) return;

    ensureGSAPRegistered();

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Safety fallback so an interrupted timer/tab switch never traps the user
    const safetyTimer = window.setTimeout(() => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      setComplete(true);
    }, 4500);

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(svg, { autoAlpha: 0 });
        gsap.set(solidLogo, { autoAlpha: 1 });

        gsap
          .timeline({
            onComplete: () => {
              window.clearTimeout(safetyTimer);
              document.body.style.overflow = prevBodyOverflow;
              document.documentElement.style.overflow = prevHtmlOverflow;
              setComplete(true);
            },
          })
          .to(overlay, {
            autoAlpha: 0,
            duration: 0.5,
            delay: 0.9,
            ease: "power2.inOut",
          });
        return;
      }

      const paths = Array.from(
        svg.querySelectorAll<SVGPathElement>(".draw-path")
      );

      // Prepare each path with +4px buffer to avoid WebKit sub-pixel dot artifacts
      paths.forEach((path) => {
        const rawLength = path.getTotalLength();
        const length = Math.ceil(rawLength) + 4;
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          autoAlpha: 1,
        });
      });

      gsap.set(svg, { autoAlpha: 1 });
      gsap.set(solidLogo, { autoAlpha: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          document.body.style.overflow = prevBodyOverflow;
          document.documentElement.style.overflow = prevHtmlOverflow;
          setComplete(true);
        },
      });

      // 1. Sequential hand-sketched stroke reveal with slight stagger (~1.75s)
      if (paths[0]) {
        tl.to(paths[0], {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: "power2.inOut",
        });
      }

      if (paths[1]) {
        tl.to(
          paths[1],
          {
            strokeDashoffset: 0,
            duration: 1.3,
            ease: "power2.inOut",
          },
          0.25
        );
      }

      if (paths[2]) {
        tl.to(
          paths[2],
          {
            strokeDashoffset: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          1.3
        );
      }

      // 2. Smoothly fade in the exact original solid logo (~0.45s)
      tl.to(
        solidLogo,
        {
          autoAlpha: 1,
          duration: 0.45,
          ease: "power2.out",
        },
        1.75
      );

      tl.to(
        svg,
        {
          autoAlpha: 0,
          duration: 0.35,
          ease: "power2.out",
        },
        1.85
      );

      // 3. Hold briefly, then transition seamlessly into the homepage (~2.95s total)
      tl.to(
        overlay,
        {
          autoAlpha: 0,
          duration: 0.5,
          ease: "power2.inOut",
        },
        2.45
      );
    }, overlay);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, []);

  if (complete) return null;

  return (
    <>
      <noscript>
        <style>{`.rm-initial-loader { display: none !important; }`}</style>
      </noscript>
      <div
        ref={overlayRef}
        role="status"
        aria-live="polite"
        aria-label="Loading RM Atelier"
        className="rm-initial-loader fixed inset-0 z-[9999] flex h-[100dvh] w-full touch-none items-center justify-center bg-[#FAF8F4]"
      >
        {/* Explicit pixel dimensions prevent iPadOS Safari flex aspect-ratio collapse */}
        <div className="relative h-[135px] w-[112px] shrink-0 sm:h-[174px] sm:w-[144px]">
          {/* Vector stroke overlay matched 1:1 to logo-elephant.png (216x261) */}
          <svg
            ref={svgRef}
            viewBox="0 0 216 261"
            width="144"
            height="174"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Path 1: Ear & horizontal tusk line */}
            <path
              className="draw-path"
              d="M11 7 L11 66 C11 104, 34 128, 76 128 L208 128"
              stroke="#000000"
              strokeWidth="9"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />

            {/* Path 2: Crown, forehead & curled trunk spiral */}
            <path
              className="draw-path"
              d="M6 11.5 L82 11.5 C128 11.5, 156 44, 156 100 L156 186 C156 226, 128 249.5, 97 249.5 C66 249.5, 46.5 227, 46.5 198 C46.5 174, 64 161, 86 161 C105 161, 115 173, 116 187"
              stroke="#000000"
              strokeWidth="9"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />

            {/* Path 3: Half-moon eye contour */}
            <path
              className="draw-path"
              d="M86 58 L114 58 C110 66, 90 66, 86 58 Z"
              stroke="#000000"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Original solid logo appearance revealed once outlines complete */}
          <div
            ref={solidLogoRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src="/images/logo-elephant.png"
              alt="RM Atelier"
              width={216}
              height={261}
              preload
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </>
  );
}
