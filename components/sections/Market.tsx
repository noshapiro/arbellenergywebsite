import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { FarmSlider } from "@/components/ui/FarmSlider";

export function Market() {
  return (
    <section id="market" className="bg-bg px-6 py-24 md:px-12 md:py-[96px]">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-3">
        <RevealWrapper delay={0.08}>
          <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-white p-6 md:p-7">
            <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-muted">
              The Commodity Trap
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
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
            <p className="mt-2 text-[13px] font-bold text-[var(--sun-dark)]">
              Arbell breaks this cycle with performance that cannot be
              commoditized.
            </p>
          </div>
        </RevealWrapper>
        <RevealWrapper delay={0.08}>
          <FarmSlider />
        </RevealWrapper>
      </div>
    </section>
  );
}
