"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Thermometer } from "lucide-react";
import { ModalTrigger } from "@/components/ModalTrigger";

export function Hero() {
  const [videoError, setVideoError] = useState(false);
  return (
    <section
      id="hero"
      className="relative grid min-h-[calc(100vh-68px)] grid-cols-1 items-center gap-12 overflow-hidden border-b border-[var(--border)] bg-white px-6 py-16 md:grid-cols-[1fr_1fr] md:gap-[60px] md:px-12 md:py-[72px] md:pb-20"
    >
      <div
        className="absolute -top-[100px] -right-20 h-[600px] w-[600px] rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle, var(--sun-light) 0%, rgba(253,220,170,0.2) 50%, transparent 75%)",
          pointerEvents: "none",
        }}
        aria-hidden
      />
      <div className="hero-left relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--sun-mid)] bg-[var(--sun-light)] py-1.5 pl-2 pr-3.5 text-xs font-semibold text-[var(--sun-dark)]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-sun"
            style={{ animation: "pulse 2s ease-in-out infinite" }}
          />
          Seed Round Open · $8M · TRL 5
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="mb-5 text-ink font-extrabold leading-[1.05] tracking-[-2.5px]"
          style={{ fontSize: "clamp(44px, 5.5vw, 72px)" }}
        >
          The Silicon Ceiling
          <br />
          Is 30%.
          <br />
          We Built What
          <br />
          Comes <em className="font-serif font-normal italic text-sun">Next.</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="mb-9 max-w-[520px] text-[17px] font-normal leading-[1.65] text-muted"
        >
          Arbell Energy has developed a printed quantum dot solar film that
          surpasses the physical limits of silicon — delivering up to 90%
          conversion efficiency, manufacturable at 85°C on existing coating
          infrastructure.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="mb-[52px] flex flex-wrap items-center gap-3"
        >
          <ModalTrigger
            as="a"
            className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-6 py-3 text-sm font-bold tracking-tight text-white shadow-[0_1px_3px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink2 hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)]"
          >
            Request Investor Deck →
          </ModalTrigger>
          <Link
            href="#solution"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border2)] bg-white px-6 py-3 text-sm font-semibold text-ink no-underline transition-all duration-200 hover:border-ink hover:bg-bg"
          >
            Explore Technology
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="flex overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-bg"
        >
          <div className="h-stat flex-1 border-r border-[var(--border)] px-5 py-4 last:border-r-0">
            <div className="mb-0.5 text-2xl font-extrabold tracking-tight text-ink leading-none">
              <span className="text-sun">90</span>
              <span className="text-base">%</span>
            </div>
            <div className="text-[11px] font-medium leading-snug text-muted">
              Theoretical
              <br />
              efficiency limit
            </div>
          </div>
          <div className="h-stat flex-1 border-r border-[var(--border)] px-5 py-4 last:border-r-0">
            <div className="mb-0.5 text-2xl font-extrabold tracking-tight text-ink leading-none">
              6<span className="text-base text-muted">×</span>
            </div>
            <div className="text-[11px] font-medium leading-snug text-muted">
              Farm profit
              <br />
              multiplier
            </div>
          </div>
          <div className="h-stat flex-1 border-r border-[var(--border)] px-5 py-4 last:border-r-0">
            <div className="mb-0.5 text-2xl font-extrabold tracking-tight text-ink leading-none">
              $3.6<span className="text-base">B</span>
            </div>
            <div className="text-[11px] font-medium leading-snug text-muted">
              Retrofit SAM
              <br />
              2026
            </div>
          </div>
          <div className="h-stat flex-1 px-5 py-4">
            <div className="mb-0.5 text-2xl font-extrabold tracking-tight text-ink leading-none">
              3<span className="text-base text-muted">+</span>
            </div>
            <div className="text-[11px] font-medium leading-snug text-muted">
              Years with
              <br />
              TNO partner
            </div>
          </div>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="hero-visual relative z-[1] hidden md:block"
      >
        <div className="relative overflow-visible">
          {/* Video: fallback to gradient on load/codec error. Prefer .mp4 for Chrome/Firefox. */}
          <div
            className="relative min-h-[280px] overflow-hidden rounded-[28px] shadow-[var(--shadow-lg)]"
            style={{
              width: "min(100%, calc(100vh - 120px))",
              aspectRatio: "1/1",
              isolation: "isolate",
              background: videoError
                ? "linear-gradient(135deg, #FFF5E6 0%, #FFE4A8 40%, #E8830A 100%)"
                : "#fff",
            }}
          >
            {!videoError && (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onError={() => setVideoError(true)}
                className="absolute inset-0 h-full w-full rounded-[28px] object-cover bg-black"
              >
                <source src="/videos/sun.mp4" type="video/mp4" />
                <source src="/videos/sun.mov" type="video/quicktime" />
              </video>
            )}
            {videoError && (
              <div
                className="absolute inset-0 rounded-[28px] opacity-90"
                style={{
                  background:
                    "radial-gradient(ellipse 120% 80% at 50% 20%, #FFD060 0%, #E8830A 40%, #C46E00 70%, #1a1a1a 100%)",
                }}
                aria-hidden
              />
            )}
          </div>
          <motion.div
            animate={{ y: [0, 4, -4, 0] }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 0,
            }}
            className="absolute right-[-24px] top-7 z-[3] rounded-[14px] bg-white/95 p-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.12)] backdrop-blur-[16px]"
          >
            <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted">
              Manufacturing Temp
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--sun-light)] text-base">
                <Thermometer size={16} strokeWidth={1.75} className="text-inherit" />
              </div>
              <div>
                <div className="text-base font-extrabold tracking-tight text-ink">
                  85°C
                </div>
                <div className="text-[11px] text-muted">vs 1,400°C silicon</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
