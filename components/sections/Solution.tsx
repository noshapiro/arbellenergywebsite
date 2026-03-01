import {
  Zap,
  Printer,
  Layers,
  ShieldCheck,
  Target,
  Factory,
  FileText,
} from "lucide-react";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";
import { EfficiencyBars } from "@/components/ui/EfficiencyBars";

const svItems = [
  {
    Icon: Zap,
    title: "MEG Effect",
    desc: "1 photon generates 2+ electrons. Silicon can only produce 1.",
  },
  {
    Icon: Printer,
    title: "Printed at 85°C",
    desc: "Roll-to-roll ink process. Silicon requires 1,400°C furnaces.",
  },
  {
    Icon: Layers,
    title: "Ultra-Thin Film",
    desc: "30nm transparent layer. Flexible, lightweight, any surface.",
  },
  {
    Icon: ShieldCheck,
    title: "15yr Durability",
    desc: "TNO-validated. 15× longer than perovskite alternatives.",
  },
];

const pillars = [
  {
    Icon: Target,
    title: "Up to 90% Conversion Efficiency",
    body: "3× beyond silicon's physical limit. Tunable bandgap absorbs the full spectrum from UV to near-infrared. Multiple Exciton Generation produces 2+ electrons per photon.",
  },
  {
    Icon: Factory,
    title: "Low-Cost & Scalable Manufacturing",
    body: "Non-silicon, ink-based production. Roll-to-roll printing at 85°C using existing factory infrastructure. No complex crystal growth. Pre-made nanocrystals — just switch coating methods.",
  },
  {
    Icon: Layers,
    title: "Light, Flexible & Transparent",
    body: "Ultra-thin 30nm film integrates into glass, vehicles, curved structures. Transparent variants enable BIPV. A 25-acre farm's output in a building facade.",
  },
  {
    Icon: FileText,
    title: "Globally Protected IP",
    body: "Novel single-junction multi-chromatic QD architecture. Granted patents in Israel. Pending in US and EU. Endorsed by IP Hall of Fame inductee Ruud Peters (ex-Philips Chief IP Officer).",
  },
];

export function Solution() {
  return (
    <section id="solution" className="bg-bg px-6 py-24 md:px-12 md:py-[96px]">
      <RevealWrapper>
        <SectionChip>The Solution</SectionChip>
      </RevealWrapper>
      <RevealWrapper delay={0.08}>
        <h2
          className="mb-3.5 text-ink font-extrabold leading-[1.05] tracking-[-1.8px]"
          style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
        >
          <em className="font-serif font-normal italic text-sun">Quantum dot film.</em>
          <br />
          Printed like ink.
          <br />
          Powers everything.
        </h2>
      </RevealWrapper>
      <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14">
        <RevealWrapper delay={0.08}>
          <div className="overflow-hidden rounded-[var(--r-xl)] border border-[var(--border)] bg-white shadow-[var(--shadow)]">
            <div className="border-b border-[var(--border)] p-7" style={{ background: "linear-gradient(135deg, var(--sun-light), var(--sun-mid))" }}>
              <EfficiencyBars />
            </div>
            <div className="grid grid-cols-2 gap-4 p-6 md:p-7">
              {svItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[var(--r)] border border-[var(--border)] bg-bg p-4 transition-[border-color] duration-200 hover:border-[var(--border2)]"
                >
                  <div className="mb-2 text-xl">
                  <item.Icon size={18} strokeWidth={1.75} className="text-inherit" />
                </div>
                  <div className="mb-0.5 text-[13px] font-bold text-ink">{item.title}</div>
                  <div className="text-xs leading-[1.5] text-muted">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </RevealWrapper>
        <div className="solution-content">
          <RevealWrapper delay={0.16}>
            <p className="mb-7 max-w-[560px] text-base leading-[1.65] text-muted">
              Using the quantum dot effect, Arbell has engineered a solar ink that
              overcomes every core limitation of today&apos;s photovoltaic technology —
              not incrementally, but categorically.
            </p>
          </RevealWrapper>
          <div className="flex flex-col gap-0">
            {pillars.map((p, i) => (
              <RevealWrapper key={p.title} delay={0.24 + i * 0.08}>
                <div className="flex gap-4 border-b border-[var(--border)] py-5 last:border-b-0">
                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--sun-mid)] bg-[var(--sun-light)] text-lg">
                    <p.Icon size={18} strokeWidth={1.75} className="text-inherit" />
                  </div>
                  <div>
                    <div className="mb-0.5 text-[15px] font-bold text-ink">{p.title}</div>
                    <div className="text-[13px] leading-[1.6] text-muted">{p.body}</div>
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
