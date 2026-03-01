"use client";

import Image from "next/image";
import { Trophy, Medal, Globe, Rocket, Briefcase } from "lucide-react";
import { useState } from "react";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";

// Логотипы над карточками: положите в public/images/recognition/
// ecomotion-logo.png, honda-logo.png, startup-tank-logo.png, space-logo.png, investors-logo.png
const awards = [
  {
    Icon: Trophy,
    logo: "/images/recognition/ecomotion-logo.png",
    name: "1st Place · EcoMotion 2023",
    sub: "Leading mobility innovation competition",
  },
  {
    Icon: Medal,
    logo: "/images/recognition/honda-logo.png",
    name: "Honda Xcelerator Ventures Winner",
    sub: "2050 Vision Challenge",
  },
  {
    Icon: Globe,
    logo: "/images/recognition/startup-tank-logo.png",
    name: "1st Place · Startup Tank Climate Tech 2023",
    sub: "Top-ranked global climate tech investor pitch",
  },
  {
    Icon: Rocket,
    logo: "/images/recognition/space-logo.png",
    name: "Space Innovation Finalist",
    sub: "Space-grade solar breakthrough",
  },
  {
    Icon: Briefcase,
    logo: "/images/recognition/investors-logo.png",
    name: "Backed by Strategic Investors",
    sub: "$3.3M raised · Institutional + strategic",
  },
];

function AwardCard({
  award,
  index,
}: {
  award: (typeof awards)[number];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const Icon = award.Icon;
  const showLogo = award.logo && !imgError;

  return (
    <RevealWrapper delay={0.08 + index * 0.05}>
      <div className="flex min-w-0 cursor-default flex-col overflow-hidden rounded-[var(--r)] border border-[var(--border)] bg-bg transition-all duration-200 hover:border-[var(--border2)] hover:shadow-[var(--shadow)]">
        <div className="relative flex h-[56px] w-full items-center justify-center border-b border-[var(--border)] bg-white px-2 py-2 md:h-[64px]">
          {showLogo ? (
            <Image
              src={award.logo!}
              alt=""
              fill
              className="object-contain object-center p-2"
              sizes="(max-width: 640px) 50vw, 20vw"
              onError={() => setImgError(true)}
            />
          ) : (
            <Icon size={24} strokeWidth={1.75} className="text-muted md:size-6" />
          )}
        </div>
        <div className="min-w-0 px-3 py-2.5 md:px-4">
          <div className="truncate text-[11px] font-bold text-ink md:text-[12px]">{award.name}</div>
          <div className="truncate text-[10px] text-muted md:text-[11px]">{award.sub}</div>
        </div>
      </div>
    </RevealWrapper>
  );
}

export function Awards() {
  return (
    <section
      id="awards"
      className="border-t border-[var(--border)] bg-white px-6 py-14 md:px-12 md:py-[56px]"
    >
      <RevealWrapper>
        <SectionChip>Recognition</SectionChip>
      </RevealWrapper>
      <div className="mt-6 grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 md:gap-3">
        {awards.map((award, i) => (
          <AwardCard key={award.name} award={award} index={i} />
        ))}
      </div>
    </section>
  );
}
