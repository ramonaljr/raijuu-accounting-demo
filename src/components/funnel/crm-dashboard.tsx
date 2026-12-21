"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Kanban,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  Send,
  Sparkles,
  UserCheck,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import {
  AutomationTrace,
  type AccountingWebhookPayload,
} from "@/components/funnel/automation-trace";
import {
  CRM_STAGES,
  type AccountingLeadScoreResult,
  type CrmLead,
  type CrmStageId,
} from "@/lib/aldergate-data";

export interface CrmMessage {
  id: string;
  sender: "system" | "ai" | "lead";
  author: string;
  text: string;
  timestamp: string;
}

export interface CrmWorkspaceLead extends CrmLead {
  phone: string;
  messages: CrmMessage[];
  payload: AccountingWebhookPayload;
  smsBody: string;
  scoring: AccountingLeadScoreResult;
  bookedSlot?: string;
  isUserSubmitted?: boolean;
}

type CrmSubTab = "opportunities" | "conversations" | "automations";

interface CrmDashboardProps {
  leads: CrmWorkspaceLead[];
  selectedLeadId: string;
  onSelectLead: (leadId: string) => void;
  onAdvanceStage: (leadId: string) => void;
  onSimulateLead: () => void;
  onSendQuickReply: (leadId: string, text: string) => void;
  onOpenIntakeFunnel: () => void;
  simulationToast: string | null;
}

const STAGE_ORDER: CrmStageId[] = [
  "new-inquiry",
  "audit-scored",
  "discovery-booked",
  "retainer-sent",
];

const QUICK_REPLIES = [
  {
    label: "Yes, send the S-Corp checklist",
    aiResponse:
      "Sent! I just texted and emailed our 2026 S-Corp & Reasonable Compensation checklist. Reply with your prior-year return whenever ready and Arthur's team will model the net spread.",
  },
  {
    label: "Do you handle multi-state filings?",
    aiResponse:
      "Yes — our SALT desk manages multi-state economic nexus, remote payroll registrations, and coordinated PTET elections across 35+ states under one consolidated partner retainer.",
  },
  {
    label: "Lock in tomorrow's 11 AM slot",
    aiResponse:
      "Locked in for tomorrow at 11:00 AM ET! Calendar invite + encrypted intake vault link dispatched, and your opportunity has been promoted to Discovery Booked.",
  },
] as const;

export function getQuickReplyAiResponse(userText: string): string {
  const match = QUICK_REPLIES.find((r) => r.label === userText);
  return (
    match?.aiResponse ??
    "Logged in GoHighLevel — your assigned partner has been notified with this note and will respond shortly."
  );
}

