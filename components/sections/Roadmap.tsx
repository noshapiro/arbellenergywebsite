import Image from "next/image";
import { Check, Circle } from "lucide-react";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";

// Изображение процесса производства: загрузите в public/images/roadmap-manufacturing.jpg (или .png)
const MANUFACTURING_IMAGE = "/images/roadmap-manufacturing.jpg";

const steps = [
  {
    state: "done" as const,
    date: "2021",
    title: "Research Start",
    desc: "Begin nanocrystal QD architecture for solar applications",
    trl: "TRL 2",
    trlClass: "done",
  },
  {
    state: "done" as const,
    date: "Q4 2023",
    title: "First Device",
    desc: "3×3cm · 2.5% eff · 85% transparent · 30nm thin",
    trl: "TRL 3",
    trlClass: "done",
  },
  {
    state: "done" as const,
    date: "Q3–Q4 2024",
    title: "Scale-Up + Durability",
    desc: "15×15cm device. 15-year lifespan validated",
    trl: "TRL 5",
    trlClass: "done",
  },
  {
    state: "now" as const,
    date: "NOW · Q4 2025",
    title: "Materials Optimization",
    desc: "NW University collaboration. Advanced materials for efficiency + lifespan boost",
    trl: "TRL 5",
    trlClass: "now",
  },
  {
    state: "future" as const,
    date: "Q4 2026",
    title: "Transparent 8%",
    desc: "Retrofit-ready technology. First beachhead market entry",
    trl: "TRL 6",
    trlClass: "",
  },
  {
    state: "future" as const,
    date: "Q2 2027",
    title: "25% Efficiency",
    desc: "Outcompete silicon. Path to 45–55% demonstrated",
    trl: "TRL 8",
    trlClass: "",
  },
  {
    state: "future" as const,
    date: "Q1 2028",
    title: "Mfg. Ready",
    desc: "R2R machine models. Large-scale OEM partner deployment",
    trl: "TRL 9",
    trlClass: "",
  },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="bg-white px-6 py-24 md:px-12 md:py-[96px]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch md:gap-8">
        <div className="flex flex-col">
          <RevealWrapper>
            <SectionChip>Technology Roadmap</SectionChip>
          </RevealWrapper>
          <RevealWrapper delay={0.08}>
            <h2
              className="mt-3.5 text-ink font-extrabold leading-[1.05] tracking-[-1.8px] md:mt-4"
              style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
            >
              From lab to <em className="font-serif font-normal italic text-sun">manufacturing.</em>
              <br />
              Milestone by milestone.
            </h2>
          </RevealWrapper>
        </div>
        <RevealWrapper delay={0.12} className="min-h-[200px] md:min-h-0">
          <div className="relative h-full min-h-[200px] w-full overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-bg md:min-h-[220px]">
            <Image
              src={MANUFACTURING_IMAGE}
              alt="Manufacturing process"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </RevealWrapper>
      </div>
      <div className="mt-14 flex gap-3 overflow-x-auto pb-2">
        {steps.map((step) => (
          <div
            key={step.title}
            className="relative flex min-w-[140px] flex-1 flex-col"
          >
            <div
              className="absolute top-3.5 left-1/2 z-0 h-px w-full bg-[var(--border)] last:hidden"
              style={{ transform: "translateX(0)" }}
              aria-hidden
            />
            <div className="relative z-[1] mb-3.5 flex justify-center">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-extrabold
                  ${step.state === "done" ? "border-ink bg-ink text-white" : ""}
                  ${step.state === "now" ? "border-sun bg-sun text-white animate-[pulseRm_2s_ease-in-out_infinite]" : ""}
                  ${step.state === "future" ? "border-[var(--border2)] bg-white text-muted" : ""}`}
                style={
                  step.state === "now"
                    ? {
                        boxShadow: "0 0 0 5px var(--sun-mid)",
                      }
                    : undefined
                }
              >
                {step.state === "done" ? (
                  <Check size={12} strokeWidth={2.5} className="text-inherit" />
                ) : step.state === "now" ? (
                  <Circle size={8} fill="currentColor" strokeWidth={0} className="text-inherit" />
                ) : null}
              </div>
            </div>
            <div
              className={`flex min-h-[140px] flex-1 flex-col rounded-[var(--r)] border p-3.5 transition-all duration-200 hover:border-[var(--border2)] hover:shadow-[var(--shadow)]
                ${step.state === "now" ? "border-[var(--sun-mid)] bg-[var(--sun-light)]" : "border-[var(--border)] bg-bg"}`}
            >
              <div
                className={`mb-1 text-[10px] font-bold uppercase tracking-wider ${
                  step.trlClass === "now" ? "text-sun" : "text-muted"
                }`}
              >
                {step.date}
              </div>
              <div className="mb-0.5 text-[13px] font-bold text-ink">
                {step.title}
              </div>
              <div className="min-h-0 flex-1 text-[11px] leading-[1.5] text-muted">
                {step.desc}
              </div>
              <span
                className={`mt-auto inline-flex w-fit rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider
                  ${step.trlClass === "now" ? "border-[var(--sun-mid)] bg-[rgba(232,131,10,0.12)] text-[var(--sun-dark)]" : ""}
                  ${step.trlClass === "done" ? "border-ink bg-ink text-white" : ""}
                  ${!step.trlClass ? "border-[var(--border)] bg-bg2 text-muted" : ""}`}
              >
                {step.trl}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
        <RevealWrapper className="h-full min-h-0">
          <div className="flex h-full flex-col rounded-[var(--r-lg)] border border-[var(--border)] bg-bg p-6">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">
              Equity Raise
            </div>
            <div className="text-[28px] font-extrabold tracking-tight text-ink">
              $5M
            </div>
            <p className="mt-1 min-h-0 flex-1 text-[13px] text-muted">
              Tech validation · Manufacturing pilot · Market penetration · IP
              expansion
            </p>
          </div>
        </RevealWrapper>
        <RevealWrapper className="h-full min-h-0">
          <div className="flex h-full flex-col rounded-[var(--r-lg)] border border-[var(--border)] bg-bg p-6">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">
              Non-Dilutive Grants
            </div>
            <div className="text-[28px] font-extrabold tracking-tight text-ink">
              $3M
            </div>
            <p className="mt-1 min-h-0 flex-1 text-[13px] text-muted">
              BIRD + EU grant applications in progress. Reduces equity dilution.
            </p>
          </div>
        </RevealWrapper>
        <RevealWrapper className="h-full min-h-0">
          <div className="flex h-full flex-col rounded-[var(--r-lg)] border border-[var(--sun-mid)] bg-[var(--sun-light)] p-6">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--sun-dark)]">
              Outcome in 24 months
            </div>
            <div className="text-[28px] font-extrabold tracking-tight text-[var(--sun-dark)]">
              TRL 5→8
            </div>
            <p className="mt-1 min-h-0 flex-1 text-[13px] text-muted">
              Manufacturing-ready. Validated efficiency. First commercial
              pilots. Series A–ready.
            </p>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
