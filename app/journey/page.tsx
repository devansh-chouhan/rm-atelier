import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { JourneyProcessTimeline } from "@/components/sections/JourneyProcessTimeline";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { STUDIO_INFO } from "@/data/studio";
import { buildMetadata, buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "The Atelier — Our Journey",
  description:
    "The story, architectural philosophy, creative process, and founder behind RM Atelier.",
  path: "/journey",
  image: "/images/studio-founder.jpg",
});

export default function JourneyPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: STUDIO_INFO.designer.name,
    jobTitle: STUDIO_INFO.designer.role,
    worksFor: {
      "@type": "Organization",
      name: STUDIO_INFO.name,
      url: SITE_URL,
    },
    url: `${SITE_URL}/journey`,
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "The Journey", path: "/journey" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Editorial Page Header */}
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
              <li className="text-[#252521]">The Journey</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-8">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                Est. {STUDIO_INFO.foundedYear} · Clerkenwell, London
              </p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
              >
                Architecture as an intimate study of daily life.
              </TextReveal>
            </div>
            <p className="text-sm leading-relaxed text-[#51463C] lg:col-span-4 lg:pb-2">
              {STUDIO_INFO.philosophyExcerpt}
            </p>
          </div>
        </Container>
      </section>

      {/* Section 1: The Studio */}
      <section className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-20 lg:py-32">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="01 / The Studio"
                title="Origins & Spatial Approach"
              />
            </div>

            <div className="space-y-7 text-base leading-[1.8] text-[#51463C] lg:col-span-7 lg:col-start-6">
              {STUDIO_INFO.story.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-lg text-[#252521]" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2: The Designer */}
      <section className="border-b border-[#D7D0C5] bg-[#EBE6DC]/65 py-20 lg:py-32">
        <Container size="wide">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ImageReveal parallax className="aspect-[4/5] w-full">
                <Image
                  src={STUDIO_INFO.designer.portrait}
                  alt={STUDIO_INFO.designer.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div className="mt-5 flex items-baseline justify-between border-b border-[#D7D0C5] pb-4">
                <div>
                  <h2 className="font-editorial text-2xl font-light text-[#252521]">
                    {STUDIO_INFO.designer.name}
                  </h2>
                  <p className="text-xs text-[#51463C]">
                    {STUDIO_INFO.designer.role}
                  </p>
                </div>
                <p className="font-technical text-[10px] uppercase tracking-[0.16em] text-[#A6A198]">
                  {STUDIO_INFO.designer.credentials}
                </p>
              </div>
            </div>

            <div className="space-y-10 lg:col-span-6 lg:col-start-7">
              <SectionHeading
                eyebrow="02 / The Principal Architect"
                title="Bridging Nordic tectonics with tactile European craft."
              />

              <div className="space-y-5 text-base leading-[1.8] text-[#51463C]">
                {STUDIO_INFO.designer.biography.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p>{STUDIO_INFO.designer.perspective}</p>
              </div>

              <div className="border-t border-[#D7D0C5] pt-8">
                <p className="mb-4 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Architectural Influences &amp; References
                </p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {STUDIO_INFO.designer.influences.map((inf) => (
                    <li
                      key={inf}
                      className="border-l border-[#51463C]/35 pl-4 text-sm text-[#252521]"
                    >
                      {inf}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Design Philosophy */}
      <section className="border-b border-[#D7D0C5] bg-[#252521] py-20 text-[#F3F0E9] lg:py-32">
        <Container size="wide">
          <div className="mb-16 max-w-2xl space-y-4">
            <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#A6A198]">
              03 / Design Philosophy
            </p>
            <h2 className="font-editorial text-4xl font-light leading-[1.08] text-[#F3F0E9] sm:text-5xl">
              Six principles governing every surface and joint.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px bg-[#F3F0E9]/15 md:grid-cols-2 lg:grid-cols-3">
            {STUDIO_INFO.principles.map((item) => (
              <article
                key={item.number}
                className="flex flex-col justify-between bg-[#252521] p-8 lg:p-10"
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-technical text-xs text-[#A6A198]">
                      {item.number}
                    </span>
                    <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#D7D0C5]/75">
                      {item.subtitle}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl font-light text-[#F3F0E9]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-8 text-sm leading-relaxed text-[#D7D0C5]/80">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 4: The Process */}
      <section className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-20 lg:py-32">
        <Container size="wide">
          <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="04 / The Process"
              title="From first site study to finished room."
              subtitle="Seven sequential phases ensuring drawings, material sourcing, and artisan craftsmanship stay in alignment."
            />
            <p className="font-technical text-[11px] uppercase tracking-[0.18em] text-[#A6A198]">
              RIBA-Aligned Studio Workflow
            </p>
          </div>

          <JourneyProcessTimeline stages={STUDIO_INFO.process} />
        </Container>
      </section>

      {/* Section 5: Studio Imagery */}
      <section className="border-b border-[#D7D0C5] bg-[#EBE6DC]/50 py-20 lg:py-32">
        <Container size="wide">
          <div className="mb-16">
            <SectionHeading
              eyebrow="05 / Inside The Studio"
              title="Drawings, quarry stones, and workshop prototypes."
            />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {STUDIO_INFO.studioImagery.map((img, idx) => {
              const colSpan =
                idx === 0
                  ? "lg:col-span-7"
                  : idx === 1
                    ? "lg:col-span-5"
                    : idx === 2
                      ? "lg:col-span-5"
                      : "lg:col-span-7";
              const aspectClass =
                img.aspect === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]";

              return (
                <figure key={img.id} className={`${colSpan} space-y-4`}>
                  <ImageReveal parallax className={`${aspectClass} w-full`}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                  </ImageReveal>
                  <figcaption className="flex items-baseline justify-between border-b border-[#D7D0C5] pb-3">
                    <span className="text-sm text-[#51463C]">{img.caption}</span>
                    <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#A6A198]">
                      {img.category}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
