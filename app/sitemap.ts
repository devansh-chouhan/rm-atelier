import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { ATELIER_SERVICES } from "@/data/services";
import { BRAND_BOOKS } from "@/data/publications";
import { SITE_URL } from "@/lib/seo";

const STATIC_LAST_MODIFIED = "2026-12-01T00:00:00.000Z";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/journey`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/collection`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/atelier`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/brand-book`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/enquire`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.75,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_URL}/collection/${project.slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = ATELIER_SERVICES.map(
    (service) => ({
      url: `${SITE_URL}/atelier/${service.slug}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const publicationRoutes: MetadataRoute.Sitemap = BRAND_BOOKS.map((book) => ({
    url: `${SITE_URL}/brand-book/${book.year}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...serviceRoutes,
    ...publicationRoutes,
  ];
}
