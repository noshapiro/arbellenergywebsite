import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionChip } from "@/components/ui/SectionChip";

const techFeatures = [
  {
    badge: "MEG",
    title: "Multiple Exciton Generation",
    body: "Quantum dots produce multiple electrical charges from a single photon — a physical phenomenon impossible in silicon. This is the core efficiency breakthrough that no silicon iteration can replicate.",
  },
  {
    badge: "INK",
    title: "Pre-Made Crystal Ink",
    body: "Crystal formation is separated from device fabrication. This eliminates the fragile scaling step that makes perovskite commercially impractical. Arbell simply switches between existing coating methods — no new infrastructure.",
  },
  {
    badge: "IP",
    title: "Protected Architecture",
    body: "Global patent portfolio covering Arbell's novel single-junction multi-chromatic QD architecture. Granted in Israel. Pending in US and EU. IP strategy led by Ruud Peters — former Philips Chief IP Officer, 2× IP Hall of Fame inductee.",
  },
];

export function Technology() {
  return (
    <section id="technology" className="bg-white px-6 py-24 md:px-12 md:py-[96px]">
      <RevealWrapper>
        <SectionChip>Competitive Landscape</SectionChip>
      </RevealWrapper>
      <RevealWrapper delay={0.08}>
        <h2
          className="mb-3.5 text-ink font-extrabold leading-[1.05] tracking-[-1.8px]"
          style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
        >
          Where <em className="font-serif font-normal italic text-sun">Arbell stands</em>
          <br />
          against every alternative
        </h2>
      </RevealWrapper>
      <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14">
        <RevealWrapper delay={0.08}>
          <div className="overflow-hidden rounded-[var(--r-xl)] border border-[var(--border)] bg-bg">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border-b border-[var(--border)] bg-bg2 px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted">
                    Technology
                  </th>
                  <th className="border-b border-[var(--border)] bg-bg2 px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted">
                    Eff. Limit
                  </th>
                  <th className="border-b border-[var(--border)] bg-bg2 px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted">
                    Durability
                  </th>
                  <th className="border-b border-[var(--border)] bg-bg2 px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted">
                    Mfg. Cost
                  </th>
                  <th className="border-b border-[var(--border)] bg-bg2 px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted">
                    Flexible
                  </th>
                  <th className="border-b border-[var(--border)] bg-ink px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-white/70">
                    Arbell QD
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-semibold text-ink">
                    Silicon Standard
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-medium text-muted">
                    30%
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-medium text-muted">
                    20–25yr
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-medium text-muted">
                    $$$
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-[15px] text-[var(--border2)]">
                    ✗
                  </td>
                  <td
                    rowSpan={3}
                    className="border-b border-[var(--border)] bg-[var(--sun-light)] px-5 py-4 text-center align-middle font-bold text-[var(--sun-dark)]"
                  >
                    <div className="text-[36px] font-extrabold tracking-tight text-[var(--sun-dark)]">
                      90%
                    </div>
                    <div className="my-1 text-[11px] text-muted">
                      Theoretical limit
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="inline-block whitespace-nowrap rounded-md border border-[#B8E8D0] bg-[var(--green-bg)] px-3 py-0.5 text-[11px] font-bold text-green">
                        ✓ Flexible
                      </span>
                      <span className="inline-block whitespace-nowrap rounded-md border border-[#B8E8D0] bg-[var(--green-bg)] px-3 py-0.5 text-[11px] font-bold text-green">
                        ✓ Transparent
                      </span>
                      <span className="inline-block whitespace-nowrap rounded-md border border-[#B8E8D0] bg-[var(--green-bg)] px-3 py-0.5 text-[11px] font-bold text-green">
                        ✓ 15yr tested
                      </span>
                      <span className="inline-block whitespace-nowrap rounded-md border border-[#B8E8D0] bg-[var(--green-bg)] px-3 py-0.5 text-[11px] font-bold text-green">
                        ✓ Low cost $
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-semibold text-ink">
                    Silicon Multi-Junction
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-medium text-muted">
                    45–60%
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-medium text-muted">
                    10–15yr
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-sm font-medium text-muted">
                    $$$$
                  </td>
                  <td className="border-b border-[var(--border)] px-5 py-4 text-[15px] text-[var(--border2)]">
                    ✗
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 text-sm font-semibold text-ink">
                    Perovskite
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-muted">
                    50%
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-muted">
                    ~1 year
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-muted">
                    $$
                  </td>
                  <td className="px-5 py-4 text-[15px] text-green">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </RevealWrapper>
        <div className="flex flex-col gap-4">
          {techFeatures.map((tf, i) => (
            <RevealWrapper key={tf.badge} delay={0.16 + i * 0.08}>
              <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-bg p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border2)] hover:shadow-[var(--shadow)]">
                <div className="mb-2.5 flex items-center gap-3">
                  <span className="rounded-lg border border-[var(--sun-mid)] bg-[var(--sun-light)] px-2.5 py-1 text-[11px] font-extrabold tracking-wider text-[var(--sun-dark)]">
                    {tf.badge}
                  </span>
                  <span className="text-[15px] font-bold text-ink">{tf.title}</span>
                </div>
                <p className="text-[13px] leading-[1.6] text-muted">{tf.body}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
