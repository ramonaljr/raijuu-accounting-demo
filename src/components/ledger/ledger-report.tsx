"use client";

import { motion } from "motion/react";
import { Send } from "lucide-react";
import { Rise } from "@/components/ledger/rise";
import { Pill, PillButton, h2, wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";
import { REPORT_LINES, TOOLS } from "@/lib/ledger-data";

export function LedgerReport() {
  return (
    <section aria-labelledby="report-title" className="pb-20 md:pb-[130px]">
      <div className={`${wrap} grid gap-4 md:grid-cols-2 md:gap-[30px]`}>
        <Rise delay={0.1} className="relative min-h-[460px] overflow-hidden rounded-[10px] md:min-h-[min(889px,64vw)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MEDIA.CPA_AT_DESK}
            alt="An accountant writing at a desk beside shelves of files"
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-[60%_50%]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-lh-night/80 to-transparent" />
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-x-7 gap-y-4 rounded-[10px] bg-lh-night/45 p-5 text-white backdrop-blur-lg md:inset-x-5 md:bottom-5 md:px-6">
            <Send aria-hidden="true" strokeWidth={1.1} className="size-12 text-lh-lime" />
            <div className="min-w-[190px] flex-1">
              <p className="font-ledger text-[24px] leading-tight tracking-[-0.03em]">Clear numbers, on time</p>
              <p className="mt-1.5 text-[15px] leading-[1.45] text-white/80">
                No jargon and no clutter. Just the figures that help you decide.
              </p>
            </div>
            <p className="font-ledger text-[16px] leading-snug text-lh-lime italic">
              Your time back.
              <br />
              Every month.
            </p>
          </div>
        </Rise>

        <Rise delay={0.2} className="flex flex-col items-center justify-between gap-12 rounded-[10px] bg-lh-green px-4 py-14 text-center text-white md:px-8 md:py-[75px]">
          <div>
            <Pill>The monthly report</Pill>
            <h2 id="report-title" className={`${h2} mt-3 max-w-[11em]`}>See where you stand before you have to ask</h2>
            <p className="mx-auto mt-6 max-w-[27em] text-[16px] text-balance leading-[1.5] text-white/80">
              One page in plain English by the fifth business day. What came in, what went out and how much to keep back for tax.
            </p>
          </div>

          <motion.div
            initial={{ rotate: 5, y: 70, opacity: 0 }}
            whileInView={{ rotate: -4, y: 0, opacity: 1 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 90, damping: 14 }}
            className="w-full max-w-[390px]"
          >
            <div className="lh-torn rounded-b-[6px] bg-white px-7 pt-10 pb-6 text-lh-ink md:px-8">
              <dl>
                {REPORT_LINES.map(([label, value], i) => (
                  <div key={label} className="flex justify-between border-b border-lh-line py-3.5 text-[16px]">
                    <dt className="text-lh-muted">{label}</dt>
                    <motion.dd
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35 + i * 0.13 }}
                      className={i === 3 ? "font-semibold" : "font-medium"}
                    >
                      {value}
                    </motion.dd>
                  </div>
                ))}
              </dl>
              <p className="pt-4 text-left text-[14px] text-lh-muted">Prepared by Ruth. Sample report.</p>
            </div>
          </motion.div>

          <PillButton href="#approach" tone="lime">See how we work</PillButton>
        </Rise>
      </div>

      <Rise className="mt-20 text-center md:mt-[130px]">
        <Pill>Works with what you use</Pill>
        <ul className="sr-only">{TOOLS.map((t) => <li key={t}>{t}</li>)}</ul>
        <div
          aria-hidden="true"
          className="mx-auto mt-8 max-w-[1000px] overflow-hidden mask-[linear-gradient(90deg,transparent,#000_16%_84%,transparent)]"
        >
          <div className="lh-strip flex w-max">
            {[...TOOLS, ...TOOLS, ...TOOLS, ...TOOLS].map((t, i) => (
              <span key={i} className="px-8 font-ledger text-[26px] font-semibold tracking-[-0.04em] text-lh-ink/55">{t}</span>
            ))}
          </div>
        </div>
      </Rise>
    </section>
  );
}
