"use client";

import { useModal } from "@/context/ModalContext";

export function ModalTrigger({
  children,
  className,
  as: Component = "button",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  as?: "button" | "a";
  [key: string]: unknown;
}) {
  const { openInvestorForm } = useModal();

  if (Component === "a") {
    return (
      <a
        href="#cta-final"
        onClick={(e) => {
          e.preventDefault();
          openInvestorForm();
        }}
        className={className}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={openInvestorForm}
      className={className}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
