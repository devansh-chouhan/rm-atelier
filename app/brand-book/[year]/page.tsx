import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, Download } from "lucide-react";
import { BRAND_BOOKS } from "@/data/publications";
import { PROJECTS } from "@/data/projects";
import { FURNITURE_COLLECTION } from "@/data/furniture";
import { STUDIO_INFO } from "@/data/studio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { BrandBookCover } from "@/components/brand-book/BrandBookCover";
import { EditorialReader } from "@/components/brand-book/EditorialReader";
import { buildMetadata, buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export async function generateStaticParams() {
  return BRAND_BOOKS.map((book) => ({ year: book.year }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}): Promise<Metadata> {
  const { year } = await params;
  const edition = BRAND_BOOKS.find((b) => b.year === year);
  if (!edition) {
    return buildMetadata({
      title: "Publication Not Found",
      description: "The requested Brand Book edition could not be located.",
      path: `/brand-book/${year}`,
    });
  }

  return buildMetadata({
    title: `Brand Book ${edition.year}: ${edition.title}`,
    description: edition.intro,
    path: `/brand-book/${edition.year}`,
    image: edition.gallery[0]?.src || "/images/hero-living.jpg",
    type: "article",
  });
}

export default async function BrandBookEditionPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const edition = BRAND_BOOKS.find((b) => b.year === year);
  if (!edition) notFound();

  const featuredProjects = PROJECTS.filter((p) =>
    edition.featuredProjectSlugs.includes(p.slug)
  );
  const featuredFurniture = FURNITURE_COLLECTION.filter((f) =>
    edition.featuredFurnitureIds.includes(f.id)
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `Brand Book ${edition.year}: ${edition.title}`,
    description: edition.intro,
    author: {
      "@type": "Person",
      name: STUDIO_INFO.designer.name,
    },
    publisher: {
      "@type": "Organization",
      name: STUDIO_INFO.name,
      url: SITE_URL,
    },
    datePublished: `${edition.year}-09-15`,
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Brand Book", path: "/brand-book" },
    { name: `Edition ${edition.year}`, path: `/brand-book/${edition.year}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="bg-[#F3F0E9] pt-36 lg:pt-44">
        {/* Edition Hero */}
        <Container size="wide" className="border-b border-[#D7D0C5] pb-20 lg:pb-28">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
              <li>
                <Link href="/" className="hover:text-[#252521]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/brand-book" className="hover:text-[#252521]">
                  Brand Book
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#252521]">Edition {edition.year}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <BrandBookCover edition={edition} size="lg" />
            </div>

            <div className="space-y-8 lg:col-span-6 lg:col-start-7">
              <div className="space-y-3">
                <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                  {edition.editionNumber} · {edition.releaseDate}
                </p>
                <TextReveal
                  as="h1"
                  mode="words"
                  immediate
                  className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
                >
                  {edition.title}
                </TextReveal>
                <p className="font-editorial text-2xl italic font-light text-[#51463C]">
                  {edition.subtitle}
                </p>
              </div>

              <p className="text-base leading-[1.85] text-[#51463C]">
                {edition.intro}
              </p>

              <div className="border-l border-[#51463C]/40 pl-6">
                <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Foreword — {STUDIO_INFO.designer.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#252521]">
                  {edition.designerNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#online-reader"
                  className="inline-flex items-center gap-3 bg-[#252521] px-7 py-4 text-xs uppercase tracking-[0.2em] text-[#F3F0E9] transition-colors hover:bg-[#51463C]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read Publication Online</span>
                </a>

                {edition.pdfUrl ? (
                  <a
                    href={edition.pdfUrl}
                    download
                    className="inline-flex items-center gap-3 border border-[#252521]/40 px-7 py-4 text-xs uppercase tracking-[0.2em] text-[#252521] transition-colors hover:bg-[#252521] hover:text-[#F3F0E9]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <Button
                    href={`/enquire?type=${encodeURIComponent("General Enquiry")}&project=${encodeURIComponent(`Brand Book ${edition.year} Print / PDF Request`)}`}
                    variant="outline"
                  >
                    Request Archival Print / PDF
                  </Button>
                )}
              </div>

              <p className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#A6A198]">
                {edition.pdfStatusLabel} · {edition.pages}
              </p>
            </div>
          </div>
        </Container>

        {/* Online Editorial Reader */}
        <section
          id="online-reader"
          className="border-b border-[#D7D0C5] bg-[#EBE6DC]/45 py-20 lg:py-32"
        >
          <Container size="wide">
            <div className="mb-14 space-y-2">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                Editorial Articles &amp; Essays
              </p>
              <h2 className="font-editorial text-4xl font-light text-[#252521]">
                Selected writings from Edition {edition.year}.
              </h2>
            </div>

            <EditorialReader articles={edition.articles} />
          </Container>
        </section>

        {/* Featured Projects & Furniture Launches */}
        <section className="border-b border-[#D7D0C5] py-20 lg:py-28">
          <Container size="wide">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-6">
                <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                  Featured Projects in This Issue
                </p>
                <div className="divide-y divide-[#D7D0C5] border-y border-[#D7D0C5]">
                  {featuredProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/collection/${project.slug}`}
                      className="group flex items-baseline justify-between py-5 transition-colors"
                    >
                      <div>
                        <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#A6A198]">
                          {project.location} · {project.category}
                        </span>
                        <h3 className="mt-1 font-editorial text-2xl font-light text-[#252521] group-hover:text-[#51463C]">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#51463C] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-8 lg:col-span-6">
                <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                  Furniture Launches Documented
                </p>
                <div className="divide-y divide-[#D7D0C5] border-y border-[#D7D0C5]">
                  {featuredFurniture.map((piece) => (
                    <Link
                      key={piece.id}
                      href="/atelier/bespoke-furniture"
                      className="group flex items-baseline justify-between py-5 transition-colors"
                    >
                      <div>
                        <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#A6A198]">
                          {piece.edition}
                        </span>
                        <h3 className="mt-1 font-editorial text-2xl font-light text-[#252521] group-hover:text-[#51463C]">
                          {piece.name}
                        </h3>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#51463C] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Photography Gallery */}
        <section className="border-b border-[#D7D0C5] py-20 lg:py-28">
          <Container size="wide">
            <div className="mb-12 flex items-baseline justify-between">
              <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#51463C]">
                Monograph Plates
              </p>
              <span className="font-technical text-[11px] text-[#A6A198]">
                Edition {edition.year}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {edition.gallery.map((plate) => (
                <figure key={plate.caption} className="space-y-3">
                  <ImageReveal className="aspect-[4/5] w-full">
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 32vw"
                      className="object-cover"
                    />
                  </ImageReveal>
                  <figcaption className="font-technical text-[11px] leading-relaxed text-[#51463C]">
                    {plate.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>

        {/* Publication Credits */}
        <section className="bg-[#EBE6DC]/60 py-16 lg:py-24">
          <Container size="wide">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                  Colophon &amp; Credits
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-light text-[#252521]">
                  Publication Credits
                </h2>
              </div>
              <dl className="divide-y divide-[#D7D0C5] border-y border-[#D7D0C5] lg:col-span-7 lg:col-start-6">
                {edition.credits.map((credit) => (
                  <div
                    key={credit.role}
                    className="flex items-baseline justify-between py-4 text-sm"
                  >
                    <dt className="font-technical text-[11px] uppercase tracking-[0.16em] text-[#A6A198]">
                      {credit.role}
                    </dt>
                    <dd className="text-[#252521]">{credit.name}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>
      </article>
    </>
  );
}
