import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { TextReveal } from "@/components/animations/TextReveal";

export function StudioIntroduction() {
  return (
    <section
      aria-labelledby="studio-intro-heading"
      className="border-b border-[#D7D0C5] bg-[#EBE6DC]/55 py-24 lg:py-36"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <ImageReveal className="aspect-[4/5] w-full">
              <Image
                src={STUDIO_INFO.designer.portrait}
                alt={STUDIO_INFO.designer.portraitAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </ImageReveal>
            <p className="mt-4 font-technical text-[11px] uppercase tracking-[0.18em] text-[#A6A198]">
              {STUDIO_INFO.designer.name} · {STUDIO_INFO.designer.role}
            </p>
          </div>

          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#51463C]">
              02 / Studio Philosophy
            </p>

            <TextReveal
              as="h2"
              mode="words"
              className="font-editorial text-4xl font-light leading-[1.08] tracking-[-0.015em] text-[#252521] sm:text-5xl"
            >
              Quiet permanence over fleeting ornament.
            </TextReveal>

            <p
              id="studio-intro-heading"
              className="text-base leading-relaxed text-[#51463C] sm:text-lg"
            >
              {STUDIO_INFO.philosophyExcerpt}
            </p>

            <blockquote className="border-l border-[#51463C]/40 pl-6 font-editorial text-2xl italic font-light leading-snug text-[#252521]">
              “{STUDIO_INFO.designer.quote}”
            </blockquote>

            <div className="pt-2">
              <Link
                href="/journey"
                className="editorial-link font-technical text-xs uppercase tracking-[0.2em] text-[#252521]"
              >
                <span>Read The Journey</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
