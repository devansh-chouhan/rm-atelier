import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { PhilosophyQuoteBand } from "@/components/sections/PhilosophyQuoteBand";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { StudioIntroduction } from "@/components/sections/StudioIntroduction";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { FurnitureShowcase } from "@/components/sections/FurnitureShowcase";
import { BrandBookPreview } from "@/components/sections/BrandBookPreview";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buildMetadata } from "@/lib/seo";
import { STUDIO_INFO } from "@/data/studio";

export const metadata: Metadata = buildMetadata({
  title: `${STUDIO_INFO.name} — Luxury Lifestyle & Interior Architecture`,
  description:
    "The interior design practice of R. Malvi — bespoke spaces, architectural curation, and custom furniture crafted for timeless living.",
  path: "/",
  image: "/images/hero-living.jpg",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <PhilosophyQuoteBand />
      <SelectedWorks />
      <StudioIntroduction />
      <ServicesOverview />
      <FurnitureShowcase />
      <BrandBookPreview />
      <FinalCTA />
    </>
  );
}
