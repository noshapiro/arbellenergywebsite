import Image from "next/image";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

// Add your images to public/images/deployment/ — see that folder's README for filenames
const frontiers = [
  {
    id: "utility-scale-pv",
    chip: "UTILITY SCALE",
    title: "Higher Land Productivity. Better ROI.",
    description:
      "For utility developers, Arbell's technology targets significantly higher energy output per square meter than conventional panels — improving land economics and project returns from the same footprint.",
    image: "/images/deployment/utility-scale.jpg",
  },
  {
    id: "bipv-facades",
    chip: "BIPV & ARCHITECTURE",
    title: "Energy-Generating Glass. No Compromise on Design.",
    description:
      "A transparent solar film compatible with building facades and low-E glass — enabling architects and developers to integrate clean energy generation without sacrificing light transmission or architectural intent.",
    image: "/images/deployment/bipv-facades.jpg",
  },
  {
    id: "agrivoltaics",
    chip: "AGRIVOLTAICS",
    title: "Solar and Agriculture, Together.",
    description:
      "Spectral tunability allows the film to be optimized for plant growth wavelengths while capturing energy from others — enabling energy generation and agricultural productivity to co-exist on the same land.",
    image: "/images/deployment/agrivoltaics.jpg",
  },
  {
    id: "retrofit-films",
    chip: "RETROFIT FILMS",
    title: "Restore. Don't Replace.",
    description:
      "Transparent retrofit films applied to existing solar installations can recover efficiency lost to panel degradation — a cost-effective upgrade path for solar asset owners with large installed bases.",
    image: "/images/deployment/retrofit-films.jpg",
  },
];

export function DeploymentFrontiers() {
  return (
    <section
      id="deployment-frontiers"
      className="bg-bg px-6 py-24 md:px-12 md:py-[96px]"
    >
      <RevealWrapper>
        <h2
          className="mb-3.5 text-ink font-extrabold leading-[1.05] tracking-[-1.8px]"
          style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
        >
          Four Deployment Frontiers
        </h2>
      </RevealWrapper>
      <RevealWrapper delay={0.08}>
        <p className="mb-14 max-w-[640px] text-[17px] leading-[1.65] text-muted">
          A single technology platform addresses utility-scale PV, BIPV facades,
          agrivoltaics, and retrofit films — enabling partners to unlock
          multiple market verticals without multiple materials strategies.
        </p>
      </RevealWrapper>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
        {frontiers.map((item, i) => (
          <RevealWrapper key={item.id} delay={0.08 + i * 0.08} className="h-full min-h-0">
            <article className="group flex h-full flex-col overflow-hidden rounded-[var(--r-xl)] border border-[var(--border)] bg-white shadow-[var(--shadow)] transition-all duration-200 hover:border-[var(--border2)] hover:shadow-[var(--shadow-lg)]">
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-bg2">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {item.chip}
                </span>
              </div>
              <div className="flex flex-1 flex-col border-t border-[var(--border)] px-5 py-5">
                <h3 className="mb-2 text-[16px] font-bold leading-tight tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="text-[14px] font-normal leading-[1.55] text-muted">
                  {item.description}
                </p>
              </div>
            </article>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
