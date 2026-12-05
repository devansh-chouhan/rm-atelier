import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { STUDIO_INFO } from "@/data/studio";

export function Footer() {
  return (
    <footer className="border-t border-[#D7D0C5] bg-[#F3F0E9] text-[#252521]">
      <Container size="wide" className="py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo-elephant.png"
                alt="RM Atelier elephant emblem"
                width={216}
                height={261}
                className="h-9 w-auto object-contain"
              />
              <Image
                src="/images/logo-wordmark.png"
                alt="RM Atelier — Luxury Lifestyle"
                width={875}
                height={208}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="max-w-md font-editorial text-2xl font-light leading-snug text-[#252521]">
              {STUDIO_INFO.heroHeadline}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-[#51463C]">
              {STUDIO_INFO.heroSupporting}
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4 lg:col-span-2">
            <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              Practice
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/journey" className="editorial-link text-[#252521]">
                  The Journey
                </Link>
              </li>
              <li>
                <Link href="/collection" className="editorial-link text-[#252521]">
                  Collection
                </Link>
              </li>
              <li>
                <Link href="/atelier" className="editorial-link text-[#252521]">
                  Atelier
                </Link>
              </li>
              <li>
                <Link href="/brand-book" className="editorial-link text-[#252521]">
                  Brand Book
                </Link>
              </li>
              <li>
                <Link href="/enquire" className="editorial-link text-[#252521]">
                  Enquire
                </Link>
              </li>
            </ul>
          </div>

          {/* Atelier Services */}
          <div className="space-y-4 lg:col-span-2">
            <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              Atelier
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/atelier/design-build"
                  className="editorial-link text-[#252521]"
                >
                  Design &amp; Build
                </Link>
              </li>
              <li>
                <Link
                  href="/atelier/interior-design"
                  className="editorial-link text-[#252521]"
                >
                  Interior Architecture
                </Link>
              </li>
              <li>
                <Link
                  href="/atelier/bespoke-furniture"
                  className="editorial-link text-[#252521]"
                >
                  Bespoke Furniture
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4 lg:col-span-3">
            <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              Studio
            </p>
            <address className="not-italic space-y-1.5 text-sm leading-relaxed text-[#51463C]">
              <p>{STUDIO_INFO.contact.addressLine1}</p>
              <p>{STUDIO_INFO.contact.addressLine2}</p>
              <p className="pt-2">
                <a
                  href={`mailto:${STUDIO_INFO.contact.email}`}
                  className="editorial-link text-[#252521]"
                >
                  {STUDIO_INFO.contact.email}
                </a>
              </p>
              <p>{STUDIO_INFO.contact.phone}</p>
            </address>
            <div className="flex flex-wrap gap-4 pt-2 text-xs uppercase tracking-[0.15em] text-[#51463C]">
              {STUDIO_INFO.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#252521] transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#D7D0C5] pt-8 text-xs text-[#A6A198] sm:flex-row sm:items-center">
          <p>
            © 2026 {STUDIO_INFO.name}. Interior Architecture &amp; Bespoke
            Objects.
          </p>
          <p className="font-technical text-[11px] tracking-[0.15em]">
            {STUDIO_INFO.contact.coordinatesLabel} · By Appointment
          </p>
        </div>
      </Container>
    </footer>
  );
}
