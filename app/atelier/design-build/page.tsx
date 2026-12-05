import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ATELIER_SERVICES } from "@/data/services";
import { ServiceDetailView } from "@/components/atelier/ServiceDetailView";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

const service = ATELIER_SERVICES.find((s) => s.slug === "design-build");

export const metadata: Metadata = service
  ? buildMetadata({
      title: `${service.title} — Atelier`,
      description: service.overview,
      path: "/atelier/design-build",
      image: service.heroImage,
    })
  : {};

export default function DesignBuildPage() {
  if (!service) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Atelier", path: "/atelier" },
    { name: service.title, path: "/atelier/design-build" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ServiceDetailView service={service} />
    </>
  );
}
