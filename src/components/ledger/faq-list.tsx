"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LH_EASE, Rise } from "@/components/ledger/rise";
import { focusRing } from "@/components/ledger/ui";

/** Both strokes turn a quarter, and the lying one fades: plus becomes minus. */
export function PlusMinus({ open }: { open: boolean }) {
  const line = "absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-current transition-[rotate,opacity] duration-450 ease-lh";
  return (
    <span aria-hidden="true" className="relative block size-3.5 shrink-0">
      <span className={`${line} ${open ? "rotate-90 opacity-0" : ""}`} />
      <span className={`${line} ${open ? "rotate-180" : "rotate-90"}`} />
    </span>
  );
}

export function FaqList({ items }: { items: readonly (readonly [question: string, answer: string])[] }) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Rise as="ul" delay={0.2}>
      {items.map(([question, answer], i) => {
        const on = open === i;
        return (
          <li key={question} className="border-b border-lh-line">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(on ? null : i)}
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                className={`flex w-full items-center justify-between gap-6 py-6 text-left font-ledger text-[20px] leading-[1.2] tracking-[-0.04em] ${focusRing}`}
              >
                {question}
                <PlusMinus open={on} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on ? (
                <motion.div
                  id={`${id}-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: LH_EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[42em] pb-6 text-[16px] leading-[1.5] text-lh-muted">{answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </Rise>
  );
}
