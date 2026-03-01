"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { InvestorForm } from "@/components/ui/InvestorForm";

type ModalContextValue = {
  openInvestorForm: () => void;
};

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [formOpen, setFormOpen] = useState(false);
  const openInvestorForm = useCallback(() => setFormOpen(true), []);

  return (
    <ModalContext.Provider value={{ openInvestorForm }}>
      {children}
      <InvestorForm open={formOpen} onClose={() => setFormOpen(false)} />
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}
