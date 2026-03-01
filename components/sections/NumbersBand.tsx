"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";

const cells = [
  {
    value: 90,
    suffix: "%",
    label: "Theoretical efficiency",
    desc: "3× beyond silicon's physical 30% limit. Enabled by Multiple Exciton Generation.",
    isCount: true,
    decimals: 0,
  },
  {
    value: 6,
    suffix: "×",
    label: "Farm profit multiplier",
    desc: "25-acre PV farm: $100K profit today → $860K with Arbell. Same land.",
    isCount: true,
    decimals: 0,
  },
  {
    value: 3.6,
    prefix: "$",
    suffix: "B",
    label: "Retrofit SAM · 2026",
    desc: "230M degrading panels. Arbell sticker: $16 vs $100 for new panel replacement.",
    isCount: true,
    decimals: 1,
  },
  {
    value: "$3.3",
    suffix: "M",
    label: "Raised to date",
    desc: "Backed by strategic and institutional investors. $8M Seed Round now open.",
    isCount: false,
  },
];

export function NumbersBand() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.15,
    margin: "0px 0px -80px 0px",
  });

  return (
    <section id="numbers" className="bg-ink px-6 py-[72px] text-white md:px-12" ref={ref}>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-xl)] border border-white/10 bg-white/[0.07] md:grid-cols-4">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="bg-ink p-8 text-white transition-colors duration-200 hover:bg-[#1a1a18] md:px-9 md:py-10"
          >
            <div
              className="mb-2.5 font-extrabold leading-none text-sun"
              style={{
                fontSize: "clamp(44px, 5vw, 64px)",
                letterSpacing: "-2px",
              }}
            >
              {cell.isCount && inView ? (
                <>
                  {cell.prefix}
                  <CountUp
                    target={cell.value as number}
                    decimals={cell.decimals ?? 0}
                    start={inView}
                    className="text-sun"
                  />
                  <span className="text-sun" style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}>
                    {cell.suffix}
                  </span>
                </>
              ) : !cell.isCount ? (
                <>
                  <span className="text-sun">$3.3</span>
                  <span className="text-sun" style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}>M</span>
                </>
              ) : (
                <>
                  <span className="text-sun">0</span>
                  <span className="text-sun" style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}>
                    {cell.suffix}
                  </span>
                </>
              )}
            </div>
            <div className="mb-1 text-[15px] font-semibold text-white/80">
              {cell.label}
            </div>
            <div className="text-xs leading-[1.5] text-white/60">{cell.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
