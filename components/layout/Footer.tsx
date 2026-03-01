import Link from "next/link";
import Image from "next/image";

const technologyLinks = [
  { href: "#solution", label: "Overview" },
  { href: "#technology", label: "How Quantum Dots Work" },
  { href: "#solution", label: "Manufacturing Advantage" },
];

const solutionsLinks = [
  { href: "#deployment-frontiers", label: "Utility-Scale PV" },
  { href: "#deployment-frontiers", label: "BIPV & Architecture" },
  { href: "#deployment-frontiers", label: "Agrivoltaics" },
  { href: "#deployment-frontiers", label: "Retrofit Films" },
];

const companyLinks = [
  { href: "#quote", label: "Partners" },
  { href: "#solution", label: "About" },
  { href: "#team", label: "Team" },
  { href: "#news", label: "News" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-14 text-white md:px-12 md:py-16">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-12">
        <div className="max-w-[320px]">
          <Link href="#" className="mb-4 inline-block">
            <Image
              src="/arbell-logo.png"
              alt="Arbell Energy"
              width={160}
              height={38}
              className="h-[38px] w-auto brightness-0 invert"
              unoptimized
            />
          </Link>
          <p className="text-[14px] leading-[1.6] text-white/80">
            Developing next-generation quantum-dot thin-film solar technology for
            a world that needs solar everywhere.
          </p>
        </div>
        <nav className="flex flex-col gap-1">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/70">
            Technology
          </div>
          {technologyLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[14px] text-white/85 no-underline transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <nav className="flex flex-col gap-1">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/70">
            Solutions
          </div>
          {solutionsLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[14px] text-white/85 no-underline transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <nav className="flex flex-col gap-1">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/70">
            Company
          </div>
          {companyLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[14px] text-white/85 no-underline transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-12 max-w-[1100px] border-t border-white/10 pt-6 text-center md:mt-14 md:text-left">
        <p className="text-[13px] text-white/60">
          © {new Date().getFullYear()} Arbell Energy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
