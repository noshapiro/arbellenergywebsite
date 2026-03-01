export function SectionChip({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg2)] px-3 py-1 text-xs font-semibold tracking-wide text-muted mb-[18px]"
      style={{ letterSpacing: "0.1px" }}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-sun"
        aria-hidden
      />
      {children}
    </div>
  );
}
