"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import {
  TAX_CALCULATOR_CONFIG,
  estimateBusinessTaxSavings,
  type EntityType,
} from "@/lib/aldergate-data";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const ENTITY_OPTIONS: { id: EntityType; label: string; sub: string }[] = [
  { id: "llc", label: "LLC", sub: "Single / Multi" },
  { id: "s-corp", label: "S-Corp", sub: "1120-S" },
  { id: "c-corp", label: "C-Corp", sub: "Venture / GAAP" },
  { id: "partnership", label: "Partnership", sub: "1065 / Multi-State" },
];

const USD_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function AnimatedDollar({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  const prefersReducedMotion = useSafeReducedMotion();
  const motionVal = useMotionValue(value);
  const springVal = useSpring(motionVal, {
    stiffness: 160,
    damping: 26,
    restDelta: 1,
  });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    motionVal.set(value);
  }, [value, motionVal, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const unsubscribe = springVal.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
    return unsubscribe;
  }, [springVal, prefersReducedMotion]);

  return (
    <span className={`tabular-nums ${className}`}>
      {USD_FORMATTER.format(display)}
    </span>
  );
}

export function TaxCalculator({ embedded = false }: { embedded?: boolean }) {
  const [entity, setEntity] = useState<EntityType>("llc");
  const [annualProfitUsd, setAnnualProfitUsd] = useState<number>(
    TAX_CALCULATOR_CONFIG.defaultProfitUsd
  );
  const [optimizeScorp, setOptimizeScorp] = useState(true);
  const [includeRetirement, setIncludeRetirement] = useState(true);
  const [includeCredits, setIncludeCredits] = useState(false);

  const result = useMemo(
    () =>
      estimateBusinessTaxSavings({
        annualProfitUsd,
        currentEntity: entity,
        optimizeScorp,
        includeRetirement,
        includeCredits,
      }),
    [annualProfitUsd, entity, optimizeScorp, includeRetirement, includeCredits]
  );

  const rateDropPts = Number(
    (result.currentEffectiveRatePct - result.optimizedEffectiveRatePct).toFixed(1)
  );
  const progressPct =
    ((annualProfitUsd - TAX_CALCULATOR_CONFIG.minProfitUsd) /
      (TAX_CALCULATOR_CONFIG.maxProfitUsd -
        TAX_CALCULATOR_CONFIG.minProfitUsd)) *
    100;

  const breakdownRows = [
    {
      label: "Entity & compensation study",
      amount: result.breakdown.entityOptimizationUsd,
      active: optimizeScorp,
    },
    {
      label: "Retirement shelter (401k / Cash Balance)",
      amount: result.breakdown.retirementShelterUsd,
      active: includeRetirement,
    },
    {
      label: "R&D & accelerated depreciation credits",
      amount: result.breakdown.creditsAndTimingUsd,
      active: includeCredits,
    },
  ];
  const maxBar = Math.max(1, result.estimatedAnnualSavingsUsd);

  const innerContent = (
    <div className={embedded ? "p-6 sm:p-8 lg:p-10" : "mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"}>
      {!embedded ? (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
              Interactive Tax Estimator
            </p>
            <h2
              id="calculator-heading"
              className="mt-3 font-serif text-[38px] leading-[1.06] font-normal text-ink sm:text-[50px]"
            >
              Model your annual tax &amp; entity upside
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-ink">
            Compare baseline pass-through liability against proactive structuring, retirement shelters, and timing credits before your next quarter closes.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2 pb-2 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="text-[clamp(1.55rem,2.6vw,2.15rem)] leading-[1.15] font-normal tracking-[-0.02em] text-ink">
              Model your annual tax &amp;{" "}
              <span className="font-serif text-[1.08em] italic">entity upside</span>
            </h3>
          </div>
          <p className="max-w-md text-[13px] leading-relaxed text-muted-ink">
            Compare baseline pass-through liability against proactive structuring, retirement shelters, and timing credits.
          </p>
        </div>
      )}

      <div className={`${embedded ? "mt-7" : "mt-12"} grid gap-8 lg:grid-cols-12 lg:items-stretch`}>
          {/* Left quiet controls surface */}
          <div className="flex flex-col justify-between border border-line bg-canvas p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-9">
              {/* Entity Selector */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                  01 · Current Entity Structure
                </p>
                <div
                  role="radiogroup"
                  aria-label="Current entity structure"
                  className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {ENTITY_OPTIONS.map((option) => {
                    const selected = entity === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setEntity(option.id)}
                        className={`flex flex-col items-start border px-4 py-3 text-left transition-colors ${
                          selected
                            ? "border-forest bg-forest text-alabaster"
                            : "border-line bg-pure text-ink hover:border-forest-accent/60"
                        }`}
                      >
                        <span className="text-[14px] font-semibold">
                          {option.label}
                        </span>
                        <span
                          className={`mt-0.5 font-mono text-[10px] tracking-[0.06em] ${
                            selected ? "text-sage" : "text-muted-ink"
                          }`}
                        >
                          {option.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Annual Net Profit Slider */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="aldergate-profit-slider"
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink"
                  >
                    02 · Annual Net Profit
                  </label>
                  <span className="font-serif text-[32px] leading-none tabular-nums text-ink sm:text-[38px]">
                    {USD_FORMATTER.format(annualProfitUsd)}
                  </span>
                </div>

                <div className="relative mt-5">
                  <input
                    id="aldergate-profit-slider"
                    type="range"
                    min={TAX_CALCULATOR_CONFIG.minProfitUsd}
                    max={TAX_CALCULATOR_CONFIG.maxProfitUsd}
                    step={TAX_CALCULATOR_CONFIG.stepProfitUsd}
                    value={annualProfitUsd}
                    onChange={(event) =>
                      setAnnualProfitUsd(Number(event.target.value))
                    }
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-none bg-line accent-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-accent"
                    style={{
                      background: `linear-gradient(to right, #14392c ${progressPct}%, #d4dad6 ${progressPct}%)`,
                    }}
                  />
                  <div className="mt-2.5 flex justify-between font-mono text-[11px] tabular-nums text-muted-ink">
                    <span>$120k</span>
                    <span>$750k</span>
                    <span>$1.5M</span>
                    <span>$2.5M</span>
                  </div>
                </div>
              </div>

              {/* 3 Strategy Toggles */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                  03 · Strategy Levers
                </p>
                <div className="mt-3.5 space-y-2.5">
                  {[
                    {
                      id: "opt-scorp",
                      label: "Entity & S-Corp Compensation Study",
                      detail: "Calibrates W-2 salary vs. distributions and state PTET elections",
                      checked: optimizeScorp,
                      toggle: () => setOptimizeScorp((v) => !v),
                    },
                    {
                      id: "opt-retire",
                      label: "Retirement Shelter (Solo 401k / Cash Balance)",
                      detail: "Defers peak marginal income into compliant defined-benefit plans",
                      checked: includeRetirement,
                      toggle: () => setIncludeRetirement((v) => !v),
                    },
                    {
                      id: "opt-credits",
                      label: "R&D & Accelerated Depreciation Credits",
                      detail: "Captures eligible federal credits, Section 179, and cost segregation",
                      checked: includeCredits,
                      toggle: () => setIncludeCredits((v) => !v),
                    },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="switch"
                      aria-checked={item.checked}
                      onClick={item.toggle}
                      className={`flex w-full items-start justify-between gap-4 border px-4 py-3.5 text-left transition-colors ${
                        item.checked
                          ? "border-forest-accent/45 bg-pure"
                          : "border-line bg-canvas/60 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[14px] font-medium text-ink">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-snug text-muted-ink">
                          {item.detail}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                          item.checked
                            ? "border-forest bg-forest text-alabaster"
                            : "border-line bg-pure text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-6 border-t border-line pt-4 text-[11.5px] leading-relaxed text-muted-ink">
              {TAX_CALCULATOR_CONFIG.disclaimer}
            </p>
          </div>

          {/* Right obsidian live savings ledger */}
          <div className="flex flex-col justify-between border border-obsidian bg-obsidian p-7 text-alabaster sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                  Modeled Upside
                </span>
                <span className="border border-sage/35 bg-forest/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sage">
                  {result.recommendedTier}
                </span>
              </div>

              <div className="mt-7">
                <p className="text-[12px] uppercase tracking-[0.12em] text-muted-inverse">
                  Estimated Annual Tax Savings
                </p>
                <p className="mt-2 font-serif text-[52px] leading-[1] font-normal text-alabaster sm:text-[62px]">
                  <AnimatedDollar value={result.estimatedAnnualSavingsUsd} />
                </p>
                <p className="mt-2 font-mono text-[12px] tabular-nums text-sage">
                  <AnimatedDollar value={result.quarterlyCashPreservedUsd} /> preserved per quarter
                </p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-white/12 py-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                    Effective Rate Drop
                  </p>
                  <p className="mt-1.5 font-mono text-[22px] font-medium tabular-nums text-alabaster">
                    -{rateDropPts.toFixed(1)}%
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] tabular-nums text-white/55">
                    {result.currentEffectiveRatePct}% → {result.optimizedEffectiveRatePct}%
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                    5-Year Impact (5.5%)
                  </p>
                  <p className="mt-1.5 font-mono text-[22px] font-medium tabular-nums text-sage">
                    <AnimatedDollar value={result.fiveYearCompoundedImpactUsd} />
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-white/55">
                    Reinvested cash yield
                  </p>
                </div>
              </div>

              {/* Savings driver breakdown */}
              <div className="mt-6 space-y-3.5">
                {breakdownRows.map((row) => {
                  const pct = row.active
                    ? Math.min(100, Math.round((row.amount / maxBar) * 100))
                    : 0;
                  return (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-[12px]">
                        <span
                          className={
                            row.active ? "text-alabaster/85" : "text-white/35"
                          }
                        >
                          {row.label}
                        </span>
                        <span
                          className={`font-mono tabular-nums ${
                            row.active ? "text-sage" : "text-white/30"
                          }`}
                        >
                          {USD_FORMATTER.format(row.amount)}
                        </span>
                      </div>
                      <div className="mt-1.5 h-[3px] w-full bg-white/10">
                        <motion.div
                          initial={false}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full bg-sage"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-9 pt-2">
              <ScrollcraftMagnet strength={0.2} maxOffset={8} className="w-full">
                <Link
                  href={`/funnel?profit=${annualProfitUsd}&entity=${entity}`}
                  className="group flex w-full items-center justify-center gap-2.5 bg-sage px-6 py-4 text-[13px] font-semibold tracking-[0.06em] uppercase text-obsidian transition-colors hover:bg-sage-hover"
                >
                  Lock In Tax Blueprint
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </ScrollcraftMagnet>
              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                Pre-fills your profit &amp; entity inside the 4-step qualifier
              </p>
            </div>
          </div>
      </div>
    </div>
  );

  if (embedded) {
    return innerContent;
  }

  return (
    <section
      id="calculator"
      className="border-y border-line bg-pure py-20 text-ink sm:py-28"
      aria-labelledby="calculator-heading"
    >
      {innerContent}
    </section>
  );
}
