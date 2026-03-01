"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";

const bars = [
  {
    label: "Common Silicon",
    pct: "22% (limit: 30%)",
    width: 22,
    fillClass: "bg-black/25",
  },
  {
    label: "Latest Silicon (Multi-Junction)",
    pct: "45–60% limit",
    width: 55,
    fillClass: "bg-gradient-to-r from-[#C46E00] to-sun",
  },
  {
    label: "Arbell Quantum Dot",
    pct: "Up to 90%",
    width: 90,
    fillClass: "bg-gradient-to-r from-sun to-[#FFB830]",
    labelHighlight: true,
  },
];

export function EfficiencyBars() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className="flex flex-col gap-3.5">
      <div className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[var(--sun-dark)]">
        Efficiency Comparison
      </div>
      {bars.map((bar) => (
        <div key={bar.label} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span
              className={`text-[13px] font-semibold ${bar.labelHighlight ? "text-[var(--sun-dark)] font-extrabold" : "text-ink2"}`}
            >
              {bar.label}
            </span>
            <span
              className={`text-[13px] font-extrabold ${bar.labelHighlight ? "text-[var(--sun-dark)]" : "text-ink"}`}
            >
              {bar.pct}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-[3px] bg-black/[0.08]">
            <motion.div
              className={`h-full rounded-[3px] ${bar.fillClass}`}
              initial={{ width: 0 }}
              animate={{ width: inView ? `${bar.width}%` : 0 }}
              transition={{
                duration: 1.4,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
