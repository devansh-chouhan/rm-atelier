import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { buildMetadata, buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { STUDIO_INFO } from "@/data/studio";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return buildMetadata({
      title: "Project Not Found",
      description: "The requested architectural project could not be located.",
      path: `/collection/${slug}`,
    });
  }

  return buildMetadata({
    title: `${project.title} (${project.location})`,
    description: project.shortDescription,
    path: `/collection/${project.slug}`,
    image: project.coverImage,
    type: "article",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortDescription,
    dateCreated: project.year,
    locationCreated: {
      "@type": "Place",
      name: `${project.location}, ${project.country}`,
    },
    creator: {
      "@type": "Organization",
      name: STUDIO_INFO.name,
      url: SITE_URL,
    },
    image: `${SITE_URL}${project.coverImage}`,
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Collection", path: "/collection" },
    { name: project.title, path: `/collection/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Project Header */}
      <article className="bg-[#F3F0E9] pt-36 lg:pt-44">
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
                <Link href="/collection" className="hover:text-[#252521]">
                  Collection
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#252521]">{project.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                {project.number} · {project.category} · {project.location},{" "}
                {project.country} · {project.year}
              </p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
              >
                {project.title}
              </TextReveal>
            </div>
            <p className="text-base leading-relaxed text-[#51463C] lg:col-span-4">
              {project.intro}
            </p>
          </div>
        </Container>

        {/* Full-width Architectural Plate */}
        <Container size="wide" className="pb-20 lg:pb-28">
          <ImageReveal immediate className="aspect-[16/10] w-full">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              preload
              sizes="100vw"
              quality={85}
              className="object-cover"
            />
          </ImageReveal>
        </Container>

        {/* Concept, Story & Specifications */}
        <Container size="wide" className="border-t border-[#D7D0C5] py-20 lg:py-28">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Specs Column */}
            <aside className="space-y-10 lg:col-span-4">
              <div>
                <p className="mb-4 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Project Specifications
                </p>
                <dl className="divide-y divide-[#D7D0C5] border-y border-[#D7D0C5]">
                  {project.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                    >
                      <dt className="font-technical text-[11px] uppercase tracking-[0.16em] text-[#A6A198]">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-[#252521]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <p className="mb-4 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Material Palette
                </p>
                <ul className="space-y-2.5 text-sm text-[#51463C]">
                  {project.materials.map((mat) => (
                    <li
                      key={mat}
                      className="border-l border-[#51463C]/35 pl-3.5"
                    >
                      {mat}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Furniture &amp; Custom Objects
                </p>
                <ul className="space-y-2.5 text-sm text-[#51463C]">
                  {project.furnitureDetails.map((item) => (
                    <li
                      key={item}
                      className="border-l border-[#D7D0C5] pl-3.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Editorial Narrative */}
            <div className="space-y-12 lg:col-span-7 lg:col-start-6">
              <div className="space-y-4">
                <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                  Architectural Concept
                </p>
                <h2 className="font-editorial text-3xl font-light leading-snug text-[#252521] sm:text-4xl">
                  {project.concept}
                </h2>
              </div>

              <div className="space-y-6 border-t border-[#D7D0C5] pt-10 text-base leading-[1.85] text-[#51463C]">
                <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
                  Project Narrative
                </p>
                {project.story.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4">
                <Button href={`/enquire?project=${encodeURIComponent(project.title)}`}>
                  Enquire About a Similar Commission
                </Button>
              </div>
            </div>
          </div>
        </Container>

        {/* Image Gallery */}
        <Container size="wide" className="border-t border-[#D7D0C5] py-20 lg:py-28">
          <div className="mb-12 flex items-baseline justify-between">
            <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#51463C]">
              Architectural Plates &amp; Details
            </p>
            <p className="font-technical text-[11px] text-[#A6A198]">
              {String(project.gallery.length).padStart(2, "0")} Plates
            </p>
          </div>
          <ProjectGallery images={project.gallery} />
        </Container>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Project navigation"
          className="border-t border-[#D7D0C5] bg-[#EBE6DC]/60"
        >
          <Container size="wide">
            <div className="grid grid-cols-1 divide-y divide-[#D7D0C5] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <Link
                href={`/collection/${prevProject.slug}`}
                className="group flex flex-col justify-between py-12 pr-6 transition-colors hover:text-[#51463C]"
              >
                <span className="flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  Previous Commission
                </span>
                <span className="mt-4 font-editorial text-3xl font-light text-[#252521]">
                  {prevProject.title}
                </span>
              </Link>

              <Link
                href={`/collection/${nextProject.slug}`}
                className="group flex flex-col items-end justify-between py-12 pl-6 text-right transition-colors hover:text-[#51463C]"
              >
                <span className="flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Next Commission
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-4 font-editorial text-3xl font-light text-[#252521]">
                  {nextProject.title}
                </span>
              </Link>
            </div>
          </Container>
        </nav>
      </article>
    </>
  );
}
