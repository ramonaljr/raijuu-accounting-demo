"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LH_EASE, Rise } from "@/components/ledger/rise";
import { PlusMinus } from "@/components/ledger/faq-list";
import { Pill, PillButton, focusRing, h2, wrap } from "@/components/ledger/ui";
import { SERVICES } from "@/lib/ledger-data";

export function LedgerServices() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="services" className="scroll-mt-16 pt-[90px] pb-20 md:pt-[120px] md:pb-[140px]">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-16`}>
        <Rise className="self-start lg:sticky lg:top-[120px]">
          <Pill>What we do</Pill>
          <h2 className={`${h2} mt-3 max-w-[9em]`}>Five services, one monthly fee</h2>
          <p className="mt-6 max-w-[25em] text-[16px] leading-[1.5] text-lh-muted">
            Most people start with monthly bookkeeping and add the rest at year end. Nothing is billed by the hour.
          </p>
          <div className="mt-9">
            <PillButton href="/pricing">Compare what is included</PillButton>
          </div>
        </Rise>

        <Rise as="ul" delay={0.2}>
          {SERVICES.map((s, i) => {
            const on = open === i;
            return (
              <li
                key={s.title}
                className={`rounded-[10px] border-b transition-colors duration-450 ease-lh ${
                  on ? "border-transparent bg-white" : "border-lh-line"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : i)}
                    aria-expanded={on}
                    aria-controls={`service-${i}`}
                    className={`group flex w-full items-center gap-3 px-4 py-6 text-left md:px-[30px] md:py-8 ${focusRing} -outline-offset-2`}
                  >
                    <span aria-hidden="true" className="hidden self-start pt-1 text-[12px] tracking-[0.08em] text-lh-muted md:block">
                      0{i + 1}
                    </span>
                    <span className="flex-1 font-ledger text-[23px] leading-[1.15] tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-1 md:text-[32px]">
                      {s.title}
                    </span>
                    <span className="text-right text-[14px] text-lh-muted md:text-[15px]">{s.price} {s.unit}</span>
                    <PlusMinus open={on} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on ? (
                    <motion.div
                      id={`service-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: LH_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 px-4 pb-5 md:grid-cols-[1.05fr_1fr] md:gap-[50px] md:px-[30px] md:pt-1 md:pb-[30px]">
                        <div className="overflow-hidden rounded-[8px]">
                          <motion.img
                            src={s.image}
                            alt={s.alt}
                            initial={{ scale: 1.14 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.9, ease: LH_EASE }}
                            className="aspect-[1.45] w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col items-start">
                          <p className="text-[16px] leading-[1.5] text-lh-muted">{s.text}</p>
                          <ul className="my-6 flex flex-wrap gap-2">
                            {s.tags.map((t) => (
                              <li key={t} className="rounded-full bg-lh-page px-3 py-1.5 text-[14px]">{t}</li>
                            ))}
                          </ul>
                          <div className="mt-auto">
                            <PillButton href={`/services/${s.slug}`} tone="lime">View details</PillButton>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </Rise>
      </div>
    </section>
  );
}
