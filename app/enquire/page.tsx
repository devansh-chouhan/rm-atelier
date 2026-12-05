import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { TextReveal } from "@/components/animations/TextReveal";
import { EnquiryForm } from "@/components/enquire/EnquiryForm";
import { STUDIO_INFO } from "@/data/studio";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Inquire",
  description:
    "Begin a conversation with RM Atelier regarding interior architecture, Design & Build commissions, or bespoke furniture.",
  path: "/enquire",
  image: "/images/studio-process.jpg",
});

async function EnquiryFormWithParams({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; project?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <EnquiryForm
      defaultEnquiryType={resolved.type}
      defaultProjectNote={resolved.project}
    />
  );
}

export default function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; project?: string }>;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Enquire", path: "/enquire" },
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
              <li className="text-[#252521]">Enquire</li>
            </ol>
          </nav>

          <div className="mb-16 grid grid-cols-1 gap-10 border-b border-[#D7D0C5] pb-16 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
                New Commissions &amp; Studio Visits
              </p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                className="font-editorial text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#252521] sm:text-7xl"
              >
                Begin a conversation.
              </TextReveal>
            </div>
            <p className="text-sm leading-relaxed text-[#51463C] lg:col-span-4 lg:pb-2">
              We welcome private clients, architects, and hospitality partners
              to our Clerkenwell studio by appointment to review drawings,
              stone samples, and timber joinery prototypes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Left Studio Info Column */}
            <aside className="space-y-12 lg:col-span-4">
              <div className="space-y-4 border-b border-[#D7D0C5] pb-8">
                <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Studio Address (Editable Placeholder)
                </p>
                <address className="not-italic space-y-1 text-base text-[#252521]">
                  <p>{STUDIO_INFO.contact.addressLine1}</p>
                  <p>{STUDIO_INFO.contact.addressLine2}</p>
                </address>
                <p className="text-xs italic text-[#51463C]">
                  {STUDIO_INFO.contact.addressNote}
                </p>
              </div>

              <div className="space-y-4 border-b border-[#D7D0C5] pb-8">
                <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Direct Contact
                </p>
                <div className="space-y-2 text-sm text-[#51463C]">
                  <p>
                    <span className="block font-technical text-[10px] uppercase tracking-[0.16em] text-[#A6A198]">
                      General &amp; Commissions
                    </span>
                    <a
                      href={`mailto:${STUDIO_INFO.contact.email}`}
                      className="editorial-link text-[#252521]"
                    >
                      {STUDIO_INFO.contact.email}
                    </a>
                  </p>
                  <p>
                    <span className="block font-technical text-[10px] uppercase tracking-[0.16em] text-[#A6A198]">
                      Telephone
                    </span>
                    <span className="text-[#252521]">
                      {STUDIO_INFO.contact.phone}
                    </span>
                  </p>
                  <p>
                    <span className="block font-technical text-[10px] uppercase tracking-[0.16em] text-[#A6A198]">
                      Studio Hours
                    </span>
                    <span>{STUDIO_INFO.contact.hours}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-b border-[#D7D0C5] pb-8">
                <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                  Publications &amp; Social
                </p>
                <ul className="space-y-2 text-sm">
                  {STUDIO_INFO.contact.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-[#252521]"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Studio Location / Map Embed Placeholder */}
              <div className="space-y-3 border border-[#D7D0C5] bg-[#EBE6DC]/60 p-6">
                <div className="flex items-center gap-2 font-technical text-[10px] uppercase tracking-[0.2em] text-[#51463C]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Studio Map Placeholder</span>
                </div>
                <p className="font-editorial text-xl font-light text-[#252521]">
                  Clerkenwell Design District · London
                </p>
                <p className="text-xs leading-relaxed text-[#51463C]">
                  {STUDIO_INFO.contact.coordinatesLabel} — Replace this container
                  with an interactive Google Maps iframe once the final studio
                  street address is confirmed.
                </p>
              </div>
            </aside>

            {/* Right Enquiry Form Column */}
            <div className="lg:col-span-7 lg:col-start-6">
              <Suspense
                fallback={
                  <div className="py-12 font-technical text-xs uppercase tracking-[0.2em] text-[#A6A198]">
                    Loading enquiry brief...
                  </div>
                }
              >
                <EnquiryFormWithParams searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
