"use client";

import Image from "next/image";
import { Linkedin } from "lucide-react";
import { useState } from "react";

type Member = {
  initials: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedin?: string;
};

export function TeamMemberCard({ member }: { member: Member }) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = member.photo && !imgError;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[var(--r-xl)] border border-[var(--border)] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border2)] hover:shadow-[var(--shadow)]">
      <div className="relative mb-3.5 h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[14px] border border-[var(--border)] bg-bg2">
        {showPhoto ? (
          <Image
            src={member.photo!}
            alt={member.name}
            fill
            className="object-cover"
            sizes="72px"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-lg font-extrabold tracking-tight text-muted">
            {member.initials}
          </div>
        )}
      </div>
      <div className="mb-0.5 text-[14px] font-extrabold leading-tight tracking-tight text-ink">
        {member.name}
      </div>
      <div className="mb-3 inline-flex rounded-md border border-[var(--sun-mid)] bg-[var(--sun-light)] px-2 py-0.5 text-[11px] font-bold text-[var(--sun-dark)]">
        {member.role}
      </div>
      <p className="min-h-0 flex-1 text-xs leading-[1.55] text-muted">{member.bio}</p>
      {member.linkedin ? (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--sun-dark)] transition-colors hover:text-sun"
          aria-label={`${member.name} on LinkedIn`}
        >
          <Linkedin size={14} strokeWidth={2} />
          LinkedIn
        </a>
      ) : null}
    </div>
  );
}
