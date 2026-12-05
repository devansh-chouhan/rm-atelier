import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/animations/ImageReveal";

export function SelectedWorks() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section
      aria-labelledby="selected-works-heading"
      className="border-b border-[#D7D0C5] bg-[#F3F0E9] py-24 lg:py-36"
    >
      <Container size="wide">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-24 lg:flex-row lg:items-end">
          <div id="selected-works-heading">
            <SectionHeading
              eyebrow="01 / Selected Works"
              title="Architecture tuned to light, stone, and quiet habitation."
            />
          </div>
          <Link
            href="/collection"
            className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#252521]"
          >
            <span>Explore Full Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="space-y-24 lg:space-y-32">
          {/* Row 1: Tall 7-col left + Wide 4-col right offset */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {featured[0] && (
              <article className="group lg:col-span-6">
                <Link
                  href={`/collection/${featured[0].slug}`}
                  data-cursor="view"
                  className="block space-y-5"
                >
                  <ImageReveal parallax className="aspect-[4/5] w-full">
                    <Image
                      src={featured[0].coverImage}
                      alt={featured[0].coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </ImageReveal>
                  <div className="flex items-baseline justify-between border-b border-[#D7D0C5] pb-4">
                    <div>
                      <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                        {featured[0].number} · {featured[0].category}
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-light text-[#252521] transition-colors group-hover:text-[#51463C]">
                        {featured[0].title}
                      </h3>
                    </div>
                    <p className="font-technical text-xs text-[#51463C]">
                      {featured[0].location}, {featured[0].year}
                    </p>
                  </div>
                  <p className="max-w-lg text-sm leading-relaxed text-[#51463C]">
                    {featured[0].shortDescription}
                  </p>
                </Link>
              </article>
            )}

            {featured[1] && (
              <article className="group lg:col-span-5 lg:col-start-8 lg:mt-24">
                <Link
                  href={`/collection/${featured[1].slug}`}
                  data-cursor="view"
                  className="block space-y-5"
                >
                  <ImageReveal parallax className="aspect-[16/10] w-full">
                    <Image
                      src={featured[1].coverImage}
                      alt={featured[1].coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </ImageReveal>
                  <div className="flex items-baseline justify-between border-b border-[#D7D0C5] pb-4">
                    <div>
                      <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                        {featured[1].number} · {featured[1].category}
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-light text-[#252521] transition-colors group-hover:text-[#51463C]">
                        {featured[1].title}
                      </h3>
                    </div>
                    <p className="font-technical text-xs text-[#51463C]">
                      {featured[1].location}, {featured[1].year}
                    </p>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-[#51463C]">
                    {featured[1].shortDescription}
                  </p>
                </Link>
              </article>
            )}
          </div>

          {/* Row 2: Wide 7-col left + Portrait 4-col right */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
            {featured[3] && (
              <article className="group lg:col-span-7">
                <Link
                  href={`/collection/${featured[3].slug}`}
                  data-cursor="view"
                  className="block space-y-5"
                >
                  <ImageReveal parallax className="aspect-[16/10] w-full">
                    <Image
                      src={featured[3].coverImage}
                      alt={featured[3].coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </ImageReveal>
                  <div className="flex items-baseline justify-between border-b border-[#D7D0C5] pb-4">
                    <div>
                      <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                        {featured[3].number} · {featured[3].category}
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-light text-[#252521] transition-colors group-hover:text-[#51463C]">
                        {featured[3].title}
                      </h3>
                    </div>
                    <p className="font-technical text-xs text-[#51463C]">
                      {featured[3].location}, {featured[3].year}
                    </p>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-[#51463C]">
                    {featured[3].shortDescription}
                  </p>
                </Link>
              </article>
            )}

            {featured[2] && (
              <article className="group lg:col-span-4 lg:col-start-9">
                <Link
                  href={`/collection/${featured[2].slug}`}
                  data-cursor="view"
                  className="block space-y-5"
                >
                  <ImageReveal parallax className="aspect-[3/4] w-full">
                    <Image
                      src={featured[2].coverImage}
                      alt={featured[2].coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </ImageReveal>
                  <div className="flex items-baseline justify-between border-b border-[#D7D0C5] pb-4">
                    <div>
                      <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
                        {featured[2].number} · {featured[2].category}
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-light text-[#252521] transition-colors group-hover:text-[#51463C]">
                        {featured[2].title}
                      </h3>
                    </div>
                    <p className="font-technical text-xs text-[#51463C]">
                      {featured[2].location}, {featured[2].year}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#51463C]">
                    {featured[2].shortDescription}
                  </p>
                </Link>
              </article>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
