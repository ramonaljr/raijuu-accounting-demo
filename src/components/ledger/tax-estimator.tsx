"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import { LH_EASE } from "@/components/ledger/rise";
import { PillButton, focusRing } from "@/components/ledger/ui";
import { TAX_CALCULATOR_CONFIG as CONFIG, estimateBusinessTaxSavings, type EntityType } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const TYPES: [EntityType, string][] = [
  ["llc", "LLC"],
  ["s-corp", "S corp"],
  ["c-corp", "C corp"],
  ["partnership", "Partnership"],
];

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Money({ value }: { value: number }) {
  const reduced = useSafeReducedMotion();
  const spring = useSpring(value, { stiffness: 160, damping: 26, restDelta: 1 });
  const text = useTransform(spring, (n) => usd.format(Math.round(n)));
  useEffect(() => {
    if (reduced) spring.jump(value);
    else spring.set(value);
  }, [spring, value, reduced]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

export function TaxEstimator() {
  const [entity, setEntity] = useState<EntityType>("llc");
  const [profit, setProfit] = useState<number>(CONFIG.defaultProfitUsd);
  const [on, setOn] = useState({ pay: true, retire: true, credits: false });

  const result = estimateBusinessTaxSavings({
    annualProfitUsd: profit,
    currentEntity: entity,
    optimizeScorp: on.pay,
    includeRetirement: on.retire,
    includeCredits: on.credits,
  });
  const { breakdown } = result;

  const ideas = [
    { key: "pay", title: "How you pay yourself", text: "The right split between salary and profit", amount: breakdown.entityOptimizationUsd },
    { key: "retire", title: "Retirement savings", text: "A 401(k) or pension plan for owners", amount: breakdown.retirementShelterUsd },
    { key: "credits", title: "Credits and equipment", text: "Research credits and faster write-offs", amount: breakdown.creditsAndTimingUsd },
  ] as const;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-9 rounded-[10px] bg-white p-5 md:p-[36px]">
        <div>
          <h2 className="font-ledger text-[clamp(30px,2.9vw,42px)] leading-[1.15] font-medium tracking-[-0.05em]">What could you save on tax?</h2>
          <p className="mt-2 text-[16px] text-lh-muted">Three quick answers give you a rough idea.</p>
        </div>

        <fieldset>
          <legend className="text-[15px] font-medium">Your business is a</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TYPES.map(([id, label]) => (
              <label key={id} className="cursor-pointer">
                <input type="radio" name="entity" checked={entity === id} onChange={() => setEntity(id)} className="peer sr-only" />
                <span className="block rounded-full bg-lh-page px-4 py-2 text-[15px] transition-colors duration-450 ease-lh peer-checked:bg-lh-green peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lh-green">
                  {label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="profit" className="text-[15px] font-medium">Yearly profit</label>
            <output htmlFor="profit" className="font-ledger text-[32px] leading-none font-medium tracking-[-0.04em] tabular-nums">{usd.format(profit)}</output>
          </div>
          <input
            id="profit"
            type="range"
            min={CONFIG.minProfitUsd}
            max={CONFIG.maxProfitUsd}
            step={CONFIG.stepProfitUsd}
            value={profit}
            aria-valuetext={usd.format(profit)}
            onChange={(e) => setProfit(Number(e.target.value))}
            className={`mt-5 w-full cursor-pointer accent-lh-green ${focusRing}`}
          />
          <div aria-hidden="true" className="mt-1 flex justify-between text-[13px] text-lh-muted">
            <span>{usd.format(CONFIG.minProfitUsd)}</span><span>{usd.format(CONFIG.maxProfitUsd)}</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-[15px] font-medium">Ideas to include</legend>
          <div className="mt-2">
            {ideas.map(({ key, title, text }) => (
              <label key={key} className="flex cursor-pointer items-center justify-between gap-4 border-b border-lh-line py-3.5">
                <span className="text-[15px]">{title}<span className="block text-[14px] text-lh-muted">{text}</span></span>
                <input type="checkbox" role="switch" checked={on[key]} onChange={() => setOn({ ...on, [key]: !on[key] })} className="peer sr-only" />
                <span aria-hidden="true" className="relative h-7 w-12 shrink-0 rounded-full bg-lh-line transition-colors duration-450 ease-lh after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:transition-[translate] after:duration-450 after:ease-lh peer-checked:bg-lh-green peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lh-green" />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col justify-between gap-10 rounded-[10px] bg-lh-green p-5 text-white md:p-[36px]">
        <div>
          <p className="text-[15px] text-white/85">Rough saving each year</p>
          <p className="mt-2 font-ledger text-[clamp(48px,5vw,72px)] leading-none font-medium tracking-[-0.055em] text-lh-lime"><Money value={result.estimatedAnnualSavingsUsd} /></p>
          <p className="mt-4 text-[15px] text-white/85">
            Your tax rate would go from {result.currentEffectiveRatePct}% to {result.optimizedEffectiveRatePct}%.
          </p>
          <ul className="mt-9 space-y-5 text-[15px]">
            {ideas.map(({ key, title, amount }) => {
              const value = on[key] ? amount : 0;
              return (
                <li key={key}>
                  <p className="flex justify-between gap-3"><span>{title}</span><span className="tabular-nums">{usd.format(value)}</span></p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/20">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: value / Math.max(1, result.estimatedAnnualSavingsUsd) }}
                      transition={{ duration: 0.45, ease: LH_EASE }}
                      className="h-full origin-left rounded-full bg-lh-lime"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <PillButton href={`/funnel?profit=${profit}&entity=${entity}`} tone="lime">Talk it through</PillButton>
          <p className="mt-5 text-[14px] leading-[1.5] text-white/80">A rough guide for this demo, not tax advice. Your real figure depends on your state and your books.</p>
        </div>
      </div>
    </div>
  );
}
