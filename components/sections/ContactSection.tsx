"use client";

import { useState } from "react";
import { MapPin, Mail } from "lucide-react";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

const inquiryTypes = [
  "Technology partnership",
  "R&D collaboration",
  "Investment opportunity",
  "Media / Press",
  "Other",
];

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    role: "",
    email: "",
    inquiryType: "",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          organization: formData.organization,
          role: formData.role || "—",
          email: formData.email,
          reason: formData.inquiryType || "General inquiry",
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFormData({ name: "", organization: "", role: "", email: "", inquiryType: "", message: "" });
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-bg px-6 py-24 md:px-12 md:py-[96px]">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <RevealWrapper>
            <h2
              className="mb-4 text-ink font-extrabold leading-[1.1] tracking-[-1.5px]"
              style={{ fontSize: "clamp(28px, 3.5vw, 42px)" }}
            >
              Start a Conversation
            </h2>
          </RevealWrapper>
          <RevealWrapper delay={0.08}>
            <p className="mb-10 max-w-[420px] text-[16px] leading-[1.65] text-muted">
              Whether you&apos;re exploring a technology partnership, R&D collaboration, or
              investment opportunity — we&apos;d like to hear from you.
            </p>
          </RevealWrapper>
          <RevealWrapper delay={0.12}>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--sun-light)] text-sun">
                  <MapPin size={18} strokeWidth={2} />
                </div>
                <div>
                  <div className="mb-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--sun-dark)]">
                    Location
                  </div>
                  <p className="text-[15px] font-medium text-ink2">
                    Dolev St 4, Ra&apos;anana, Israel — MIXER Campus
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--sun-light)] text-sun">
                  <Mail size={18} strokeWidth={2} />
                </div>
                <div>
                  <div className="mb-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--sun-dark)]">
                    Email
                  </div>
                  <a
                    href="mailto:info@arbellenergy.com"
                    className="text-[15px] font-medium text-ink2 underline decoration-[var(--border2)] underline-offset-2 transition-colors hover:text-sun"
                  >
                    info@arbellenergy.com
                  </a>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
        <RevealWrapper delay={0.08}>
          <div className="overflow-hidden rounded-[var(--r-xl)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted">
                    Full name
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted">
                    Company
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Organization"
                    value={formData.organization}
                    onChange={(e) => setFormData((d) => ({ ...d, organization: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted">
                  Email
                </span>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                  className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted">
                  Role (optional)
                </span>
                <input
                  type="text"
                  placeholder="Your role"
                  value={formData.role}
                  onChange={(e) => setFormData((d) => ({ ...d, role: e.target.value }))}
                  className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted">
                  Inquiry type
                </span>
                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData((d) => ({ ...d, inquiryType: e.target.value }))}
                  className="w-full appearance-none rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[15px] text-ink focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                >
                  <option value="">Select an inquiry type</option>
                  {inquiryTypes.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted">
                  Message
                </span>
                <textarea
                  placeholder="Tell us about your application or interest area."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData((d) => ({ ...d, message: e.target.value }))}
                  className="w-full resize-y rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                />
              </label>
              {status === "success" && (
                <p className="text-sm font-medium text-green">Message sent. We&apos;ll be in touch soon.</p>
              )}
              {status === "error" && (
                <p className="text-sm font-medium text-[var(--sun-dark)]">Something went wrong. Please try again or email us.</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_2px_8px_rgba(232,131,10,0.35)] transition-all duration-200 hover:bg-[var(--sun-dark)] hover:shadow-[0_4px_14px_rgba(232,131,10,0.4)] disabled:opacity-70"
              >
                {status === "sending" ? "Sending…" : "Send Message →"}
              </button>
            </form>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
