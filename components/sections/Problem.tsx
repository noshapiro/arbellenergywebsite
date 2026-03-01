import Image from "next/image";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";

// Фото панелей: положите файл в public/images/problem-panels.jpg (или .png)
const PROBLEM_PANELS_IMAGE = "/images/problem-panels.jpg";

const problemCards = [
  {
    num: "01",
    title: "Efficiency Ceiling",
    body: "Silicon converts only ~22% of sunlight. 78% is lost as heat — permanently. This cannot be engineered away within silicon's physics.",
  },
  {
    num: "02",
    title: "Commodity Death Spiral",
    body: "All manufacturers use identical silicon technology. Products are undifferentiated. Top vendors average just 3% net margin. No capital for innovation.",
  },
  {
    num: "03",
    title: "Deployment Constraints",
    body: "Silicon panels are rigid, heavy, and opaque. Buildings, vehicles, and curved structures remain untouched — trillions of deployable surface meters inaccessible.",
  },
];

export function Problem() {
  return (
    <section id="problem" className="bg-white px-6 py-24 md:px-12 md:py-[96px]">
      <RevealWrapper>
        <SectionChip>The Problem</SectionChip>
      </RevealWrapper>
      <RevealWrapper delay={0.08}>
        <h2
          className="mb-3.5 text-ink font-extrabold leading-[1.05] tracking-[-1.8px]"
          style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
        >
          Solar is <em className="font-serif font-normal italic text-sun">infinite.</em>
          <br />
          The technology wasn&apos;t.
        </h2>
      </RevealWrapper>
      <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14">
        <RevealWrapper delay={0.16}>
          <p className="text-[18px] font-normal leading-[1.7] text-muted">
            Silicon solar has dominated for <strong className="font-bold text-ink">60 years</strong>.
            Today it faces three structural limitations that no incremental improvement can solve —
            because they are baked into{" "}
            <strong className="font-bold text-ink">the physics of silicon itself.</strong>
          </p>
          <div className="mt-7 overflow-hidden rounded-[var(--r-xl)] border border-[var(--border)] bg-bg p-7">
            <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-muted">
              The Shockley-Queisser Barrier
            </div>
            <div className="mb-1 text-[28px] font-extrabold tracking-tight text-ink">
              30% <span className="text-base font-medium text-muted">hard ceiling</span>
            </div>
            <p className="mb-5 text-sm leading-[1.65] text-muted">
              A single-junction silicon cell physically cannot convert more than 30% of sunlight.
              Every photon above the bandgap wastes its excess energy as heat. This is not an
              engineering problem — it is a law of physics.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg border border-[var(--border)] bg-bg2 px-3 py-1.5 text-xs font-bold text-muted">
                Silicon today: 20–22%
              </span>
              <span className="rounded-lg border border-[var(--border)] bg-bg2 px-3 py-1.5 text-xs font-bold text-muted">
                Silicon limit: 30%
              </span>
              <span className="rounded-lg border border-[var(--sun-mid)] bg-[var(--sun-light)] px-3 py-1.5 text-xs font-bold text-[var(--sun-dark)]">
                QD potential: 90%
              </span>
            </div>
          </div>
        </RevealWrapper>
        <div className="flex flex-col gap-4">
          <RevealWrapper delay={0.16}>
            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-bg2 shadow-[var(--shadow)] transition-all duration-200 hover:border-[var(--border2)] hover:shadow-[var(--shadow-lg)]">
              <Image
                src={PROBLEM_PANELS_IMAGE}
                alt="Solar panels"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </RevealWrapper>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {problemCards.map((card, i) => (
            <RevealWrapper key={card.num} delay={0.16 + (i + 1) * 0.08}>
              <div
                className="flex aspect-square flex-col gap-2 rounded-[var(--r-lg)] border border-[var(--border)] bg-bg p-4 transition-all duration-200 hover:border-[var(--border2)] hover:shadow-[var(--shadow)] md:p-5"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border)] bg-bg2 text-[11px] font-extrabold text-muted">
                  {card.num}
                </div>
                <div className="min-h-0 flex-1">
                  <div className="mb-0.5 text-[13px] font-bold leading-tight text-ink md:text-[14px]">
                    {card.title}
                  </div>
                  <div className="text-[11px] leading-[1.5] text-muted md:text-xs">
                    {card.body}
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
