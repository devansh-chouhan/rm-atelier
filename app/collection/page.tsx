import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TextReveal } from "@/components/animations/TextReveal";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Collection",
  description:
    "An archive of completed residential architecture, private townhouses, apartments, hospitality sanctuaries, commercial galleries, and bespoke furniture.",
  path: "/collection",
  image: "/images/project-clerkenwell.jpg",
});

export default function CollectionPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Collection", path: "/collection" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-[#F3F0E9] pb-24 pt-36 lg:pb-36 lg:pt-44">
        <Container size="wide">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              <li>
                <Link href="/" className="hover:text-[#252521]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#252521]">Collection</li>
            </ol>
          </nav>

          <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                Archive · 2024 – 2026
              </p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
              >
                Completed spaces &amp; architectural studies.
              </TextReveal>
            </div>
            <p className="text-sm leading-relaxed text-[#51463C] lg:col-span-4 lg:pb-2">
              Each commission across London, Kyoto, Copenhagen, Zurich, and
              Ravello is conceived as a quiet dialogue between structure,
              natural material, and daily life.
            </p>
          </div>

          <ProjectGrid />
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
