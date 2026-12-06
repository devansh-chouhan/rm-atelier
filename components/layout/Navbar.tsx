"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { prefersReducedMotion } from "@/hooks/useGSAP";
import { cn } from "@/lib/utils";

const LEFT_LINKS = [
  { label: "Portfolio", href: "/collection" },
  { label: "Services", href: "/atelier" },
];

const RIGHT_LINKS = [
  { label: "The Atelier", href: "/journey" },
  { label: "Journal", href: "/brand-book" },
  { label: "Inquire", href: "/enquire" },
];

const ALL_NAV_LINKS = [
  { label: "Home", href: "/" },
  ...LEFT_LINKS,
  ...RIGHT_LINKS,
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || prefersReducedMotion()) return;

    gsap.fromTo(
      header,
      { y: -12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.1, ease: "power3.out" }
    );
  }, []);

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-[#D7D0C5]/75 bg-[#FAF8F4]/95 text-[#252521] backdrop-blur-md transition-shadow duration-300",
          scrolled && "shadow-[0_1px_12px_rgba(37,37,33,0.05)]"
        )}
      >
        <div className="mx-auto grid h-20 max-w-[1600px] grid-cols-2 items-center px-5 sm:px-8 lg:grid-cols-3 lg:px-14">
          {/* Left Navigation (Desktop) */}
          <nav
            aria-label="Primary left navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {LEFT_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-1 text-[11px] uppercase tracking-[0.22em] text-[#51463C] transition-colors duration-300 hover:text-[#252521]",
                    active && "font-medium text-[#252521]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#252521]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Centered Brand Lockup: Elephant Emblem Left + Letter Wordmark Right */}
          <Link
            href="/"
            aria-label="RM Atelier — Luxury Lifestyle Home"
            className="flex items-center gap-2.5 justify-self-start focus-visible:outline-2 sm:gap-3.5 lg:justify-self-center"
          >
            <Image
              src="/images/logo-elephant.png"
              alt="RM Atelier elephant emblem"
              width={216}
              height={261}
              preload
              className="h-8 w-auto object-contain sm:h-9"
            />
            <Image
              src="/images/logo-wordmark.png"
              alt="RM Atelier — Luxury Lifestyle"
              width={875}
              height={208}
              preload
              className="h-7 w-auto object-contain sm:h-8"
            />
          </Link>

          {/* Right Navigation (Desktop) + Mobile Toggle */}
          <div className="flex items-center justify-end gap-8">
            <nav
              aria-label="Primary right navigation"
              className="hidden items-center gap-8 lg:flex"
            >
              {RIGHT_LINKS.map((item) => {
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1 text-[11px] uppercase tracking-[0.22em] text-[#51463C] transition-colors duration-300 hover:text-[#252521]",
                      active && "font-medium text-[#252521]"
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-[#252521]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#252521]/25 text-[#252521] transition-colors hover:bg-[#252521] hover:text-[#FAF8F4] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={ALL_NAV_LINKS}
      />
    </>
  );
}
