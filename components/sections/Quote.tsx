import Image from "next/image";
import { FlaskConical } from "lucide-react";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

// TNO building photo: place your image at public/images/tno-building.jpg (or .png)
const TNO_BUILDING_IMAGE = "/images/tno-building.jpg";

export function Quote() {
  return (
    <section
      id="quote"
      className="border-y border-[var(--sun-mid)] bg-[var(--sun-light)] px-6 py-20 md:px-12 md:py-[80px]"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="text-center">
          <RevealWrapper>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-1.5 text-xs font-bold text-ink2 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
              <FlaskConical size={14} strokeWidth={1.75} className="text-inherit" /> TNO · Europe&apos;s Leading Solar Research Institute
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.08}>
            <p
              className="mb-7 font-serif text-ink italic leading-[1.35]"
              style={{ fontSize: "clamp(24px, 3.5vw, 38px)" }}
            >
              &quot;Arbell Energy are the{" "}
              <span className="text-[var(--sun-dark)]">&apos;holy grail&apos;</span> —
              the first scalable solar cell concept exploiting{" "}
              <span className="text-[var(--sun-dark)]">
                multi-exciton generation.
              </span>
              &quot;
            </p>
          </RevealWrapper>
          <RevealWrapper delay={0.16}>
            <div className="my-4 h-0.5 w-10 rounded-full bg-sun mx-auto" />
          </RevealWrapper>
          <RevealWrapper delay={0.16}>
            <p className="text-sm font-semibold text-muted">
              TNO Official Statement · CETP Application & Research Report · 3+ Year
              Partnership
            </p>
          </RevealWrapper>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col gap-4">
            <RevealWrapper delay={0.2}>
              <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-white p-5 text-left">
                <p className="mb-2.5 font-serif text-[15px] font-semibold italic leading-[1.5] text-ink">
                  &quot;This is a breakthrough on a global scale by an inventor who
                  managed to break a barrier that had stood unbroken for nearly half
                  a century.&quot;
                </p>
                <p className="text-xs font-bold text-[var(--sun-dark)]">
                  Prof. Ilan Shalish
                </p>
                <p className="text-[11px] text-muted">
                  Former Harvard Research Associate · Ben-Gurion University ECE
                </p>
              </div>
            </RevealWrapper>
            <RevealWrapper delay={0.24}>
              <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-white p-5 text-left">
                <div className="mb-3 text-[11px] font-bold uppercase tracking-wider text-muted">
                  Why TNO&apos;s Endorsement Matters
                </div>
                <p className="text-sm leading-[1.6] text-muted">
                  TNO is Europe&apos;s top independent statutory research organization for
                  solar energy. Their formal endorsement is not a marketing claim —
                  it is a scientific institution&apos;s assessed conclusion on
                  technological readiness.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md border border-[#B8E8D0] bg-[var(--green-bg)] px-2 py-0.5 text-[11px] font-bold text-green">
                    Unbiased Validation
                  </span>
                  <span className="rounded-md border border-[#B8E8D0] bg-[var(--green-bg)] px-2 py-0.5 text-[11px] font-bold text-green">
                    De-risk R&D
                  </span>
                  <span className="rounded-md border border-[#B8E8D0] bg-[var(--green-bg)] px-2 py-0.5 text-[11px] font-bold text-green">
                    3+ Years
                  </span>
                </div>
              </div>
            </RevealWrapper>
          </div>
          <RevealWrapper delay={0.2}>
            <div className="h-full min-h-[320px] overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-white shadow-[var(--shadow)] text-left lg:min-h-[400px]">
              <div className="relative aspect-[4/3] w-full bg-bg2 lg:aspect-[5/3]">
                <Image
                  src={TNO_BUILDING_IMAGE}
                  alt="TNO — Netherlands Organisation for Applied Scientific Research"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="border-t border-[var(--border)] px-6 py-5">
                <p className="text-lg font-bold text-ink">TNO</p>
                <p className="mt-1 text-[14px] leading-snug text-muted">
                  Netherlands Organisation for Applied Scientific Research — Solar
                  Energy program
                </p>
                <p className="mt-3 text-[14px] italic leading-snug text-muted">
                  This partnership gives Arbell access to world-class photovoltaic
                  expertise and a structured pathway from innovation toward
                  industrialization.
                </p>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
