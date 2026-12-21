"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LayoutDashboard, ListChecks } from "lucide-react";
import {
  FunnelFlow,
  type AccountingSubmissionSnapshot,
} from "@/components/funnel/funnel-flow";
import {
  CrmDashboard,
  getQuickReplyAiResponse,
  type CrmWorkspaceLead,
} from "@/components/funnel/crm-dashboard";
import {
  CRM_INITIAL_LEADS,
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  buildSmsPreview,
  buildWebhookPayload,
  type AccountingLeadInput,
  type AccountingLeadScoreResult,
  type CrmLead,
  type CrmStageId,
  type FunnelEntityValue,
  type FunnelRevenueValue,
} from "@/lib/aldergate-data";

type WorkspaceView = "funnel" | "crm";

const STAGE_ORDER: CrmStageId[] = [
  "new-inquiry",
  "audit-scored",
  "discovery-booked",
  "retainer-sent",
];

const DEMO_PHONES = [
  "(212) 555-0134",
  "(512) 555-0178",
  "(646) 555-0193",
  "(212) 555-0162",
  "(512) 555-0115",
  "(917) 555-0141",
];

function mapEntityLabel(entity: string): FunnelEntityValue {
  const norm = entity.toLowerCase();
  if (norm.includes("multi")) return "multi-entity";
  if (norm.includes("c-corp")) return "c-corp";
  if (norm.includes("s-corp")) return "s-corp";
  return "llc";
}

function mapRevenueLabel(band: string): FunnelRevenueValue {
  if (band.includes("10M+")) return "10m-plus";
  if (band.includes("2M")) return "2m-10m";
  if (band.includes("500K –")) return "500k-2m";
  return "under-500k";
}

function hydrateSeedLead(seed: CrmLead, index: number): CrmWorkspaceLead {
  const phone = DEMO_PHONES[index % DEMO_PHONES.length];
  const entityVal = mapEntityLabel(seed.entity);
  const revVal = mapRevenueLabel(seed.revenueBand);

  const input: AccountingLeadInput = {
    entity: entityVal,
    revenue: revVal,
    goal: seed.goal.toLowerCase().includes("diligence")
      ? "fundraise-diligence"
      : seed.goal.toLowerCase().includes("cfo")
        ? "fractional-cfo"
        : seed.goal.toLowerCase().includes("close")
          ? "monthly-close"
          : "tax-reduction",
    timeline: seed.tier === "Hot" ? "immediate" : "this-quarter",
    name: seed.contactName,
    company: seed.company,
    email: seed.email,
    phone,
  };

  const scoring: AccountingLeadScoreResult = {
    score: seed.score,
    tier: seed.tier,
    tierLabel:
      seed.tier === "Hot"
        ? "Priority Partner Call"
        : seed.tier === "Warm"
          ? "Qualified Diagnostic"
          : "Briefing Nurture Sequence",
    estimatedRetainerArrUsd: seed.retainerArrUsd,
    estimatedTaxSavingsUsd: seed.estimatedTaxSavingsUsd,
    recommendedPackage:
      seed.retainerArrUsd >= 45000
        ? "Executive CFO Partner"
        : seed.retainerArrUsd >= 28000
          ? "Growth Advisory"
          : "Core Tax & Close",
    assignedPartner: seed.assignedPartner,
    responseSla: seed.tier === "Hot" ? "< 15 min partner SMS" : "Same business day",
    reasons: [
      `${seed.entity} · ${seed.revenueBand} profile`,
      `Routed via ${seed.source}`,
    ],
  };

  const payload = buildWebhookPayload(input, scoring);
  const smsBody = buildSmsPreview(input, scoring);

  return {
    ...seed,
    phone,
    payload,
    smsBody,
    scoring,
    messages: [
      {
        id: `${seed.id}-sys`,
        sender: "system",
        author: "GHL Workflow",
        text: `Inbound lead via ${seed.source} · AI scored ${seed.score}/100 (${seed.tier}) · Assigned to ${seed.assignedPartner}.`,
        timestamp: seed.ageLabel,
      },
      {
        id: `${seed.id}-ai`,
        sender: "ai",
        author: "Aldergate AI Concierge",
        text: smsBody,
        timestamp: "34s SLA",
      },
    ],
  };
}

