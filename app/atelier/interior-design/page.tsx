import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ATELIER_SERVICES } from "@/data/services";
import { ServiceDetailView } from "@/components/atelier/ServiceDetailView";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

const service = ATELIER_SERVICES.find((s) => s.slug === "interior-design");

export const metadata: Metadata = service
  ? buildMetadata({
      title: `${service.title} — Atelier`,
      description: service.overview,
      path: "/atelier/interior-design",
      image: service.heroImage,
    })
  : {};

export default function InteriorDesignPage() {
  if (!service) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Atelier", path: "/atelier" },
    { name: service.title, path: "/atelier/interior-design" },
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
