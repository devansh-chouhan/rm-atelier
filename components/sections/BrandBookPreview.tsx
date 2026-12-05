import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_BOOKS } from "@/data/publications";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BrandBookCover } from "@/components/brand-book/BrandBookCover";

export function BrandBookPreview() {
  const latest = BRAND_BOOKS[0];

  return (
    <section
      aria-labelledby="brand-book-preview-heading"
      className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-24 lg:py-36"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5 lg:col-start-2">
            <Link
              href={`/brand-book/${latest.year}`}
              className="group block"
              data-cursor="view"
            >
              <BrandBookCover edition={latest} size="lg" />
            </Link>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
              05 / The Annual Publication
            </p>

            <h2
              id="brand-book-preview-heading"
              className="font-editorial text-4xl font-light leading-[1.08] tracking-[-0.015em] text-[#252521] sm:text-5xl"
            >
              Brand Book {latest.year}:{" "}
              <span className="italic">{latest.title}</span>
            </h2>

            <p className="text-base leading-relaxed text-[#51463C]">
              Published each autumn, our annual monograph documents completed
              interior architecture, newly commissioned furniture editions,
              quarry material experiments, and candid behind-the-scenes studio
              essays.
            </p>

            <div className="space-y-2 border-y border-[#D7D0C5] py-5 text-xs text-[#51463C]">
              <p className="font-technical uppercase tracking-[0.18em]">
                {latest.editionNumber} · {latest.releaseDate}
              </p>
              <p>{latest.pages}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Button href={`/brand-book/${latest.year}`}>
                Read Edition {latest.year}
              </Button>
              <Link
                href="/brand-book"
                className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#252521]"
              >
                <span>All Annual Editions</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
