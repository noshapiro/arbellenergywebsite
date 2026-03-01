import Image from "next/image";
import { Trophy, Medal, Globe, Rocket, Briefcase } from "lucide-react";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";

// Логотип или иллюстрация: положите файл в public/images/recognition-logo.png (или .jpg)
const RECOGNITION_IMAGE = "/images/recognition-logo.png";

const awards = [
  {
    Icon: Trophy,
    name: "1st Place · EcoMotion 2023",
    sub: "Leading mobility innovation competition",
  },
  {
    Icon: Medal,
    name: "Honda Xcelerator Ventures Winner",
    sub: "2050 Vision Challenge",
  },
  {
    Icon: Globe,
    name: "1st Place · Startup Tank Climate Tech 2023",
    sub: "Top-ranked global climate tech investor pitch",
  },
  {
    Icon: Rocket,
    name: "Space Innovation Finalist",
    sub: "Space-grade solar breakthrough",
  },
  {
    Icon: Briefcase,
    name: "Backed by Strategic Investors",
    sub: "$3.3M raised · Institutional + strategic",
  },
];

export function Awards() {
  return (
    <section
      id="awards"
      className="border-t border-[var(--border)] bg-white px-6 py-14 md:px-12 md:py-[56px]"
    >
      <RevealWrapper>
        <SectionChip>Recognition</SectionChip>
      </RevealWrapper>
      <RevealWrapper delay={0.06}>
        <div className="relative mx-auto mt-8 h-[80px] w-full max-w-[280px] overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-bg">
          <Image
            src={RECOGNITION_IMAGE}
            alt="Recognition"
            fill
            className="object-contain object-center"
            sizes="280px"
          />
        </div>
      </RevealWrapper>
      <div className="mt-6 grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 md:gap-3">
        {awards.map((award, i) => {
          const Icon = award.Icon;
          return (
            <RevealWrapper key={award.name} delay={0.08 + i * 0.05}>
              <div className="flex min-w-0 cursor-default items-center gap-2 rounded-[var(--r)] border border-[var(--border)] bg-bg px-3 py-2.5 transition-all duration-200 hover:border-[var(--border2)] hover:shadow-[var(--shadow)] md:gap-2.5 md:px-4">
                <Icon size={14} strokeWidth={1.75} className="shrink-0 text-inherit md:size-4" />
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-bold text-ink md:text-[12px]">{award.name}</div>
                  <div className="truncate text-[10px] text-muted md:text-[11px]">{award.sub}</div>
                </div>
              </div>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
