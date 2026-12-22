"use client";

import { useState } from "react";
import Link from "next/link";
import { Rise } from "@/components/ledger/rise";
import { Pill, focusRing, h2, wrap } from "@/components/ledger/ui";
import { PLANS, PLAN_ROWS } from "@/lib/ledger-data";

/** One real table. Phones show the labels plus the plan picked above it. */
export function PlanTable() {
  const [plan, setPlan] = useState(1);
  const shown = (i: number) => (i === plan ? "" : "max-md:hidden");
  const lime = (i: number) => (i === 1 ? "bg-lh-lime" : "max-md:bg-white");
  const cell = "px-4 md:px-[50px]";

  return (
    <Rise delay={0.2}>
      <div role="group" aria-label="Choose a plan" className="mb-5 flex rounded-full bg-white p-1 md:hidden">
        {PLANS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={plan === i}
            onClick={() => setPlan(i)}
            className={`flex-1 rounded-full py-2.5 text-[14px] font-medium transition-colors duration-450 ease-lh ${plan === i ? "bg-lh-green text-white" : "text-lh-muted"} ${focusRing}`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-[15px]">
        <caption className="sr-only">What each plan includes</caption>
        <thead>
          <tr>
            <td className="md:w-[25%]" />
            {PLANS.map((p, i) => (
              <th key={p.name} scope="col" className={`relative rounded-t-[10px] pt-8 pb-5 align-top font-normal md:pt-[50px] md:pb-9 ${cell} ${lime(i)} ${shown(i)}`}>
                {i === 1 ? <span className="absolute -top-3 right-4 md:right-5"><Pill tone="green">Most chosen</Pill></span> : null}
                <span className="block font-ledger text-[20px] tracking-[-0.04em]">{p.name}</span>
                <span className="mt-3 block font-ledger text-[34px] leading-none font-medium tracking-[-0.05em] whitespace-nowrap md:text-[clamp(32px,2.9vw,42px)]">
                  {p.price} /<span className="text-[20px] font-normal">mo</span>
                </span>
                <span className={`mt-5 block max-w-[13em] leading-[1.4] ${i === 1 ? "text-lh-ink/80" : "text-lh-muted"}`}>{p.text}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PLAN_ROWS.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row" className="border-b border-lh-line py-5 pr-3 font-normal text-lh-muted">{label}</th>
              {values.map((v, i) => (
                <td
                  key={i}
                  className={`border-b py-5 ${i === 1 ? "border-lh-ink/15" : "border-lh-line"} ${v === "Not included" ? "" : "font-semibold"} ${cell} ${lime(i)} ${shown(i)}`}
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="pt-9 pr-3 align-top text-[14px] leading-[1.6] text-lh-muted md:pt-12">
              Month to month, fee fixed for twelve months. Sample prices.
            </td>
            {PLANS.map((p, i) => (
              <td key={p.name} className={`rounded-b-[10px] pt-9 pb-9 align-top md:pt-12 md:pb-12 ${cell} ${lime(i)} ${shown(i)}`}>
                <Link
                  href="/funnel"
                  aria-label={`Book a call about the ${p.name} plan`}
                  className={`block rounded-full border border-lh-green bg-lh-green py-2.5 text-center font-medium text-white transition-colors duration-450 ease-lh hover:bg-transparent hover:text-lh-ink ${focusRing}`}
                >
                  Book a call
                </Link>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </Rise>
  );
}

export function LedgerPricing() {
  return (
    <section id="pricing" className="scroll-mt-16 pt-24 pb-24 md:py-[150px]">
      <div className={wrap}>
        <Rise className="mb-14 text-center md:mb-[75px]">
          <Pill>Pricing</Pill>
          <h2 className={`${h2} mx-auto mt-3 max-w-[9.5em]`}>Fixed monthly fee. No hourly billing</h2>
        </Rise>
        <PlanTable />
      </div>
    </section>
  );
}
