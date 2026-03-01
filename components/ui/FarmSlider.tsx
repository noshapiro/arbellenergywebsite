"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";

function calcFarmProfit(eff: number): number {
  const baseRevenue = 635;
  const baseCost = 535;
  const revenueMultiplier = eff / 22;
  const panelCostSaving = 120;
  const newRevenue = baseRevenue * revenueMultiplier;
  const newCost = baseCost - panelCostSaving;
  return Math.max(0, Math.round(newRevenue - newCost));
}

const MAX_PROFIT = 900;
const existingProfit = 100;

export function FarmSlider({ compact }: { compact?: boolean }) {
  const [efficiency, setEfficiency] = useState(22);

  const profit = useCallback(
    () => calcFarmProfit(efficiency),
    [efficiency]
  );
  const arbellProfit = profit();

  const existingH = Math.max(8, (existingProfit / MAX_PROFIT) * 96);
  const arbellH = Math.max(8, (arbellProfit / MAX_PROFIT) * 96);

  return (
    <div
      className={`rounded-[var(--r-xl)] border border-[var(--border)] bg-white shadow-[var(--shadow)] ${
        compact ? "p-4 md:p-5" : "p-6 md:p-8"
      }`}
    >
      <div className="mb-1 flex items-center gap-2">
        <span className={`font-bold text-ink ${compact ? "text-[14px]" : "text-[15px]"}`}>
          Live Farm Profit Model
        </span>
        <span className="rounded-full border border-[#B8E8D0] bg-[var(--green-bg)] px-2 py-0.5 text-[10px] font-bold tracking-wider text-green">
          ● LIVE
        </span>
      </div>
      <p className={`text-xs text-muted ${compact ? "mb-3" : "mb-5"}`}>
        Adjust efficiency to see farm economics change in real time
      </p>
      <div className="mb-2 flex items-center gap-3">
        <span className="min-w-[120px] text-xs font-semibold text-muted">
          Panel efficiency
        </span>
        <input
          type="range"
          min={22}
          max={90}
          value={efficiency}
          onChange={(e) => setEfficiency(Number(e.target.value))}
          className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--border2)] outline-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-ink [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.3)]"
        />
        <span className="min-w-[40px] text-right text-base font-extrabold text-sun">
          {efficiency}%
        </span>
      </div>
      <div className={`flex gap-3 ${compact ? "mt-5" : "mt-8"}`}>
        <div className="flex-1 text-center">
          <div
            className="flex h-[100px] items-end justify-center pb-2"
          >
            <motion.div
              className="relative w-12 rounded-t-md border border-[var(--border)] bg-bg2"
              animate={{ height: existingH }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="absolute -top-[26px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-extrabold text-ink">
                $100K
              </span>
            </motion.div>
          </div>
          <div className="text-xs font-semibold text-muted">Existing</div>
          <div className="text-[11px] text-[var(--border2)]">
            22% efficiency
          </div>
        </div>
        <div className="flex-1 text-center">
          <div className="flex h-[100px] items-end justify-center pb-2">
            <motion.div
              className="relative w-12 rounded-t-md bg-gradient-to-b from-sun to-[var(--sun-dark)]"
              animate={{ height: arbellH }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="absolute -top-[26px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-extrabold text-[var(--sun-dark)]">
                ${arbellProfit}K
              </span>
            </motion.div>
          </div>
          <div className="text-xs font-extrabold text-[var(--sun-dark)]">
            Arbell
          </div>
          <div className="text-[11px] text-[var(--border2)]">
            {efficiency}% eff.
          </div>
        </div>
      </div>
      <p className={`text-[11px] text-muted ${compact ? "mt-2" : "mt-2.5"}`}>
        ¹ 25 Acre US PV farm · 25% capacity factor · $58/MWh · 25% panel cost
        reduction with Arbell
      </p>
    </div>
  );
}
