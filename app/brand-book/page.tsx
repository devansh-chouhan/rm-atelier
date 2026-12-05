import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_BOOKS } from "@/data/publications";
import { PROJECTS } from "@/data/projects";
import { FURNITURE_COLLECTION } from "@/data/furniture";
import { Container } from "@/components/ui/Container";
import { TextReveal } from "@/components/animations/TextReveal";
import { BrandBookCover } from "@/components/brand-book/BrandBookCover";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Journal — Brand Book",
  description:
    "The annual design monograph by RM Atelier documenting completed interiors, furniture launches, material experiments, and architectural essays.",
  path: "/brand-book",
  image: "/images/hero-living.jpg",
});

export default function BrandBookArchivePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Brand Book", path: "/brand-book" },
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
              <li className="text-[#252521]">Brand Book</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                Annual Monograph Archive
              </p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
              >
                The RM Atelier Brand Book.
              </TextReveal>
            </div>
            <p className="text-sm leading-relaxed text-[#51463C] lg:col-span-4 lg:pb-2">
              Published once each autumn, every edition records completed
              residences, newly developed furniture pieces, quarry material
              studies, and studio dialogues.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#F3F0E9] py-20 lg:py-32">
        <Container size="wide" className="space-y-24 lg:space-y-32">
          {BRAND_BOOKS.map((edition) => {
            const featuredProjects = PROJECTS.filter((p) =>
              edition.featuredProjectSlugs.includes(p.slug)
            );
            const featuredFurniture = FURNITURE_COLLECTION.filter((f) =>
              edition.featuredFurnitureIds.includes(f.id)
            );

            return (
              <article
                key={edition.year}
                className="grid grid-cols-1 items-start gap-12 border-b border-[#D7D0C5] pb-24 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-5">
                  <Link
                    href={`/brand-book/${edition.year}`}
                    className="group block"
                    data-cursor="view"
                  >
                    <BrandBookCover edition={edition} size="lg" />
                  </Link>
                </div>

                <div className="space-y-8 lg:col-span-6 lg:col-start-7">
                  <div className="space-y-3">
                    <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                      Brand Book {edition.year} · {edition.editionNumber} ·{" "}
                      {edition.releaseDate}
                    </p>
                    <h2 className="font-editorial text-4xl font-light text-[#252521] sm:text-5xl">
                      {edition.title}
                    </h2>
                    <p className="font-editorial text-xl italic font-light text-[#51463C]">
                      {edition.subtitle}
                    </p>
                  </div>

                  <p className="text-base leading-[1.8] text-[#51463C]">
                    {edition.intro}
                  </p>

                  <div className="grid grid-cols-1 gap-6 border-y border-[#D7D0C5] py-6 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 font-technical text-[10px] uppercase tracking-[0.2em] text-[#A6A198]">
                        Featured Commissions
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#252521]">
                        {featuredProjects.map((proj) => (
                          <li key={proj.slug}>
                            <Link
                              href={`/collection/${proj.slug}`}
                              className="editorial-link"
                            >
                              {proj.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-2 font-technical text-[10px] uppercase tracking-[0.2em] text-[#A6A198]">
                        Furniture Launches
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#252521]">
                        {featuredFurniture.map((furn) => (
                          <li key={furn.id}>{furn.name}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/brand-book/${edition.year}`}
                      className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#252521]"
                    >
                      <span>Open Edition {edition.year}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <span className="font-technical text-[10px] uppercase tracking-[0.16em] text-[#A6A198]">
                      {edition.pages}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