const INITIAL_WORKSPACE_LEADS: CrmWorkspaceLead[] =
  CRM_INITIAL_LEADS.map(hydrateSeedLead);

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = mounted && rawReducedMotion;

  const [activeView, setActiveView] = useState<WorkspaceView>("funnel");
  const [leads, setLeads] = useState<CrmWorkspaceLead[]>(INITIAL_WORKSPACE_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    INITIAL_WORKSPACE_LEADS[0].id
  );
  const [userLeadId, setUserLeadId] = useState<string | null>(null);
  const [unreadCrmCount, setUnreadCrmCount] = useState<number>(0);
  const [simIndex, setSimIndex] = useState<number>(0);
  const [simulationToast, setSimulationToast] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (searchParams.get("view") === "crm") {
      setActiveView("crm");
    }
  }, [searchParams]);

  function openView(next: WorkspaceView) {
    setActiveView(next);
    if (next === "crm") {
      setUnreadCrmCount(0);
    }
  }

  function handleLeadSubmitted(snapshot: AccountingSubmissionSnapshot) {
    const id = `lead-live-${Date.now()}`;
    const contactName = snapshot.input.name?.trim() || "Morgan Halstead";
    const company = snapshot.input.company?.trim() || "Live Inquiry Entity";
    const email = snapshot.input.email?.trim() || "lead@aldergate-demo.example";
    const phone = snapshot.input.phone?.trim() || "(212) 555-0149";

    const entityLabel =
      snapshot.input.entity === "multi-entity"
        ? "Multi-Entity"
        : snapshot.input.entity.toUpperCase();

    const revenueLabel =
      snapshot.input.revenue === "10m-plus"
        ? "$10M+"
        : snapshot.input.revenue === "2m-10m"
          ? "$2M – $10M"
          : snapshot.input.revenue === "500k-2m"
            ? "$500K – $2M"
            : "Under $500K";

    const newLead: CrmWorkspaceLead = {
      id,
      company,
      contactName,
      email,
      phone,
      entity: entityLabel,
      revenueBand: revenueLabel,
      goal: snapshot.input.goal.replace(/-/g, " "),
      score: snapshot.scoring.score,
      tier: snapshot.scoring.tier,
      retainerArrUsd: snapshot.scoring.estimatedRetainerArrUsd,
      estimatedTaxSavingsUsd: snapshot.scoring.estimatedTaxSavingsUsd,
      stage: "audit-scored",
      assignedPartner: snapshot.scoring.assignedPartner,
      source: "Live Intake Funnel",
      ageLabel: "Just now",
      notes: `Live funnel submission (${entityLabel}, ${revenueLabel}) — scored ${snapshot.scoring.score}/100 and routed to ${snapshot.scoring.assignedPartner}.`,
      isUserSubmitted: true,
      payload: snapshot.payload,
      smsBody: snapshot.smsBody,
      scoring: snapshot.scoring,
      messages: [
        {
          id: `${id}-sys`,
          sender: "system",
          author: "GHL Workflow",
          text: `Live funnel inquiry ${company} captured · AI scored ${snapshot.scoring.score}/100 (${snapshot.scoring.tier}) · Assigned to ${snapshot.scoring.assignedPartner}.`,
          timestamp: "Just now",
        },
        {
          id: `${id}-ai`,
          sender: "ai",
          author: "Aldergate AI Concierge",
          text: snapshot.smsBody,
          timestamp: "34s SLA",
        },
      ],
    };

    setLeads((prev) => [newLead, ...prev]);
    setSelectedLeadId(id);
    setUserLeadId(id);
    setUnreadCrmCount((c) => c + 1);
    setSimulationToast(
      `Synced ${company} ($${snapshot.scoring.estimatedRetainerArrUsd.toLocaleString("en-US")} ARR) into Entity Audit Scored.`
    );
  }

  function handleSlotBooked(slotLabel: string) {
    if (!userLeadId) return;
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== userLeadId) return lead;
        return {
          ...lead,
          stage: "discovery-booked",
          bookedSlot: slotLabel,
          messages: [
            ...lead.messages,
            {
              id: `${lead.id}-book-${Date.now()}`,
              sender: "system",
              author: "Calendar Sync",
              text: `15-min partner diagnostic booked for ${slotLabel}. Auto-promoted to Discovery Booked.`,
              timestamp: "Just now",
            },
          ],
        };
      })
    );
    setUnreadCrmCount((c) => c + 1);
  }

  function handleAdvanceStage(leadId: string) {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const idx = STAGE_ORDER.indexOf(lead.stage);
        if (idx < 0 || idx >= STAGE_ORDER.length - 1) return lead;
        const nextStage = STAGE_ORDER[idx + 1];
        const nextLabel =
          CRM_STAGES.find((s) => s.id === nextStage)?.label ?? nextStage;
        return {
          ...lead,
          stage: nextStage,
          messages: [
            ...lead.messages,
            {
              id: `${lead.id}-stage-${Date.now()}`,
              sender: "system",
              author: "Pipeline Automation",
              text: `Opportunity moved to "${nextLabel}".`,
              timestamp: "Just now",
            },
          ],
        };
      })
    );
  }

  function handleSimulateLead() {
    const preset = CRM_SIMULATED_LEADS[simIndex % CRM_SIMULATED_LEADS.length];
    setSimIndex((n) => n + 1);

    const id = `lead-sim-${Date.now()}`;
    const baseLead: CrmLead = {
      ...preset,
      id,
      stage: "new-inquiry",
      ageLabel: "Just now",
    };
    const hydrated = hydrateSeedLead(baseLead, simIndex + 2);
    hydrated.messages = [
      {
        id: `${id}-sys`,
        sender: "system",
        author: "Intake Webhook",
        text: `Incoming ${preset.source} lead captured · Scoring entity structure via AI...`,
        timestamp: "Just now",
      },
      {
        id: `${id}-ai`,
        sender: "ai",
        author: "Aldergate AI Concierge",
        text: hydrated.smsBody,
        timestamp: "Queued · 34s SLA",
      },
    ];

    setLeads((prev) => [hydrated, ...prev]);
    setSelectedLeadId(id);
    setSimulationToast(
      `Incoming lead: ${preset.company} (${preset.contactName}) → Scoring entity profile...`
    );

    const promote = () => {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === id
            ? {
                ...lead,
                stage: "audit-scored",
                messages: lead.messages.map((m) =>
                  m.id === `${id}-sys`
                    ? {
                        ...m,
                        text: `AI scored ${preset.score}/100 (${preset.tier}) · Auto-promoted to Entity Audit Scored & SMS dispatched in 34s.`,
                      }
                    : m
                ),
              }
            : lead
        )
      );
      setSimulationToast(
        `${preset.company} scored ${preset.score}/100 (${preset.tier}) → moved to Entity Audit Scored & checklist sent.`
      );
    };

    if (prefersReducedMotion) {
      promote();
    } else {
      window.setTimeout(promote, 1200);
    }
  }

  function handleSendQuickReply(leadId: string, userText: string) {
    const aiText = getQuickReplyAiResponse(userText);
    const ts = Date.now();

    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const firstName = lead.contactName.trim().split(/\s+/)[0] || "Client";
        return {
          ...lead,
          messages: [
            ...lead.messages,
            {
              id: `${leadId}-u-${ts}`,
              sender: "lead",
              author: firstName,
              text: userText,
              timestamp: "Just now",
            },
          ],
        };
      })
    );

    const appendAi = () => {
      setLeads((prev) =>
        prev.map((lead) => {
          if (lead.id !== leadId) return lead;
          return {
            ...lead,
            messages: [
              ...lead.messages,
              {
                id: `${leadId}-a-${ts}`,
                sender: "ai",
                author: "Aldergate AI Concierge",
                text: aiText,
                timestamp: "Auto-reply · <1s",
              },
            ],
          };
        })
      );
    };

    if (prefersReducedMotion) {
      appendAi();
    } else {
      window.setTimeout(appendAi, 750);
    }
  }

  return (
    <div className="space-y-8">
      {/* Spring layoutId Perspective Switcher */}
      <div className="flex flex-col items-center gap-3 text-center">
        <div
          role="tablist"
          aria-label="Switch between Client Intake Funnel and Accounting GHL CRM"
          className="inline-flex rounded-lg border border-white/15 bg-obsidian-elevated p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "funnel"}
            onClick={() => openView("funnel")}
            className={`relative inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:text-sm ${
              activeView === "funnel"
                ? "text-obsidian"
                : "text-alabaster/75 hover:text-alabaster"
            }`}
          >
            {activeView === "funnel" && (
              <motion.span
                layoutId="aldergate-workspace-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-md bg-sage"
              />
            )}
            <ListChecks className="relative z-10 h-4 w-4" aria-hidden="true" />
            <span className="relative z-10">Client Intake Funnel</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeView === "crm"}
            onClick={() => openView("crm")}
            className={`relative inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:text-sm ${
              activeView === "crm"
                ? "text-obsidian"
                : "text-alabaster/75 hover:text-alabaster"
            }`}
          >
            {activeView === "crm" && (
              <motion.span
                layoutId="aldergate-workspace-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-md bg-sage"
              />
            )}
            <LayoutDashboard
              className="relative z-10 h-4 w-4"
              aria-hidden="true"
            />
            <span className="relative z-10">Accounting GHL CRM</span>
            {unreadCrmCount > 0 && activeView !== "crm" && (
              <span className="relative z-10 rounded-full bg-sage px-2 py-0.5 font-mono text-[10px] font-bold text-obsidian tabular-nums">
                +{unreadCrmCount} New
              </span>
            )}
          </button>
        </div>

        <p className="max-w-2xl text-xs text-muted-inverse sm:text-[13px]">
          <span className="font-semibold text-alabaster">
            Client Intake Funnel
          </span>{" "}
          = the front-end tax qualifier prospects complete ·{" "}
          <span className="font-semibold text-sage">Accounting GHL CRM</span> =
          the back-end pipeline tracking retainers, 2-way SMS &amp; automated
          workflows.
        </p>
      </div>

      {/* Active Workspace View */}
      <AnimatePresence mode="wait">
        {activeView === "funnel" ? (
          <motion.div
            key="view-funnel"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="mx-auto max-w-5xl"
          >
            <FunnelFlow
              onLeadSubmitted={handleLeadSubmitted}
              onSlotBooked={handleSlotBooked}
              onOpenCrm={() => openView("crm")}
            />
          </motion.div>
        ) : (
          <motion.div
            key="view-crm"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="mx-auto max-w-7xl"
          >
            <CrmDashboard
              leads={leads}
              selectedLeadId={selectedLeadId}
              onSelectLead={setSelectedLeadId}
              onAdvanceStage={handleAdvanceStage}
              onSimulateLead={handleSimulateLead}
              onSendQuickReply={handleSendQuickReply}
              onOpenIntakeFunnel={() => openView("funnel")}
              simulationToast={simulationToast}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
