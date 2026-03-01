"use client";

import { motion } from "framer-motion";

type RevealWrapperProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

export function RevealWrapper({ children, delay = 0, className }: RevealWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
