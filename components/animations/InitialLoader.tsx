"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAPContext, prefersReducedMotion } from "@/hooks/useGSAP";

/**
 * Minimal architectural SVG stroke draw-on loader using the exact
 * RM Atelier elephant emblem proportions (216x261) and solid final reveal.
 * Total sequence duration: ~2.9 seconds.
 */
export function InitialLoader() {
  const [complete, setComplete] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const solidLogoRef = useRef<HTMLDivElement>(null);

  useGSAPContext(overlayRef, () => {
    const overlay = overlayRef.current;
    const svg = svgRef.current;
    const solidLogo = solidLogoRef.current;
    if (!overlay || !svg || !solidLogo || complete) return;

    if (prefersReducedMotion()) {
      setComplete(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const paths = Array.from(
      svg.querySelectorAll<SVGPathElement>(".draw-path")
    );

    // Ensure completely invisible before drawing starts
    paths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      });
    });

    gsap.set(svg, { opacity: 1 });
    gsap.set(solidLogo, { opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setComplete(true);
      },
    });

    // 1. Sequential hand-sketched stroke reveal with gentle stagger (~1.75s)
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
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      },
      1.75
    );

    tl.to(
      svg,
      {
        opacity: 0,
        duration: 0.35,
        ease: "power2.out",
      },
      1.85
    );

    // 3. Hold briefly, then transition seamlessly into the homepage (~2.95s total)
    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
      },
      2.45
    );

    return () => {
      document.body.style.overflow = prevOverflow;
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
        className="rm-initial-loader fixed inset-0 z-50 flex items-center justify-center bg-[#FAF8F4]"
      >
        <div className="relative aspect-[216/261] w-28 sm:w-36">
          {/* Vector stroke overlay matched 1:1 to logo-elephant.png (216x261) */}
          <svg
            ref={svgRef}
            viewBox="0 0 216 261"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full opacity-0"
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
          <div ref={solidLogoRef} className="absolute inset-0 opacity-0">
            <Image
              src="/images/logo-elephant.png"
              alt="RM Atelier"
              fill
              preload
              sizes="144px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </>
  );
}
