import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rmatelier.example";

export const STUDIO_BRAND_NAME = "RM Atelier";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path,
  image = "/images/hero-living.jpg",
  type = "website",
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} — ${STUDIO_BRAND_NAME}`,
      description,
      url: canonicalUrl,
      siteName: STUDIO_BRAND_NAME,
      type,
      images: [
        {
          url: imageUrl,
          width: 1600,
          height: 1000,
          alt: `${title} — ${STUDIO_BRAND_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${STUDIO_BRAND_NAME}`,
      description,
      images: [imageUrl],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
