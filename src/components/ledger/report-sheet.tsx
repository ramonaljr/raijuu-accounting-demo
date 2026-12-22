"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "motion/react";
import { LH_EASE } from "@/components/ledger/rise";
import { focusRing } from "@/components/ledger/ui";
import { REPORT_MONTHS } from "@/lib/ledger-data";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const TOP = Math.max(...REPORT_MONTHS.map((m) => m.moneyIn));

/** Counts from the last figure to the new one. */
function Figure({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef(value);
  const reduced = useSafeReducedMotion();

  useEffect(() => {
    const run = animate(last.current, value, {
      duration: reduced ? 0 : 0.7,
      ease: LH_EASE,
      onUpdate: (n) => {
        last.current = n;
        if (ref.current) ref.current.textContent = money(n);
      },
    });
    return () => run.stop();
  }, [value, reduced]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums" />
      <span className="sr-only">{money(value)}</span>
    </>
  );
}

/** The one-page report. Pick a month and the figures count across. */
export function ReportSheet() {
  const [at, setAt] = useState<number>(REPORT_MONTHS.length - 1);
  const { month, moneyIn, moneyOut, note } = REPORT_MONTHS[at];
  const profit = moneyIn - moneyOut;
  const lines = [
    ["Money in", moneyIn],
    ["Money out", moneyOut],
    ["Profit", profit],
    ["Set aside for tax", profit / 4],
  ] as const;

  return (
    <div className="lh-torn rounded-b-[6px] bg-white px-5 pt-9 pb-6 text-lh-ink md:px-7">
      <div role="group" aria-label="Pick a month" className="flex rounded-full bg-lh-page p-1">
        {REPORT_MONTHS.map((m, i) => (
          <button
            key={m.month}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={`relative h-9 flex-1 rounded-full text-[14px] font-medium transition-colors duration-450 ease-lh ${i === at ? "text-white" : "text-lh-muted hover:text-lh-ink"} ${focusRing}`}
          >
            {i === at ? (
              <motion.span layoutId="report-month" transition={{ duration: 0.45, ease: LH_EASE }} className="absolute inset-0 rounded-full bg-lh-green" />
            ) : null}
            <span className="relative">{m.month}</span>
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="mt-5 space-y-1.5">
        {[[moneyIn, "bg-lh-green"], [moneyOut, "bg-[#cfd4c3]"], [profit, "bg-lh-lime"]].map(([n, tone]) => (
          <span key={tone} className="block h-2.5 overflow-hidden rounded-full bg-lh-page">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: Number(n) / TOP }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: LH_EASE }}
              className={`block h-full origin-left rounded-full ${tone}`}
            />
          </span>
        ))}
      </div>

      <dl className="mt-3" aria-live="polite" aria-label={`${month} report`}>
        {lines.map(([label, value], i) => (
          <div key={label} className="flex justify-between border-b border-lh-line py-3 text-[16px]">
            <dt className="text-lh-muted">{label}</dt>
            <dd className={i > 1 ? "font-semibold" : "font-medium"}><Figure value={value} /></dd>
          </div>
        ))}
      </dl>
      <p className="pt-4 text-left text-[14px] leading-[1.45]">{note}</p>
      <p className="pt-1 text-left text-[14px] text-lh-muted">Prepared by Ruth. Sample report.</p>
    </div>
  );
}
