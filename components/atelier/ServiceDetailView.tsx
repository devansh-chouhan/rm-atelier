import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceDivision } from "@/data/services";
import { ATELIER_SERVICES } from "@/data/services";
import { FURNITURE_COLLECTION } from "@/data/furniture";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { FinalCTA } from "@/components/sections/FinalCTA";

export function ServiceDetailView({ service }: { service: ServiceDivision }) {
  const showFurnitureCatalogue = service.slug === "bespoke-furniture";
  const otherServices = ATELIER_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Header */}
      <section className="border-b border-[#D7D0C5] bg-[#F3F0E9] pb-16 pt-36 lg:pb-24 lg:pt-44">
        <Container size="wide">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              <li>
                <Link href="/" className="hover:text-[#252521]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/atelier" className="hover:text-[#252521]">
                  Atelier
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#252521]">{service.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                Atelier Division {service.number}
              </p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
              >
                {service.title}
              </TextReveal>
            </div>
            <p className="text-base leading-relaxed text-[#51463C] lg:col-span-4">
              {service.subtitle}.
            </p>
          </div>
        </Container>
      </section>

      {/* Hero Image + Highlights */}
      <section className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-16 lg:py-24">
        <Container size="wide">
          <ImageReveal immediate className="aspect-[16/9] w-full">
            <Image
              src={service.heroImage}
              alt={service.heroAlt}
              fill
              preload
              sizes="100vw"
              quality={85}
              className="object-cover"
            />
          </ImageReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#D7D0C5] pt-10 sm:grid-cols-3">
            {service.highlights.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  {item.label}
                </p>
                <p className="font-editorial text-2xl font-light text-[#252521]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Overview & Deliverables */}
      <section className="border-b border-[#D7D0C5] bg-[#EBE6DC]/55 py-20 lg:py-32">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                Practice Scope
              </p>
              <h2 className="font-editorial text-3xl font-light leading-snug text-[#252521] sm:text-4xl">
                {service.philosophy}
              </h2>
              <p className="text-base leading-[1.85] text-[#51463C]">
                {service.overview}
              </p>

              <div className="space-y-4 border-t border-[#D7D0C5] pt-8 text-sm">
                <div>
                  <span className="font-technical text-[11px] uppercase tracking-[0.18em] text-[#A6A198]">
                    Ideal For:{" "}
                  </span>
                  <span className="text-[#252521]">{service.idealFor}</span>
                </div>
                <div>
                  <span className="font-technical text-[11px] uppercase tracking-[0.18em] text-[#A6A198]">
                    Typical Timeline:{" "}
                  </span>
                  <span className="text-[#252521]">{service.timeline}</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  href={`/enquire?type=${encodeURIComponent(service.title)}`}
                >
                  Commission {service.shortTitle}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="mb-6 font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                Core Deliverables &amp; Services Included
              </p>
              <ul className="divide-y divide-[#D7D0C5] border-y border-[#D7D0C5]">
                {service.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 py-4 text-sm text-[#252521]"
                  >
                    <span className="font-technical text-[11px] text-[#A6A198]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Methodology Phases */}
      <section className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-20 lg:py-28">
        <Container size="wide">
          <div className="mb-14 max-w-2xl space-y-3">
            <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
              Methodology
            </p>
            <h2 className="font-editorial text-4xl font-light text-[#252521]">
              How we carry a commission forward.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {service.phases.map((phase) => (
              <div
                key={phase.step}
                className="space-y-4 border-t border-[#D7D0C5] pt-6"
              >
                <span className="font-technical text-xs text-[#A6A198]">
                  {phase.step}
                </span>
                <h3 className="font-editorial text-2xl font-light text-[#252521]">
                  {phase.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#51463C]">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Bespoke Furniture Catalogue (shown on bespoke-furniture page) */}
      {showFurnitureCatalogue && (
        <section className="border-b border-[#D7D0C5] bg-[#252521] py-24 text-[#F3F0E9] lg:py-32">
          <Container size="wide">
            <div className="mb-16 max-w-2xl space-y-4">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#A6A198]">
                Studio Furniture Editions
              </p>
              <h2 className="font-editorial text-4xl font-light leading-tight sm:text-5xl">
                Numbered works &amp; custom architectural pieces.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
              {FURNITURE_COLLECTION.map((piece) => (
                <article
                  key={piece.id}
                  className="space-y-6 border-b border-[#F3F0E9]/15 pb-12"
                >
                  <ImageReveal className="aspect-[16/11] w-full bg-[#31312C]">
                    <Image
                      src={piece.image}
                      alt={piece.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </ImageReveal>

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#A6A198]">
                        {piece.edition}
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-light text-[#F3F0E9]">
                        {piece.name}
                      </h3>
                    </div>
                    <p className="font-technical text-xs text-[#D7D0C5]">
                      {piece.dimensions}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#D7D0C5]/85">
                    {piece.description}
                  </p>

                  <div className="grid grid-cols-1 gap-3 pt-2 text-xs text-[#A6A198] sm:grid-cols-2">
                    <p>
                      <strong className="font-normal uppercase tracking-wider text-[#F3F0E9]">
                        Materials:{" "}
                      </strong>
                      {piece.materials}
                    </p>
                    <p>
                      <strong className="font-normal uppercase tracking-wider text-[#F3F0E9]">
                        Lead Time:{" "}
                      </strong>
                      {piece.leadTime}
                    </p>
                  </div>

                  <p className="text-xs italic text-[#D7D0C5]/70">
                    {piece.craftNotes}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/enquire?type=${encodeURIComponent("Bespoke Furniture")}&project=${encodeURIComponent(piece.name)}`}
                      className="editorial-link font-technical text-[11px] uppercase tracking-[0.2em] text-[#F3F0E9]"
                    >
                      <span>Request Dossier &amp; Dimensions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Sibling Atelier Divisions */}
      <section className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-20">
        <Container size="wide">
          <p className="mb-8 font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
            Other Atelier Divisions
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/atelier/${item.slug}`}
                className="group flex items-baseline justify-between border border-[#D7D0C5] p-8 transition-colors hover:border-[#252521]"
              >
                <div>
                  <span className="font-technical text-[11px] text-[#A6A198]">
                    {item.number}
                  </span>
                  <h3 className="mt-2 font-editorial text-3xl font-light text-[#252521]">
                    {item.title}
                  </h3>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#51463C] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
