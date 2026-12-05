"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { X, ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { prefersReducedMotion } from "@/hooks/useGSAP";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: Array<{ label: string; href: string }>;
}

export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (prefersReducedMotion()) {
        overlay.style.display = "flex";
        overlay.style.opacity = "1";
        return;
      }

      gsap.set(overlay, { display: "flex" });
      gsap.fromTo(
        overlay,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: "power2.out" }
      );

      if (itemsRef.current) {
        const navItems = itemsRef.current.querySelectorAll(".mobile-nav-item");
        gsap.fromTo(
          navItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            delay: 0.12,
            ease: "power3.out",
          }
        );
      }
    } else {
      document.body.style.overflow = "";
      if (prefersReducedMotion()) {
        overlay.style.display = "none";
        return;
      }

      gsap.to(overlay, {
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(overlay, { display: "none" });
        },
      });
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 hidden flex-col justify-between bg-[#252521] px-6 py-7 text-[#F3F0E9]"
    >
      <div className="flex items-center justify-between border-b border-[#F3F0E9]/15 pb-5">
        <Link
          href="/"
          onClick={onClose}
          className="font-editorial text-xl tracking-[0.14em] uppercase"
        >
          {STUDIO_INFO.name}
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-10 w-10 items-center justify-center border border-[#F3F0E9]/25 text-[#F3F0E9] transition-colors hover:bg-[#F3F0E9] hover:text-[#252521]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav ref={itemsRef} aria-label="Mobile primary navigation" className="my-auto py-8">
        <ul className="space-y-5">
          {links.map((item, idx) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href} className="mobile-nav-item">
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-baseline justify-between border-b border-[#F3F0E9]/10 pb-3"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-technical text-[11px] text-[#A6A198]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-editorial text-4xl font-light tracking-tight transition-colors ${
                        active ? "text-[#D7D0C5] italic" : "text-[#F3F0E9]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A6A198] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex flex-col gap-3 border-t border-[#F3F0E9]/15 pt-5 text-xs text-[#A6A198]">
        <p className="font-technical uppercase tracking-[0.18em]">
          {STUDIO_INFO.contact.addressLine1}
        </p>
        <div className="flex items-center justify-between">
          <span>{STUDIO_INFO.contact.email}</span>
          <span>{STUDIO_INFO.contact.phone}</span>
        </div>
      </div>
    </div>
  );
}
