import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-[#F3F0E9] py-36">
      <Container size="narrow" className="space-y-6 text-center">
        <p className="font-technical text-[11px] uppercase tracking-[0.26em] text-[#A6A198]">
          404 · Page Not Found
        </p>
        <h1 className="font-editorial text-5xl font-light text-[#252521] sm:text-6xl">
          This room does not exist.
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-[#51463C]">
          The page or project folio you requested has moved or is no longer
          archived at this address.
        </p>
        <div className="flex justify-center pt-4">
          <Button href="/">Return Home</Button>
        </div>
      </Container>
    </section>
  );
}
