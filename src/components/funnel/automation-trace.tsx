"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import type {
  AccountingLeadScoreResult,
  buildWebhookPayload,
} from "@/lib/aldergate-data";

export type AccountingWebhookPayload = ReturnType<typeof buildWebhookPayload>;

interface AutomationTraceProps {
  payload: AccountingWebhookPayload;
  smsBody: string;
  scoring: AccountingLeadScoreResult;
  firstName: string;
}

type TraceTab = "timeline" | "json" | "sms";

interface TraceStep {
  id: string;
  atMs: number;
  timeLabel: string;
  title: string;
  detail: string;
  meta: string;
  icon: typeof Webhook;
}

const TOTAL_DURATION_MS = 4000;

export function AutomationTrace({
  payload,
  smsBody,
  scoring,
  firstName,
}: AutomationTraceProps) {
  const rawReducedMotion = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = mounted && rawReducedMotion;
  const [activeTab, setActiveTab] = useState<TraceTab>("timeline");
  const [runId, setRunId] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const steps: TraceStep[] = [
    {
      id: "webhook",
      atMs: 300,
      timeLabel: "0.3s",
      title: "Intake Form → Webhook POST",
      detail: `Captured "${payload.event}" for ${payload.contact.company} (${payload.qualification.entity.toUpperCase()} · ${payload.qualification.revenueBand}).`,
      meta: "HTTP 200 · demo-mode",
      icon: Webhook,
    },
    {
      id: "scoring",
      atMs: 1100,
      timeLabel: "1.1s",
      title: `AI Entity Scoring (${scoring.score} / 100)`,
      detail: `Classified as ${scoring.tier} tier · ${scoring.recommendedPackage} (~$${scoring.estimatedTaxSavingsUsd.toLocaleString("en-US")}/yr est. tax upside).`,
      meta: scoring.responseSla,
      icon: Sparkles,
    },
    {
      id: "pipeline",
      atMs: 2200,
      timeLabel: "2.2s",
      title: "GHL Pipeline Upsert + Partner Slack Alert",
      detail: `Upserted deal ($${scoring.estimatedRetainerArrUsd.toLocaleString("en-US")} ARR) to "${payload.automation.crmStage}" and alerted ${scoring.assignedPartner}.`,
      meta: "#partner-hot-leads",
      icon: Workflow,
    },
    {
      id: "sms",
      atMs: 3800,
      timeLabel: "3.8s",
      title: "Instant SMS & Doc Checklist Sent",
      detail: `Delivered personalized partner outreach to ${firstName} (${payload.contact.phone}) with calendar link & diagnostic checklist.`,
      meta: "Delivered · 34s SLA",
      icon: MessageSquare,
    },
  ];

  useEffect(() => {
    if (!mounted) return;
    if (prefersReducedMotion) {
      setElapsedMs(TOTAL_DURATION_MS);
      return;
    }

    setElapsedMs(0);
    const startedAt = performance.now();
    const interval = window.setInterval(() => {
      const next = Math.min(
        TOTAL_DURATION_MS,
        Math.round(performance.now() - startedAt)
      );
      setElapsedMs(next);
      if (next >= TOTAL_DURATION_MS) {
        window.clearInterval(interval);
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, [runId, mounted, prefersReducedMotion, payload.contact.email]);

  const isComplete = elapsedMs >= TOTAL_DURATION_MS;
  const progressPct = Math.min(
    100,
    Math.round((elapsedMs / TOTAL_DURATION_MS) * 100)
  );
  const jsonString = JSON.stringify(payload, null, 2);

  async function handleCopyJson() {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/12 bg-obsidian-elevated">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            Simulated Speed-to-Lead Trace
          </div>
          <h3 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-alabaster">
            What fires behind the scenes
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setRunId((n) => n + 1)}
          className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-obsidian px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-alabaster/85 transition-colors hover:border-sage/60 hover:text-sage"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Replay
        </button>
      </div>

      {/* Live Elapsed Progress Bar */}
      <div className="border-b border-white/10 bg-obsidian/70 px-5 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-alabaster/80">
            <span
              className={`h-2 w-2 rounded-full ${
                isComplete ? "bg-sage" : "bg-sage motion-safe:animate-pulse"
              }`}
              aria-hidden="true"
            />
            {isComplete
              ? "Automation sequence completed"
              : "Running simulated workflow..."}
          </span>
          <span className="font-mono text-[11px] font-medium tabular-nums text-sage">
            {(elapsedMs / 1000).toFixed(1)}s / 4.0s
          </span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-sage"
            animate={{ width: `${progressPct}%` }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.12,
              ease: "linear",
            }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Automation output views"
        className="flex border-b border-white/10 px-5 pt-2 sm:px-6"
      >
        {(
          [
            { id: "timeline", label: "Trace", icon: Workflow },
            { id: "json", label: "JSON Payload", icon: Code2 },
            { id: "sms", label: "SMS Preview", icon: MessageSquare },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`relative mr-5 inline-flex items-center gap-1.5 pb-3 pt-2 text-xs font-semibold transition-colors ${
                isSelected ? "text-sage" : "text-muted-inverse hover:text-alabaster"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
              {isSelected && (
                <motion.span
                  layoutId="aldergate-trace-tab-underline"
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-sage"
                  transition={{ type: "spring", stiffness: 460, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="flex-1 p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {activeTab === "timeline" && (
            <motion.ol
              key="timeline"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {steps.map((step, index) => {
                const Icon = step.icon;
                const reached = elapsedMs >= step.atMs;
                const previousAt = index === 0 ? 0 : steps[index - 1].atMs;
                const inFlight = !reached && elapsedMs >= previousAt;

                return (
                  <li
                    key={step.id}
                    className={`relative rounded-lg border p-4 transition-colors ${
                      reached
                        ? "border-sage/35 bg-forest/40"
                        : inFlight
                          ? "border-white/25 bg-obsidian/70"
                          : "border-white/10 bg-obsidian/40 opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          reached
                            ? "border-sage/50 bg-sage text-obsidian"
                            : "border-white/15 bg-obsidian text-muted-inverse"
                        }`}
                      >
                        {reached ? (
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-alabaster">
                            {step.title}
                          </p>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              reached ? "text-sage" : "text-white/45"
                            }`}
                          >
                            {step.timeLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted-inverse">
                          {step.detail}
                        </p>
                        <div className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                          <span className={reached ? "text-sage" : "text-white/45"}>
                            {reached
                              ? "Complete"
                              : inFlight
                                ? "Processing..."
                                : "Queued"}
                          </span>
                          <span className="text-white/20">·</span>
                          <span className="text-white/60">{step.meta}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </motion.ol>
          )}

          {activeTab === "json" && (
            <motion.div
              key="json"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="truncate font-mono text-[11px] text-muted-inverse">
                  POST /webhook/ghl-aldergate-intake
                </p>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-white/15 bg-obsidian px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-alabaster/85 transition-colors hover:border-sage/60 hover:text-sage"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-sage" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy JSON
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-[380px] overflow-auto rounded-lg border border-white/10 bg-obsidian p-4 font-mono text-[11.5px] leading-relaxed text-alabaster/90">
                <code>{jsonString}</code>
              </pre>
            </motion.div>
          )}

          {activeTab === "sms" && (
            <motion.div
              key="sms"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Mock Phone Frame in Bridgeway Pine/Sage Palette */}
              <div className="mx-auto max-w-sm rounded-[24px] border border-sage/25 bg-obsidian p-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="text-xs font-semibold text-alabaster">
                      Aldergate Advisory · Partner Desk
                    </p>
                    <p className="font-mono text-[10px] text-sage">
                      Automated outreach · 34s SLA
                    </p>
                  </div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sage text-obsidian">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="space-y-3 py-4">
                  <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-sage/30 bg-forest/70 px-4 py-3 text-[13px] leading-relaxed text-alabaster">
                    {smsBody}
                  </div>
                  <p className="font-mono text-[10px] text-white/45">
                    To: {payload.contact.phone} · Simulated SMS preview
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-full border border-white/12 bg-obsidian-elevated px-3.5 py-2 text-xs text-muted-inverse">
                  <span>Reply YES to send the checklist...</span>
                  <span className="rounded-full bg-sage/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-sage">
                    SMS
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-obsidian/70 p-3.5 text-xs leading-relaxed text-muted-inverse">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage">
                  Routing note ·{" "}
                </span>
                Assigned to{" "}
                <strong className="font-medium text-alabaster">
                  {scoring.assignedPartner}
                </strong>{" "}
                with SLA: {scoring.responseSla}. Demo mode sends zero real text
                messages.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
