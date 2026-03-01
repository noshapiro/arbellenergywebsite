"use client";

import { useState } from "react";
import Image from "next/image";

const partners = [
  { logo: "/partners/Solliance-logo-large.png", name: "Solliance" },
  { logo: "/partners/TNO.logo.png", name: "TNO · innovation for life" },
  { logo: "/partners/Innovation_authority_logo.png", name: "Israel Innovation Authority" },
  { logo: "/partners/esil.png", name: "ESIL" },
  { logo: "/partners/panta.png", name: "Panta Capital" },
  { logo: "/partners/civiclabsjpg.png", name: "CivicLabs" },
  { logo: "/partners/ngv.png", name: "NGV Nextgear Ventures" },
  { logo: "/partners/creations-vc-logo.png", name: "Creations VC" },
  { logo: "/partners/drive.png", name: "DRIVE TLV" },
];

function PartnerCard({ logo, name }: { logo: string; name: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-[var(--r-lg)] border border-[var(--border)] bg-white px-6 py-5 shadow-[var(--shadow)] transition-[border-color,box-shadow] duration-200 hover:border-[var(--border2)] hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
      style={{ minWidth: "200px", height: "88px" }}
    >
      {imgError ? (
        <span className="text-center text-[13px] font-bold tracking-tight text-ink2">
          {name}
        </span>
      ) : (
        <div className="relative h-12 w-full max-w-[160px]">
          <Image
            src={logo}
            alt={name}
            fill
            className="object-contain object-center"
            sizes="160px"
            unoptimized
            onError={() => setImgError(true)}
          />
        </div>
      )}
    </div>
  );
}

export function LogosBar() {
  return (
    <section className="border-b border-[var(--border)] bg-white px-6 py-14 md:px-12 md:py-16">
      <div className="mx-auto max-w-[720px] text-center">
        <h2 className="mb-2 text-[28px] font-extrabold tracking-tight text-ink md:text-[32px]">
          Partners
        </h2>
        <p className="text-base text-muted">
          Backed by leading innovation and energy partners.
        </p>
      </div>
      <div className="relative mt-10 overflow-hidden">
        <div
          className="flex w-max gap-4"
          style={{
            animation: "marquee-left 35s linear infinite",
          }}
        >
          {[...partners, ...partners].map((item, i) => (
            <PartnerCard
              key={`${item.name}-${i}`}
              logo={item.logo}
              name={item.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
