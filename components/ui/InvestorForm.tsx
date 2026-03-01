"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const schema = z.object({
  name: z.string().min(1, "Required"),
  organization: z.string().min(1, "Required"),
  role: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  reason: z.enum(["Investor", "Strategic Partner", "Press", "Researcher", "Other"]),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

type InvestorFormProps = {
  open: boolean;
  onClose: () => void;
};

export function InvestorForm({ open, onClose }: InvestorFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      reason: "Investor",
    },
  });

  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: FormData) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.success) {
      setSubmitted(true);
      reset();
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-2xl border border-[var(--border)] bg-white p-8 shadow-[var(--shadow-lg)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute right-4 top-4 rounded-lg p-1 text-muted hover:bg-bg2 hover:text-ink"
              onClick={handleClose}
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="mb-6 text-xl font-bold tracking-tight text-ink">
              Request Investor Deck
            </h3>
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-bg text-green">
                  <svg
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-center font-semibold text-ink">
                  We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-ink">
                    Full Name *
                  </label>
                  <input
                    {...register("name")}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-ink placeholder:text-muted focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                    placeholder="Jane Smith"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-ink">
                    Organization *
                  </label>
                  <input
                    {...register("organization")}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-ink placeholder:text-muted focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                    placeholder="Acme Capital"
                  />
                  {errors.organization && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.organization.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-ink">
                    Role *
                  </label>
                  <input
                    {...register("role")}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-ink placeholder:text-muted focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                    placeholder="Partner"
                  />
                  {errors.role && (
                    <p className="mt-1 text-xs text-red-600">{errors.role.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-ink">
                    Email *
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-ink placeholder:text-muted focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                    placeholder="jane@acme.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-ink">
                    Reason for interest *
                  </label>
                  <select
                    {...register("reason")}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-ink focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                  >
                    <option value="Investor">Investor</option>
                    <option value="Strategic Partner">Strategic Partner</option>
                    <option value="Press">Press</option>
                    <option value="Researcher">Researcher</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-ink">
                    Message
                  </label>
                  <textarea
                    {...register("message")}
                    rows={3}
                    className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-ink placeholder:text-muted focus:border-sun focus:outline-none focus:ring-1 focus:ring-sun"
                    placeholder="Optional"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-ink py-3 text-sm font-bold text-white transition-opacity hover:bg-ink2 disabled:opacity-60"
                >
                  {isSubmitting ? "Sending…" : "Submit"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
