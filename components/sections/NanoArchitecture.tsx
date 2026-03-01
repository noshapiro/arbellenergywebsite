import Image from "next/image";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

// Замените фото: положите файл в public/images/nanocrystal-architecture.jpg (или .png)
const SECTION_IMAGE = "/images/nanocrystal-architecture.jpg";

export function NanoArchitecture() {
  return (
    <section
      id="architecture"
      className="bg-ink px-6 py-24 text-white md:px-12 md:py-[96px]"
    >
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <RevealWrapper>
            <h2
              className="mb-2 font-extrabold leading-[1.1] tracking-[-1.5px] text-sun"
              style={{ fontSize: "clamp(28px, 3.5vw, 42px)" }}
            >
              New architecture
            </h2>
          </RevealWrapper>
          <RevealWrapper delay={0.06}>
            <p
              className="mb-6 text-[18px] font-medium leading-snug text-white/90"
              style={{ fontSize: "clamp(17px, 2vw, 20px)" }}
            >
              for a NanoCrystal based solar cell
            </p>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <p className="mb-4 text-[15px] leading-[1.7] text-white/75">
              We revolutionized NanoCrystals&apos; PV design by printing
              quantum-dot solar inks into lightweight, flexible, and transparent
              solar panels. This approach surpasses traditional limitations,
              allowing our film to be applied to diverse surfaces, including
              glass, vehicles, and curved structures where rigid panels are
              unsuitable.
            </p>
          </RevealWrapper>
          <RevealWrapper delay={0.14}>
            <p className="text-[15px] leading-[1.7] text-white/75">
              As cities pursue sustainability and electrification, our solution
              provides high efficiency without compromising design, resulting in
              superior performance.
            </p>
          </RevealWrapper>
        </div>
        <RevealWrapper delay={0.12} className="flex justify-center lg:justify-end">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--r-xl)] border border-white/15 bg-white/5 shadow-[var(--shadow-lg)]">
            <Image
              src={SECTION_IMAGE}
              alt="NanoCrystal solar cell — quantum-dot ink and flexible film"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 55vw"
            />
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
