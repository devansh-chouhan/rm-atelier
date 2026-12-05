import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FURNITURE_COLLECTION } from "@/data/furniture";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/animations/ImageReveal";

export function FurnitureShowcase() {
  const pieces = FURNITURE_COLLECTION.slice(0, 3);

  return (
    <section
      aria-labelledby="featured-furniture-heading"
      className="bg-[#252521] py-24 text-[#F3F0E9] lg:py-36"
    >
      <Container size="wide">
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-[#F3F0E9]/15 pb-12 lg:mb-20 lg:flex-row lg:items-end">
          <div id="featured-furniture-heading" className="max-w-2xl space-y-4">
            <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#D7D0C5]">
              04 / Bespoke Objects
            </p>
            <h2 className="font-editorial text-3xl font-light leading-[1.08] tracking-[-0.015em] text-[#F3F0E9] sm:text-5xl">
              Architectural furniture scaled to quiet domestic rituals.
            </h2>
          </div>

          <Link
            href="/atelier/bespoke-furniture"
            className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#F3F0E9]"
          >
            <span>Explore Bespoke Furniture</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Lead piece */}
          {pieces[0] && (
            <article className="group lg:col-span-6">
              <ImageReveal className="aspect-[16/11] w-full bg-[#31312C]">
                <Image
                  src={pieces[0].image}
                  alt={pieces[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </ImageReveal>
              <div className="mt-6 flex flex-col justify-between gap-2 border-b border-[#F3F0E9]/15 pb-5 sm:flex-row sm:items-baseline">
                <div>
                  <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                    {pieces[0].edition}
                  </p>
                  <h3 className="mt-1 font-editorial text-3xl font-light text-[#F3F0E9]">
                    {pieces[0].name}
                  </h3>
                </div>
                <p className="font-technical text-xs text-[#D7D0C5]">
                  {pieces[0].dimensions}
                </p>
              </div>
              <p className="mt-4 text-sm text-[#D7D0C5]/85">
                {pieces[0].materials}
              </p>
            </article>
          )}

          {/* Secondary stacked pieces */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:col-span-6">
            {pieces.slice(1).map((piece) => (
              <article key={piece.id} className="group">
                <ImageReveal className="aspect-[3/4] w-full bg-[#31312C]">
                  <Image
                    src={piece.image}
                    alt={piece.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 24vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </ImageReveal>
                <div className="mt-5 space-y-1.5 border-b border-[#F3F0E9]/15 pb-4">
                  <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#A6A198]">
                    {piece.category}
                  </p>
                  <h3 className="font-editorial text-2xl font-light text-[#F3F0E9]">
                    {piece.name}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#D7D0C5]/80">
                  {piece.materials}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Suppress unused import notice if SectionHeading is kept for clarity */}
        <span className="sr-only">{SectionHeading.name}</span>
      </Container>
    </section>
  );
}
