"use client";

import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { ModalTrigger } from "@/components/ModalTrigger";

export function CtaFinal() {
  return (
    <section
      id="cta-final"
      className="relative overflow-hidden bg-ink px-6 py-24 text-center text-white md:px-12 md:py-[96px]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 700px 500px at 50% 0%, rgba(232,131,10,0.12) 0%, transparent 60%)",
        }}
        aria-hidden
      />
      <RevealWrapper>
        <div className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white/80">
          <span
            className="h-1.5 w-1.5 rounded-full bg-sun"
            style={{ animation: "pulse 2s infinite" }}
          />
          $8M Seed Round · Strategic Allocations Available
        </div>
      </RevealWrapper>
      <RevealWrapper delay={0.08}>
        <h2
          className="mb-4 font-extrabold leading-none tracking-[-3px] text-white"
          style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
        >
          $8M to prove
          <br />
          what TNO already
          <br />
          <em className="font-serif font-normal italic text-sun">validated.</em>
        </h2>
      </RevealWrapper>
      <RevealWrapper delay={0.16}>
        <p className="mx-auto mb-9 max-w-[560px] text-[17px] font-normal leading-[1.65] text-white/50">
          Five de-risking milestones. 24 months. TRL 5 → TRL 8. First commercial
          pilots. Manufacturing readiness. A Series A on the back of
          independently validated technology.
        </p>
      </RevealWrapper>
      <RevealWrapper delay={0.24}>
        <div className="flex flex-wrap justify-center gap-3">
          <ModalTrigger
            as="a"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-[0_2px_8px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-[#f0ede8] hover:shadow-[0_6px_20px_rgba(0,0,0,0.3)]"
          >
            Request Investor Deck →
          </ModalTrigger>
          <a
            href="mailto:lior@arbellenergy.com"
            className="inline-flex items-center rounded-xl border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/[0.1] hover:border-white/30"
          >
            Partner Inquiry
          </a>
        </div>
      </RevealWrapper>
      <RevealWrapper delay={0.32}>
        <p className="mt-8 text-sm font-medium text-white/35">
          <a
            href="mailto:lior@arbellenergy.com"
            className="text-white/55 no-underline transition-colors hover:text-sun"
          >
            lior@arbellenergy.com
          </a>
          &nbsp;·&nbsp;
          <a
            href="https://www.arbellenergy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/55 no-underline transition-colors hover:text-sun"
          >
            www.arbellenergy.com
          </a>
        </p>
      </RevealWrapper>
    </section>
  );
}
