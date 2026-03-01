"use client";

import { useEffect, useState } from "react";

type CountUpProps = {
  target: number;
  duration?: number;
  decimals?: number;
  start?: boolean;
  className?: string;
};

export function CountUp({
  target,
  duration = 1400,
  decimals = 0,
  start = true,
  className,
}: CountUpProps) {
  const [value, setValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!start || hasAnimated) return;
    setHasAnimated(true);
    const startVal = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (target - startVal) * easeOut;
      setValue(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration, hasAnimated]);

  const display =
    decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toString();

  return <span className={className}>{display}</span>;
}
