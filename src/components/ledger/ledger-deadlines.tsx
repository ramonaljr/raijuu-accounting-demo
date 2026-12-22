"use client";

import { motion } from "motion/react";
import { LH_EASE, Rise } from "@/components/ledger/rise";
import { Pill, focusRing, h2, wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";
import { RETURNS_BY_YEAR } from "@/lib/ledger-data";

const TOP = Math.max(...RETURNS_BY_YEAR.map(([, n]) => n));
const TONES = ["bg-[#cfd4c3]", "bg-[#cfd4c3]", "bg-[#cfd4c3]", "bg-[#cfd4c3]", "bg-[#cfd4c3]", "bg-lh-lime", "bg-[#cfd4c3]", "bg-[#cfd4c3]", "bg-[#96a57f]", "bg-lh-green"];

export function LedgerDeadlines() {
  return (
    <section aria-labelledby="deadlines-title" className="pb-24 md:pb-[150px]">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Rise>
            <Pill>Deadlines</Pill>
            <h2 id="deadlines-title" className={`${h2} mt-3 max-w-[11em]`}>Our own deadline comes two weeks early</h2>
          </Rise>
          <Rise as="p" delay={0.2} className="max-w-[27em] text-[16px] leading-[1.5] text-lh-muted md:text-right">
            Every return has a date of ours, two weeks before the real one. That leaves room for the question nobody saw coming.{" "}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("aldergate:open-calculator"))}
              className={`font-semibold text-lh-ink underline underline-offset-2 ${focusRing}`}
            >
              Try the tax estimator
            </button>
          </Rise>
        </div>

        <div className="mt-12 grid gap-4 md:mt-[60px] md:grid-cols-2 md:gap-[30px]">
          <Rise delay={0.3} className="rounded-[10px] border border-lh-line bg-white p-6 md:p-[50px_70px_36px]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-ledger text-[clamp(38px,4vw,58px)] leading-none font-medium tracking-[-0.05em]">1,240</p>
                <p className="mt-2 text-[15px] text-lh-muted">Returns prepared</p>
              </div>
              <p className="max-w-[17em] pt-4 text-right text-[15px] leading-[1.4] text-lh-muted">
                <strong className="font-semibold text-lh-ink">Sample figures</strong> for the ten years since the practice opened
              </p>
            </div>
            <div
              role="img"
              aria-label={`Returns prepared each year, from ${RETURNS_BY_YEAR[0][1]} in 2016 to ${TOP} in 2025`}
              className="mt-9 flex h-[160px] items-end gap-1.5 border-b border-lh-line md:gap-2.5"
            >
              {RETURNS_BY_YEAR.map(([year, n], i) => (
                <motion.div
                  key={year}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.4 + i * 0.07, ease: LH_EASE }}
                  style={{ height: `${(n / TOP) * 100}%` }}
                  className={`group relative flex-1 origin-bottom rounded-t-[4px] ${TONES[i]}`}
                >
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[13px] font-medium opacity-0 transition-opacity group-hover:opacity-100">{n}</span>
                </motion.div>
              ))}
            </div>
            <div aria-hidden="true" className="mt-2.5 flex justify-between text-[14px]">
              <span>2016</span><span>2021</span><span>2025</span>
            </div>
          </Rise>

          <Rise delay={0.4} className="relative isolate flex min-h-[340px] items-end justify-between gap-6 overflow-hidden rounded-[10px] p-6 text-white md:p-[40px_70px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEDIA.SHOP_OWNER} alt="A shop owner writing at a counter" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover object-[50%_30%]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-lh-night/95 via-lh-night/30 to-transparent" />
            <div>
              <p className="font-ledger text-[clamp(38px,4vw,58px)] leading-none font-medium tracking-[-0.05em]">14 days</p>
              <p className="mt-2 text-[15px] text-white/85">Before the real deadline</p>
            </div>
            <p className="max-w-[13em] text-right text-[15px] leading-[1.4] text-white/85">
              <strong className="font-semibold text-white">Two people</strong> check every return before it goes
            </p>
          </Rise>
        </div>

        <Rise as="ul" delay={0.5} className="mt-4 grid divide-lh-line rounded-[10px] border border-lh-line bg-white text-center text-[15px] max-md:divide-y md:mt-[30px] md:grid-cols-3 md:divide-x">
          {["Federal and state returns", "Payroll filings", "Sales tax in every state we register"].map((t) => (
            <li key={t} className="px-4 py-5 md:py-6">{t}</li>
          ))}
        </Rise>
      </div>
    </section>
  );
}
