import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animations/TextReveal";

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#EBE6DC] py-28 lg:py-40"
    >
      <Container size="narrow" className="text-center">
        <p className="font-technical text-[11px] uppercase tracking-[0.26em] text-[#51463C]">
          Private Commissions · Global Practice
        </p>

        <div id="final-cta-heading" className="mt-6">
          <TextReveal
            as="h2"
            mode="words"
            className="font-editorial text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#252521] sm:text-6xl"
          >
            Have a space or idea in mind?
          </TextReveal>
        </div>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#51463C] sm:text-base">
          We undertake a considered number of residential, hospitality, and
          bespoke furniture commissions each year. Share your site or vision
          with our Clerkenwell studio.
        </p>

        <div className="mt-10 flex justify-center">
          <Button href="/enquire" variant="primary">
            Begin a Conversation
          </Button>
        </div>
      </Container>
    </section>
  );
}
