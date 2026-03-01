import Image from "next/image";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { FarmSlider } from "@/components/ui/FarmSlider";

// Изображение (солнечные панели и т.п.): загрузите в public/images/market-solar-panels.jpg (или .png)
const MARKET_IMAGE = "/images/market-solar-panels.jpg";

export function Market() {
  return (
    <section id="market" className="bg-bg px-6 py-24 md:px-12 md:py-[96px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 md:grid-cols-[1fr,680px] md:items-start md:gap-8">
        <RevealWrapper className="min-h-[140px] md:min-h-[224px]">
          <div className="relative h-full min-h-[140px] w-full overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-bg md:min-h-[224px]">
            <Image
              src={MARKET_IMAGE}
              alt="Solar panels"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </RevealWrapper>
        <div className="flex flex-col gap-2.5">
          <RevealWrapper delay={0.08}>
            <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-white p-4 md:p-5">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">
                The Commodity Trap
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted md:text-[13px]">
                <span>Same tech</span>
                <span className="text-sun">→</span>
                <span>Same products</span>
                <span className="text-sun">→</span>
                <span>Price race</span>
                <span className="text-sun">→</span>
                <span className="font-extrabold text-[var(--sun-dark)]">
                  3% margin
                </span>
              </div>
              <p className="mt-1.5 text-[12px] font-bold text-[var(--sun-dark)] md:text-[13px]">
                Arbell breaks this cycle with performance that cannot be
                commoditized.
              </p>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.08}>
            <FarmSlider compact />
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
