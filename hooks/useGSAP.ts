"use client";

import { useEffect, useLayoutEffect, type DependencyList, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGSAPRegistered() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isMobileViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px)").matches;
}

/**
 * Isolated GSAP context hook with automatic ScrollTrigger cleanup
 * and Next.js <Activity> / unmount safety.
 */
export function useGSAPContext(
  scope: RefObject<HTMLElement | null>,
  callback: (context: gsap.Context) => void,
  deps: DependencyList = []
) {
  useIsomorphicLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;

    ensureGSAPRegistered();
    const ctx = gsap.context((self) => {
      callback(self);
    }, el);

    return () => {
      ctx.revert();
    };
  }, deps);
}
