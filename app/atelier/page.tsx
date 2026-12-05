import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ATELIER_SERVICES } from "@/data/services";
import { FURNITURE_COLLECTION } from "@/data/furniture";
import { Container } from "@/components/ui/Container";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services — Atelier & Craft",
  description:
    "Design & Build, Interior Architecture & Design, and Bespoke Furniture commissions by RM Atelier.",
  path: "/atelier",
  image: "/images/studio-process.jpg",
});

export default function AtelierPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Atelier", path: "/atelier" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#D7D0C5] bg-[#F3F0E9] pb-20 pt-36 lg:pb-28 lg:pt-44">
        <Container size="wide">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              <li>
                <Link href="/" className="hover:text-[#252521]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#252521]">Atelier</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                Practice &amp; Capabilities
              </p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
              >
                One studio from architectural drawing to custom object.
              </TextReveal>
            </div>
            <p className="text-sm leading-relaxed text-[#51463C] lg:col-span-4 lg:pb-2">
              Whether overseeing full structural execution or crafting a single
              travertine dining table, every discipline operates under shared
              architectural standards.
            </p>
          </div>
        </Container>
      </section>

      {/* Three Service Divisions */}
      <section className="bg-[#F3F0E9] py-20 lg:py-32">
        <Container size="wide" className="space-y-28 lg:space-y-36">
          {ATELIER_SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 items-center gap-12 border-b border-[#D7D0C5] pb-24 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={
                    reverse ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"
                  }
                >
                  <Link href={`/atelier/${service.slug}`} data-cursor="view">
                    <ImageReveal parallax className="aspect-[4/3] w-full">
                      <Image
                        src={service.heroImage}
                        alt={service.heroAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover"
                      />
                    </ImageReveal>
                  </Link>
                </div>

                <div
                  className={
                    reverse
                      ? "space-y-7 lg:col-span-5 lg:order-1"
                      : "space-y-7 lg:col-span-5 lg:col-start-8"
                  }
                >
                  <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                    Division {service.number}
                  </p>
                  <h2 className="font-editorial text-4xl font-light leading-tight text-[#252521] sm:text-5xl">
                    {service.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#51463C]">
                    {service.overview}
                  </p>

                  <ul className="grid grid-cols-1 gap-2 border-t border-[#D7D0C5] pt-6 text-xs text-[#252521] sm:grid-cols-2">
                    {service.deliverables.slice(0, 6).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#A6A198]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={`/atelier/${service.slug}`}
                      className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#252521]"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      {/* Bespoke Furniture Preview Band */}
      <section className="border-t border-[#D7D0C5] bg-[#252521] py-20 text-[#F3F0E9] lg:py-28">
        <Container size="wide">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                Object Editions
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-light sm:text-4xl">
                Selected Bespoke Furniture
              </h2>
            </div>
            <Link
              href="/atelier/bespoke-furniture"
              className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#F3F0E9]"
            >
              <span>View All Furniture</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FURNITURE_COLLECTION.map((piece) => (
              <Link
                key={piece.id}
                href="/atelier/bespoke-furniture"
                className="group block space-y-4"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#31312C]">
                  <Image
                    src={piece.image}
                    alt={piece.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 24vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div>
                  <h3 className="font-editorial text-xl font-light text-[#F3F0E9]">
                    {piece.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#A6A198]">{piece.materials}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
