import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ATELIER_SERVICES } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/animations/ImageReveal";

export function ServicesOverview() {
  // Display in order requested: Design, Design & Build, Bespoke Furniture
  const ordered = [
    ATELIER_SERVICES.find((s) => s.slug === "interior-design")!,
    ATELIER_SERVICES.find((s) => s.slug === "design-build")!,
    ATELIER_SERVICES.find((s) => s.slug === "bespoke-furniture")!,
  ];

  return (
    <section
      aria-labelledby="services-overview-heading"
      className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-24 lg:py-36"
    >
      <Container size="wide">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div id="services-overview-heading">
            <SectionHeading
              eyebrow="03 / What We Do"
              title="Three disciplines united by architectural rigour."
              subtitle="From spatial conception through site stewardship and made-to-measure cabinetmaking, every phase stays inside one practice."
            />
          </div>
          <Link
            href="/atelier"
            className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#252521]"
          >
            <span>Enter The Atelier</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-10">
          {ordered.map((service, idx) => (
            <article
              key={service.slug}
              className="group flex flex-col justify-between border-t border-[#D7D0C5] pt-8"
            >
              <Link href={`/atelier/${service.slug}`} className="block space-y-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-technical text-xs text-[#A6A198]">
                    0{idx + 1}
                  </span>
                  <span className="font-technical text-[11px] uppercase tracking-[0.18em] text-[#51463C]">
                    Atelier Division
                  </span>
                </div>

                <ImageReveal className="aspect-[4/5] w-full">
                  <Image
                    src={service.heroImage}
                    alt={service.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </ImageReveal>

                <div className="space-y-3">
                  <h3 className="font-editorial text-3xl font-light text-[#252521] transition-colors group-hover:text-[#51463C]">
                    {service.shortTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#51463C]">
                    {service.subtitle}.
                  </p>
                </div>

                <span className="editorial-link pt-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#252521]">
                  <span>View Scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
