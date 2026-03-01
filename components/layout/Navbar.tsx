"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useModal } from "@/context/ModalContext";

const navLinks = [
  { href: "#solution", label: "Technology" },
  { href: "#market", label: "Market" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#team", label: "Team" },
  { href: "#news", label: "News" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openInvestorForm } = useModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="sticky top-0 z-[100] flex h-[68px] items-center justify-between border-b border-[var(--border)] px-6 md:px-12"
      style={{
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(20px)",
        boxShadow: scrolled ? "0 1px 0 var(--border)" : undefined,
      }}
    >
      <Link
        href="#"
        className="flex items-center gap-2.5 no-underline"
      >
        <Image
          src="/arbell-logo.png"
          alt="Arbell Energy"
          width={182}
          height={42}
          className="h-[42px] w-auto"
          priority
          unoptimized
        />
      </Link>

      <div className="hidden items-center gap-0.5 md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-lg px-3.5 py-1.5 text-sm font-medium text-muted transition-colors duration-[0.18s] hover:bg-bg2 hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => { setOpen(false); openInvestorForm(); }}
          className="ml-3 rounded-[10px] bg-ink px-5 py-2 text-[13px] font-bold tracking-tight text-white shadow-[0_1px_2px_rgba(0,0,0,0.15)] transition-all duration-200 hover:bg-ink2 hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
          style={{ transform: "translateY(0)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Investor Deck →
        </button>
      </div>

      <button
        type="button"
        aria-label="Toggle menu"
        className="flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-6 w-6" />
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[101] bg-white/95 backdrop-blur-xl md:hidden"
          aria-modal
          role="dialog"
        >
          <div className="flex h-[68px] items-center justify-between px-6">
            <span className="text-[15px] font-bold text-ink">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center text-ink"
              onClick={() => setOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex flex-col gap-1 px-6 pt-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg py-3 text-lg font-medium text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              className="mt-4 inline-flex rounded-[10px] bg-ink px-5 py-3 text-[13px] font-bold text-white"
              onClick={() => { setOpen(false); openInvestorForm(); }}
            >
              Investor Deck →
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
