"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Lock, MessageSquare, ShieldCheck } from "lucide-react";
import { ScrollcraftSpotlightCard } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const CLOSE_SLA_DAYS = [
  { day: "Day 1", task: "Bank, card & Stripe feed lock", pct: 100 },
  { day: "Day 2", task: "Payroll, AP/AR & accrual tie-outs", pct: 88 },
  { day: "Day 3", task: "ASC 606 deferred rev & flux notes", pct: 76 },
  { day: "Day 4", task: "Licensed partner workpaper review", pct: 64 },
  { day: "Day 5", task: "Executive P&L & board memo delivered", pct: 100 },
];

const AUDIT_CHECKS = [
  "SOC-2 Type II Document Vault",
  "Big Four Partner Sign-Off",
  "IRS Notice Representation",
  "Indexed Digital Workpapers",
];

export function TrustBento() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section
      id="assurance"
      className="aldergate-grid-dark relative bg-obsidian py-20 text-alabaster sm:py-28"
      aria-labelledby="assurance-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sage">
              Infrastructure &amp; Control
            </p>
            <h2
              id="assurance-heading"
              className="mt-3 font-serif text-[38px] leading-[1.06] font-normal text-alabaster sm:text-[50px]"
            >
              Institutional rigor inside a partner-led firm
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-inverse">
            Every engagement runs on structured close SLAs, indexed audit binders, and direct senior partner accountability.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Card A: Animated Cashflow Runway Curve (7 cols) */}
          <ScrollcraftSpotlightCard
            maxTilt={2.2}
            spotlightColor="rgba(137, 191, 169, 0.14)"
            className="border border-white/12 bg-obsidian-elevated p-7 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                  Rolling Treasury Forecast
                </p>
                <h3 className="mt-2 font-serif text-[28px] leading-tight text-alabaster sm:text-[32px]">
                  Cashflow Runway Visibility
                </h3>
              </div>
              <div className="border border-sage/30 bg-forest/45 px-3 py-1.5 font-mono text-[11px] tabular-nums text-sage">
                +4.6 mo buffer
              </div>
            </div>

            <div className="mt-6">
              <svg
                viewBox="0 0 600 190"
                className="h-[190px] w-full overflow-visible"
                role="img"
                aria-label="Twelve-month projected liquidity runway comparing baseline versus Aldergate-calibrated cashflow"
              >
                {/* Horizontal guide hairlines */}
                {[30, 75, 120, 165].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="600"
                    y2={y}
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                ))}

                {/* Baseline curve (muted dashed) */}
                <motion.path
                  d="M0,138 C90,134 165,126 250,135 C340,144 430,152 600,156"
                  fill="none"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Soft emerald gradient under calibrated curve */}
                <defs>
                  <linearGradient id="alderRunwayGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(137,191,169,0.28)" />
                    <stop offset="100%" stopColor="rgba(137,191,169,0)" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,138 C90,118 170,96 270,84 C370,72 475,52 600,34 L600,165 L0,165 Z"
                  fill="url(#alderRunwayGrad)"
                />

                {/* Aldergate calibrated runway curve */}
                <motion.path
                  d="M0,138 C90,118 170,96 270,84 C370,72 475,52 600,34"
                  fill="none"
                  stroke="#89bfa9"
                  strokeWidth="2.5"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Terminal node */}
                <circle cx="600" cy="34" r="4.5" fill="#89bfa9" />
              </svg>

              <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                <span>Q1</span>
                <span>Q2</span>
                <span>Q3</span>
                <span>Q4</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-[12px] text-muted-inverse">
              <span className="inline-flex items-center gap-2">
                <span className="h-[2px] w-4 bg-sage" aria-hidden="true" />
                Aldergate Calibrated Cashflow
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-[1px] w-4 border-t border-dashed border-white/45"
                  aria-hidden="true"
                />
                Reactive Baseline
              </span>
            </div>
          </ScrollcraftSpotlightCard>

          {/* Card B: 5-Day Monthly Close SLA (5 cols) */}
          <ScrollcraftSpotlightCard
            maxTilt={2.4}
            spotlightColor="rgba(137, 191, 169, 0.14)"
            className="flex flex-col justify-between border border-white/12 bg-obsidian-elevated p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                Monthly Close SLA
              </p>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-serif text-[48px] leading-none text-alabaster">
                  5-Day
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-inverse">
                  Median Close
                </span>
              </div>

              <div className="mt-6 space-y-3.5">
                {CLOSE_SLA_DAYS.map((row) => (
                  <div key={row.day}>
                    <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                      <span className="font-mono text-[11px] text-sage">
                        {row.day}
                      </span>
                      <span className="flex-1 truncate text-right text-alabaster/82">
                        {row.task}
                      </span>
                    </div>
                    <div className="mt-1.5 h-[2px] w-full bg-white/10">
                      <div
                        className="h-full bg-sage/85"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollcraftSpotlightCard>

          {/* Card C: 0% Surprise Audit Defense (5 cols) */}
          <ScrollcraftSpotlightCard
            maxTilt={2.4}
            spotlightColor="rgba(137, 191, 169, 0.14)"
            className="border border-white/12 bg-forest/35 p-7 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                Audit Defense Matrix
              </p>
              <ShieldCheck className="h-4.5 w-4.5 text-sage" aria-hidden="true" />
            </div>
            <p className="mt-3 font-serif text-[46px] leading-none text-alabaster">
              0%{" "}
              <span className="font-sans text-[15px] font-normal text-muted-inverse">
                surprise adjustments
              </span>
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-alabaster/78">
              Across 64 institutional diligence and state tax reviews, clean accrual documentation holds up on first submission.
            </p>

            <ul className="mt-6 grid gap-2.5 border-t border-white/12 pt-5 text-[13px] text-alabaster/90">
              {AUDIT_CHECKS.map((check) => (
                <li key={check} className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                  {check}
                </li>
              ))}
            </ul>
          </ScrollcraftSpotlightCard>

          {/* Card D: Direct CPA Partner Portal (7 cols) */}
          <ScrollcraftSpotlightCard
            maxTilt={2.2}
            spotlightColor="rgba(137, 191, 169, 0.14)"
            className="flex flex-col justify-between border border-white/12 bg-obsidian-elevated p-7 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                  Direct CPA Partner Portal
                </p>
                <Lock className="h-4 w-4 text-sage/85" aria-hidden="true" />
              </div>
              <h3 className="mt-2 font-serif text-[28px] leading-tight text-alabaster sm:text-[32px]">
                Direct access to the partner signing your return
              </h3>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-inverse">
                No ticketing queues or anonymous preparers. Message your Managing Partner in Slack, download indexed K-1 binders, and inspect live tax projection memos in one calm workspace.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Slack Reply SLA", value: "< 2 hrs", icon: MessageSquare },
                  { label: "Partner Review", value: "100%", icon: ShieldCheck },
                  { label: "Encrypted Vault", value: "AES-256", icon: Lock },
                ].map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="border border-white/10 bg-obsidian/70 px-4 py-3.5"
                  >
                    <Icon className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                    <p className="mt-2.5 font-mono text-[18px] font-medium tabular-nums text-alabaster">
                      {value}
                    </p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-muted-inverse">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <span className="font-mono text-[11px] text-white/55">
                Interactive client intake &amp; GHL CRM preview available
              </span>
              <Link
                href="/funnel?view=crm"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-sage transition-colors hover:text-alabaster"
              >
                Open Partner CRM Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollcraftSpotlightCard>
        </div>
      </div>
    </section>
  );
}
