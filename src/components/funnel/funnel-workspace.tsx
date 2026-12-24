"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { LayoutDashboard, ListChecks } from "lucide-react";
import {
  FunnelFlow,
  type AccountingSubmissionSnapshot,
} from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";
import {
  hydrateSeedLead,
  type CrmWorkspaceLead,
} from "@/components/funnel/workspace-lead";
import { CRM_INITIAL_LEADS } from "@/lib/aldergate-data";
import { ingestLiveLead } from "@/components/crm/adapters";
import {
  EmbedModeBridge,
  attributionTags,
  attributionValues,
  captureUtmAttribution,
  formatAttributionSource,
  readUtmAttribution,
  useEmbedMode,
} from "@/components/crm/funnel";
import { day } from "@/components/crm/store";

export interface BookedSlotPayload {
  label: string;
  start: string;
  end: string;
  resource?: string;
}

type WorkspaceView = "funnel" | "crm";

const INITIAL_WORKSPACE_LEADS: CrmWorkspaceLead[] =
  CRM_INITIAL_LEADS.map(hydrateSeedLead);

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const embed = useEmbedMode();

  const [activeView, setActiveView] = useState<WorkspaceView>("funnel");
  const [leads, setLeads] = useState<CrmWorkspaceLead[]>(
    INITIAL_WORKSPACE_LEADS,
  );
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    INITIAL_WORKSPACE_LEADS[0].id,
  );
  const [userLeadId, setUserLeadId] = useState<string | null>(null);
  const [unreadCrmCount, setUnreadCrmCount] = useState<number>(0);

  useEffect(() => {
    captureUtmAttribution();
  }, []);

  useEffect(() => {
    if (!embed && searchParams.get("view") === "crm") {
      setActiveView("crm");
    }
  }, [embed, searchParams]);

  const showCrm = !embed && activeView === "crm";

  function openView(next: WorkspaceView) {
    if (embed && next === "crm") return;
    setActiveView(next);
    if (next === "crm") {
      setUnreadCrmCount(0);
    }
  }

  function handleLeadSubmitted(snapshot: AccountingSubmissionSnapshot) {
    const utm = readUtmAttribution();
    const source = formatAttributionSource("Live Intake Funnel", utm);
    const tags = attributionTags(utm);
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
      source,
      ageLabel: "Just now",
      notes: `Live funnel submission (${entityLabel}, ${revenueLabel}) — scored ${snapshot.scoring.score}/100 and routed to ${snapshot.scoring.assignedPartner}.`,
      utm: utm as Record<string, string | undefined>,
      isUserSubmitted: true,
      payload: snapshot.payload,
      smsBody: snapshot.smsBody,
      scoring: snapshot.scoring,
      messages: [
        {
          id: `${id}-sys`,
          sender: "system",
          author: "CRM",
          text: `Live funnel inquiry ${company} captured · AI scored ${snapshot.scoring.score}/100 (${snapshot.scoring.tier}) · Assigned to ${snapshot.scoring.assignedPartner}.`,
          timestamp: "Just now",
        },
        {
          id: `${id}-ai`,
          sender: "ai",
          author: "Aldergate AI Concierge",
          text: snapshot.smsBody,
          timestamp: "Just now",
        },
      ],
    };

    setLeads((prev) => [newLead, ...prev]);
    setSelectedLeadId(id);
    setUserLeadId(id);
    setUnreadCrmCount((c) => c + 1);
    void ingestLiveLead(
      {
        id: newLead.id,
        name: newLead.contactName,
        company: newLead.company,
        email: newLead.email,
        phone: newLead.phone,
        title: `${entityLabel} · ${newLead.goal}`,
        value: newLead.retainerArrUsd,
        score: newLead.score,
        stage: newLead.stage,
        owner: newLead.assignedPartner,
        source: newLead.source,
        age: newLead.ageLabel,
        ...(tags.length ? { tags } : {}),
        values: {
          entity:
            entityLabel === "S-CORP"
              ? "S-Corp"
              : entityLabel === "C-CORP"
                ? "C-Corp"
                : entityLabel,
          revenue: revenueLabel.replace(" – ", " to "),
          savings: newLead.estimatedTaxSavingsUsd,
          ...attributionValues(utm),
        },
        messages: newLead.messages.map((m) => ({
          id: m.id,
          role: m.sender === "lead" ? "in" : m.sender === "ai" ? "auto" : "system",
          text: m.text,
          time: m.timestamp,
        })),
        live: true,
      },
      "/accounting-demo",
    );
  }

  function handleSlotBooked(slotInput: string | BookedSlotPayload) {
    if (!userLeadId) return;
    const slotLabel = typeof slotInput === "string" ? slotInput : slotInput.label;
    const bookedSlotStart =
      typeof slotInput === "string" ? undefined : slotInput.start;
    const bookedSlotEnd =
      typeof slotInput === "string" ? undefined : slotInput.end;
    const bookedResource =
      typeof slotInput === "string" ? undefined : slotInput.resource;

    const currentLead = leads.find((l) => l.id === userLeadId);

    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== userLeadId) return lead;
        return {
          ...lead,
          stage: "discovery-booked",
          bookedSlot: slotLabel,
          bookedSlotStart,
          bookedSlotEnd,
          bookedResource,
          messages: [
            ...lead.messages,
            {
              id: `${lead.id}-book-${Date.now()}`,
              sender: "system",
              author: "Calendar",
              text: `15-min partner diagnostic booked for ${slotLabel}. Auto-promoted to Discovery Booked.`,
              timestamp: "Just now",
            },
          ],
        };
      }),
    );
    setUnreadCrmCount((c) => c + 1);

    if (currentLead) {
      const start = bookedSlotStart || `${day(1)}T10:00`;
      const end = bookedSlotEnd || `${day(1)}T10:30`;
      const resource = bookedResource || currentLead.assignedPartner;

      void ingestLiveLead(
        {
          id: currentLead.id,
          name: currentLead.contactName,
          company: currentLead.company,
          email: currentLead.email,
          phone: currentLead.phone,
          stage: "discovery-booked",
          slot: slotLabel,
          owner: resource,
          live: true,
        },
        "/accounting-demo",
        {
          update: true,
          event: {
            id: `evt-funnel-${currentLead.id}`,
            title: `Partner Discovery: ${currentLead.company} (${currentLead.contactName})`,
            start,
            end,
            dealId: currentLead.id,
            resource,
            status: "confirmed",
            notes: slotLabel,
          },
          records: [
            {
              id: `rec-funnel-documents-${currentLead.id}`,
              object: "documents",
              dealId: currentLead.id,
              values: {
                name: "Last two business tax returns & YTD P&L",
                status: "Requested",
                due: day(3),
                notes: `Discovery prep checklist for ${currentLead.company}.`,
              },
            },
          ],
        },
      );
    }
  }

  return (
    <div className="space-y-8">
      <EmbedModeBridge />
      {/* Spring layoutId Perspective Switcher */}
      {!embed && (
        <div className="flex flex-col items-center gap-3 text-center">
          <div
            role="tablist"
            aria-label="Switch between Client Intake Funnel and Accounting CRM"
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
              <span className="relative z-10">Accounting CRM</span>
              {unreadCrmCount > 0 && activeView !== "crm" && (
                <span className="relative z-10 rounded-full bg-sage px-2 py-0.5 font-mono text-[12px] font-bold text-obsidian tabular-nums">
                  +{unreadCrmCount} New
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Funnel stays mounted so switching to CRM never wipes answers/confirmations */}
      <div className={!showCrm ? "mx-auto max-w-5xl" : "hidden"}>
        <FunnelFlow
          onLeadSubmitted={handleLeadSubmitted}
          onSlotBooked={handleSlotBooked}
          onOpenCrm={() => openView("crm")}
        />
      </div>
      {showCrm && (
        <div className="mx-auto max-w-7xl">
          <CrmDashboard
            leads={leads}
            focusedLeadId={selectedLeadId}
            onOpenFunnel={() => openView("funnel")}
          />
        </div>
      )}
    </div>
  );
}
