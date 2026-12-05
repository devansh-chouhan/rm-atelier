import Image from "next/image";
import type { ProjectGalleryImage } from "@/data/projects";
import { ImageReveal } from "@/components/animations/ImageReveal";

export function ProjectGallery({ images }: { images: ProjectGalleryImage[] }) {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
      {images.map((item, idx) => {
        const span =
          item.layout === "full"
            ? "lg:col-span-12"
            : item.layout === "wide"
              ? "lg:col-span-8"
              : "lg:col-span-5";

        const aspect =
          item.layout === "portrait"
            ? "aspect-[4/5]"
            : item.layout === "full"
              ? "aspect-[16/9]"
              : "aspect-[16/10]";

        return (
          <figure key={`${item.src}-${idx}`} className={`${span} space-y-3`}>
            <ImageReveal parallax className={`${aspect} w-full`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={
                  item.layout === "full"
                    ? "100vw"
                    : item.layout === "wide"
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 1024px) 100vw, 42vw"
                }
                className="object-cover"
              />
            </ImageReveal>
            <figcaption className="font-technical text-[11px] uppercase tracking-[0.16em] text-[#A6A198]">
              {item.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