function formatUsd(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

export function CrmDashboard({
  leads,
  selectedLeadId,
  onSelectLead,
  onAdvanceStage,
  onSimulateLead,
  onSendQuickReply,
  onOpenIntakeFunnel,
  simulationToast,
}: CrmDashboardProps) {
  const rawReducedMotion = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = mounted && rawReducedMotion;
  const [subTab, setSubTab] = useState<CrmSubTab>("opportunities");

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedLead = useMemo(
    () => leads.find((lead) => lead.id === selectedLeadId) ?? leads[0],
    [leads, selectedLeadId]
  );

  // Live computed KPIs
  const totalPipelineArr = useMemo(
    () => leads.reduce((sum, l) => sum + l.retainerArrUsd, 0),
    [leads]
  );
  const qualifiedCount = useMemo(
    () => leads.filter((l) => l.tier === "Hot" || l.score >= 70).length,
    [leads]
  );
  const bookedCount = useMemo(
    () =>
      leads.filter(
        (l) => l.stage === "discovery-booked" || l.stage === "retainer-sent"
      ).length,
    [leads]
  );

  const nextStageIdx = selectedLead
    ? STAGE_ORDER.indexOf(selectedLead.stage) + 1
    : -1;
  const nextStageMeta =
    nextStageIdx > 0 && nextStageIdx < STAGE_ORDER.length
      ? CRM_STAGES.find((s) => s.id === STAGE_ORDER[nextStageIdx])
      : null;

  const firstName = selectedLead
    ? selectedLead.contactName.trim().split(/\s+/)[0] || "there"
    : "there";

  return (
    <div className="space-y-6">
      {/* Top Command Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-white/12 bg-obsidian-elevated p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-sage">
            <span
              className="h-2 w-2 rounded-[2px] bg-sage motion-safe:animate-pulse"
              aria-hidden="true"
            />
            Aldergate Advisory · Accounting GHL Command Center (Simulated)
          </div>
          <h2 className="mt-1.5 font-serif text-2xl font-normal tracking-[-0.015em] text-alabaster sm:text-3xl">
            Live Retainer Pipeline &amp; Automation Hub
          </h2>
          <p className="mt-1 text-xs text-muted-inverse">
            What the managing partner sees the moment a qualified prospect
            completes the intake funnel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onSimulateLead}
            className="inline-flex items-center gap-2 rounded-sm bg-sage px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-obsidian transition-colors hover:bg-sage-hover"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
            Simulate Incoming Lead
          </button>
          <button
            type="button"
            onClick={onOpenIntakeFunnel}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-alabaster/85 transition-colors hover:border-sage/50 hover:text-sage"
          >
            Open Client Intake Funnel
          </button>
        </div>
      </div>

      {/* Live Toast Feedback */}
      <AnimatePresence>
        {simulationToast && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            className="flex items-center gap-2.5 rounded-lg border border-sage/45 bg-forest px-4 py-3 text-xs font-medium text-alabaster"
          >
            <Zap className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
            <span>{simulationToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4-Card Live KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <div className="rounded-lg border border-white/12 bg-obsidian-elevated p-4 sm:p-5">
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
            Active Retainer Pipeline ARR
          </span>
          <span className="mt-1.5 block font-mono text-2xl font-semibold tracking-[-0.02em] text-alabaster tabular-nums sm:text-3xl">
            {formatUsd(totalPipelineArr)}
          </span>
          <span className="mt-1 block text-xs text-white/50">
            {leads.length} open advisory opportunities
          </span>
        </div>

        <div className="rounded-lg border border-sage/30 bg-forest/55 p-4 sm:p-5">
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster/75">
            Avg. Speed-to-Lead
          </span>
          <span className="mt-1.5 block font-mono text-2xl font-semibold tracking-[-0.02em] text-sage tabular-nums sm:text-3xl">
            34 sec
          </span>
          <span className="mt-1 block text-xs text-alabaster/70">
            Automated CPA SMS SLA
          </span>
        </div>

        <div className="rounded-lg border border-white/12 bg-obsidian-elevated p-4 sm:p-5">
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
            Audit-Ready Qualified
          </span>
          <span className="mt-1.5 block font-mono text-2xl font-semibold tracking-[-0.02em] text-alabaster tabular-nums sm:text-3xl">
            {Math.round((qualifiedCount / Math.max(1, leads.length)) * 100)}%
            <span className="ml-1.5 text-sm font-medium text-sage">
              ({qualifiedCount}/{leads.length})
            </span>
          </span>
          <span className="mt-1 block text-xs text-white/50">
            Score 70+ auto-routed
          </span>
        </div>

        <div className="rounded-lg border border-white/12 bg-obsidian-elevated p-4 sm:p-5">
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
            Discovery Calls Booked
          </span>
          <span className="mt-1.5 block font-mono text-2xl font-semibold tracking-[-0.02em] text-alabaster tabular-nums sm:text-3xl">
            {bookedCount}
          </span>
          <span className="mt-1 block text-xs text-white/50">
            Discovery + Retainer stages
          </span>
        </div>
      </div>

      {/* Sub-Tab Switcher */}
      <div
        role="tablist"
        aria-label="CRM dashboard sections"
        className="inline-flex flex-wrap gap-1 rounded-lg border border-white/12 bg-obsidian-elevated p-1"
      >
        {(
          [
            { id: "opportunities", label: "Opportunities", icon: Kanban },
            { id: "conversations", label: "Conversations", icon: MessageSquare },
            { id: "automations", label: "Automations", icon: Workflow },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                active ? "text-obsidian" : "text-muted-inverse hover:text-alabaster"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="aldergate-crm-subtab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-sage"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-Tab Views */}
      <AnimatePresence mode="wait">
        {subTab === "opportunities" && (
          <motion.div
            key="opportunities"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            {/* 4-Column Kanban */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {CRM_STAGES.map((stage, stageIndex) => {
                const stageLeads = leads.filter((l) => l.stage === stage.id);
                const stageArr = stageLeads.reduce(
                  (sum, l) => sum + l.retainerArrUsd,
                  0
                );
                const dotClass =
                  stageIndex === 0
                    ? "bg-white/45"
                    : stageIndex === 1
                      ? "bg-sage/75"
                      : stageIndex === 2
                        ? "bg-sage"
                        : "bg-alabaster";

                return (
                  <div
                    key={stage.id}
                    className="flex flex-col rounded-xl border border-white/12 bg-obsidian-elevated/85 p-3.5"
                  >
                    <div className="mb-3 flex items-start justify-between gap-2 border-b border-white/10 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-[2px] ${dotClass}`}
                            aria-hidden="true"
                          />
                          <h3 className="text-sm font-semibold text-alabaster">
                            {stage.label}
                          </h3>
                          <span className="rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-alabaster/80 tabular-nums">
                            {stageLeads.length}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-white/50">
                          {stage.description}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold text-sage tabular-nums">
                        {formatUsd(stageArr)}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-2.5">
                      {stageLeads.length === 0 ? (
                        <div className="flex min-h-[110px] items-center justify-center rounded-lg border border-dashed border-white/12 px-3 text-center text-xs text-white/40">
                          No engagements in stage
                        </div>
                      ) : (
                        stageLeads.map((lead) => {
                          const isSelected = selectedLead?.id === lead.id;
                          return (
                            <motion.button
                              key={lead.id}
                              type="button"
                              layout={!prefersReducedMotion}
                              onClick={() => onSelectLead(lead.id)}
                              className={`flex w-full cursor-pointer flex-col rounded-lg border p-3.5 text-left transition-colors ${
                                isSelected
                                  ? "border-sage bg-forest/55"
                                  : "border-white/10 bg-obsidian hover:border-white/25"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <span
                                  className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] tabular-nums ${
                                    lead.tier === "Hot"
                                      ? "bg-sage text-obsidian"
                                      : "bg-white/12 text-alabaster/85"
                                  }`}
                                >
                                  {lead.score} · {lead.tier}
                                </span>
                                <span className="font-mono text-xs font-semibold text-alabaster tabular-nums">
                                  {formatUsd(lead.retainerArrUsd)}
                                </span>
                              </div>

                              <p className="mt-2.5 text-sm font-semibold leading-snug text-alabaster">
                                {lead.company}
                              </p>
                              <p className="mt-0.5 text-[11px] text-muted-inverse">
                                {lead.contactName} · {lead.entity}
                              </p>

                              {lead.isUserSubmitted && (
                                <span className="mt-2 inline-flex self-start rounded-sm bg-sage/20 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-sage">
                                  LIVE SUBMISSION
                                </span>
                              )}

                              <p className="mt-2.5 line-clamp-2 text-[11px] text-white/60">
                                {lead.goal}
                              </p>

                              <div className="mt-2.5 flex items-center justify-between border-t border-white/8 pt-2 font-mono text-[10px] text-white/45">
                                <span className="truncate">{lead.source}</span>
                                <span className="shrink-0">{lead.ageLabel}</span>
                              </div>
                            </motion.button>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Lead Inspector */}
            {selectedLead && (
              <div className="rounded-xl border border-sage/35 bg-obsidian-elevated p-5 sm:p-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-sage px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-obsidian tabular-nums">
                        Score {selectedLead.score} / 100 · {selectedLead.tier}
                      </span>
                      <span className="rounded-full border border-white/15 bg-obsidian px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-alabaster/80">
                        {selectedLead.scoring.responseSla}
                      </span>
                      {selectedLead.isUserSubmitted && (
                        <span className="rounded-full border border-sage/40 bg-forest px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-sage">
                          LIVE SUBMISSION
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-alabaster sm:text-3xl">
                        {selectedLead.company}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-inverse">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2
                            className="h-3.5 w-3.5 text-sage"
                            aria-hidden="true"
                          />
                          {selectedLead.entity} · {selectedLead.revenueBand}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                          {selectedLead.email}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                          <Phone
                            className="h-3.5 w-3.5 text-sage"
                            aria-hidden="true"
                          />
                          {selectedLead.phone}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <UserCheck
                            className="h-3.5 w-3.5 text-sage"
                            aria-hidden="true"
                          />
                          {selectedLead.assignedPartner}
                        </span>
                      </div>
                    </div>

                    <p className="max-w-2xl text-xs leading-relaxed text-alabaster/80">
                      {selectedLead.notes}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-sage/30 bg-forest/45 px-2.5 py-1 font-mono text-[10.5px] text-sage tabular-nums">
                        Est. tax upside: {formatUsd(selectedLead.estimatedTaxSavingsUsd)}/yr
                      </span>
                      {selectedLead.scoring.reasons.slice(0, 2).map((reason) => (
                        <span
                          key={reason}
                          className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-obsidian px-2.5 py-1 text-[11px] text-alabaster/75"
                        >
                          <Sparkles
                            className="h-3 w-3 text-sage"
                            aria-hidden="true"
                          />
                          {reason}
                        </span>
                      ))}
                    </div>

                    {selectedLead.bookedSlot && (
                      <div className="inline-flex items-center gap-2 rounded-md border border-sage/35 bg-forest/55 px-3 py-1.5 text-xs text-alabaster">
                        <Calendar
                          className="h-3.5 w-3.5 text-sage"
                          aria-hidden="true"
                        />
                        Booked diagnostic:{" "}
                        <span className="font-semibold text-sage">
                          {selectedLead.bookedSlot}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    {nextStageMeta ? (
                      <button
                        type="button"
                        onClick={() => onAdvanceStage(selectedLead.id)}
                        className="inline-flex items-center gap-2 rounded-sm bg-sage px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-obsidian transition-colors hover:bg-sage-hover"
                      >
                        <span>Advance Stage →</span>
                        <span className="sr-only">to {nextStageMeta.label}</span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-sage/40 bg-forest/55 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-sage">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Retainer Sent
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSubTab("conversations")}
                      className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-alabaster/85 transition-colors hover:border-sage/50 hover:text-sage"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      Open SMS Thread
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {subTab === "conversations" && (
          <motion.div
            key="conversations"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid overflow-hidden rounded-xl border border-white/12 bg-obsidian-elevated lg:grid-cols-12"
          >
            {/* Thread List */}
            <div className="border-b border-white/10 lg:col-span-4 lg:border-b-0 lg:border-r">
              <div className="border-b border-white/10 px-4 py-3.5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage">
                  2-Way SMS Inbox ({leads.length})
                </p>
              </div>
              <div className="max-h-[460px] divide-y divide-white/8 overflow-y-auto">
                {leads.map((lead) => {
                  const isActive = lead.id === selectedLead?.id;
                  const lastMsg = lead.messages[lead.messages.length - 1];
                  return (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => onSelectLead(lead.id)}
                      className={`flex w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                        isActive ? "bg-forest/50" : "hover:bg-white/[0.04]"
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                          lead.isUserSubmitted || isActive
                            ? "bg-sage"
                            : "bg-white/25"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold text-alabaster">
                            {lead.contactName}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-white/45">
                            {lead.ageLabel}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-sage/85">
                          {lead.company}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted-inverse">
                          {lastMsg?.text ?? "No messages yet"}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Thread */}
            {selectedLead && (
              <div className="flex flex-col lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                  <div>
                    <p className="text-sm font-semibold text-alabaster">
                      {selectedLead.contactName} ·{" "}
                      <span className="font-normal text-muted-inverse">
                        {selectedLead.company}
                      </span>
                    </p>
                    <p className="font-mono text-[11px] text-white/55 tabular-nums">
                      {selectedLead.phone} · {selectedLead.entity} ·{" "}
                      {selectedLead.assignedPartner}
                    </p>
                  </div>
                  <span className="rounded-full border border-sage/35 bg-forest/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sage">
                    CPA Concierge Active
                  </span>
                </div>

                <div className="flex-1 space-y-3 bg-obsidian/65 p-5 sm:min-h-[300px]">
                  {selectedLead.messages.map((msg) => {
                    if (msg.sender === "system") {
                      return (
                        <div
                          key={msg.id}
                          className="mx-auto max-w-lg rounded-md border border-white/10 bg-obsidian-elevated px-3.5 py-2 text-center font-mono text-[10.5px] text-muted-inverse"
                        >
                          {msg.text}
                        </div>
                      );
                    }
                    const isLead = msg.sender === "lead";
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isLead ? "items-start" : "items-end"
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed sm:max-w-[75%] ${
                            isLead
                              ? "rounded-tl-sm border border-white/12 bg-obsidian-elevated text-alabaster"
                              : "rounded-tr-sm border border-sage/35 bg-forest text-alabaster"
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="mt-1 px-1 font-mono text-[10px] text-white/40">
                          {msg.author} · {msg.timestamp}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* 3 Quick-Reply Simulation Chips */}
                <div className="border-t border-white/10 bg-obsidian-elevated p-4 sm:p-5">
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                    <Send className="h-3 w-3 text-sage" aria-hidden="true" />
                    Simulate Client Reply (Live 750ms AI Concierge Response)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_REPLIES.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() =>
                          onSendQuickReply(selectedLead.id, chip.label)
                        }
                        className="rounded-full border border-white/15 bg-obsidian px-3.5 py-1.5 text-xs font-medium text-alabaster/85 transition-colors hover:border-sage hover:text-sage"
                      >
                        &ldquo;{chip.label}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {subTab === "automations" && selectedLead && (
          <motion.div
            key="automations"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            {/* 5-Node Visual Workflow Graph */}
            <div className="rounded-xl border border-white/12 bg-obsidian-elevated p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-sage">
                    Active Workflow · Selected Lead
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-normal text-alabaster">
                    {selectedLead.company} — Automated Routing Graph
                  </h3>
                </div>
                <span className="rounded-full border border-sage/35 bg-forest/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sage">
                  All 5 Nodes Executed
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-5">
                {[
                  {
                    step: "01",
                    title: "Intake Webhook",
                    detail: "POST event received",
                    icon: Webhook,
                  },
                  {
                    step: "02",
                    title: "AI Entity Scoring",
                    detail: `${selectedLead.score}/100 · ${selectedLead.tier}`,
                    icon: Sparkles,
                  },
                  {
                    step: "03",
                    title: "GHL Pipeline Upsert",
                    detail: selectedLead.stage.replace("-", " "),
                    icon: Kanban,
                  },
                  {
                    step: "04",
                    title: "Partner Slack Alert",
                    detail: selectedLead.assignedPartner.split(",")[0],
                    icon: Zap,
                  },
                  {
                    step: "05",
                    title: "Instant SMS & Doc Checklist",
                    detail: "34s SLA delivered",
                    icon: MessageSquare,
                  },
                ].map((node, idx) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.step}
                      className="relative flex flex-col justify-between rounded-lg border border-sage/30 bg-obsidian p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-sage text-obsidian">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] text-sage">
                          {node.step}
                        </span>
                      </div>
                      <div className="mt-4">
                        <p className="text-xs font-semibold text-alabaster">
                          {node.title}
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-inverse">
                          {node.detail}
                        </p>
                      </div>
                      {idx < 4 && (
                        <ChevronRight
                          aria-hidden="true"
                          className="absolute -right-2.5 top-1/2 hidden h-5 w-5 -translate-y-1/2 rounded-full border border-sage/40 bg-obsidian text-sage md:block"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <AutomationTrace
              payload={selectedLead.payload}
              smsBody={selectedLead.smsBody}
              scoring={selectedLead.scoring}
              firstName={firstName}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
