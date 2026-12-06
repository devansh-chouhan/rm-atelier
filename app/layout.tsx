import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/animations/PageTransition";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { InitialLoader } from "@/components/animations/InitialLoader";
import { SITE_URL, STUDIO_BRAND_NAME } from "@/lib/seo";
import { STUDIO_INFO } from "@/data/studio";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${STUDIO_BRAND_NAME} — Interior Architecture & Bespoke Objects`,
    template: `%s — ${STUDIO_BRAND_NAME}`,
  },
  description: STUDIO_INFO.heroSupporting,
  openGraph: {
    title: `${STUDIO_BRAND_NAME} — Interior Architecture & Bespoke Objects`,
    description: STUDIO_INFO.heroSupporting,
    url: SITE_URL,
    siteName: STUDIO_BRAND_NAME,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/hero-living.jpg`,
        width: 1600,
        height: 900,
        alt: `${STUDIO_BRAND_NAME} architectural interior living space`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STUDIO_BRAND_NAME} — Interior Architecture & Bespoke Objects`,
    description: STUDIO_INFO.heroSupporting,
    images: [`${SITE_URL}/images/hero-living.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: STUDIO_INFO.name,
    url: SITE_URL,
    description: STUDIO_INFO.heroSupporting,
    foundingDate: STUDIO_INFO.foundedYear,
    founder: {
      "@type": "Person",
      name: STUDIO_INFO.designer.name,
      jobTitle: STUDIO_INFO.designer.role,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: STUDIO_INFO.contact.addressLine1,
      addressLocality: "London",
      addressCountry: "GB",
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full bg-[#F3F0E9] text-[#252521] antialiased selection:bg-[#51463C] selection:text-[#F3F0E9]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#252521] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#F3F0E9]"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <InitialLoader />
        <CustomCursor />
        <Navbar />
        <PageTransition>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
