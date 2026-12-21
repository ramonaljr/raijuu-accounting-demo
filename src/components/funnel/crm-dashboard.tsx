"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import type { CrmConfig, CrmProps, MessageRole } from "@/components/crm/types";
import {
  hydrateSeedLead,
  type CrmWorkspaceLead,
} from "@/components/funnel/workspace-lead";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmStageId,
} from "@/lib/aldergate-data";

const newId = (id: string) =>
  `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const ODDS = [0.1, 0.35, 0.65, 0.85];

const SENDER = {
  in: "lead",
  out: "ai",
  auto: "ai",
  system: "system",
} as const;

const CONFIG: CrmConfig<CrmWorkspaceLead> = {
  brand: "Aldergate",
  greetingName: "Arthur",
  person: "client",
  people: "clients",
  valueLabel: "Yearly fee",
  monthly: [
    62000, 71000, 96000, 128000, 84000, 66000, 72000, 79000, 91000, 103000,
    88000, 54000,
  ],
  monthlyTarget: 80000,
  stages: CRM_STAGES.map((s, i) => ({
    id: s.id,
    label: s.label,
    odds: ODDS[i],
  })),
  theme: {
    bg: "#e4e7e6",
    card: "#fafbfa",
    ink: "#0d1512",
    muted: "#53605a",
    line: "#d3d9d6",
    a: ["#1f634d", "#ffffff"],
    b: ["#89bfa9", "#06110d"],
    dark: ["#06110d", "#f2f3f3"],
    hi: ["#cfe3da", "#0d1512"],
    chart: "#1f634d",
    radius: 4,
    pill: 4,
    headingFont: "var(--font-serif)",
  },
  steps: [
    {
      title: "The form is finished",
      detail:
        "The owner shares the entity type, revenue and what they need help with.",
    },
    {
      title: "The lead gets a score",
      detail:
        "Revenue, entity type and timing decide which partner should call.",
    },
    {
      title: "A contact and a deal are created",
      detail: "The likely yearly fee and tax savings are saved on the deal.",
    },
    {
      title: "A checklist goes out",
      detail: "The client gets a short list of returns and reports to bring.",
    },
    {
      title: "A partner call is booked",
      detail: "The slot lands on the calendar and the card moves along.",
    },
  ],
  asks: [
    {
      text: "What should I bring to the call?",
      reply: (d) =>
        "Your last two business returns, a current profit and loss report, and any letters from the IRS or your state.",
    },
    {
      text: "Can you fix last year too?",
      reply: (d) =>
        `Usually, yes. We would check ${d.company ?? "your"} returns first, then tell you if an amended return is worth filing.`,
    },
    {
      text: "How does pricing work?",
      reply: (d) =>
        "A fixed monthly fee, agreed before we start. The partner will confirm it on the call.",
    },
  ],
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.contactName,
    company: lead.company,
    email: lead.email,
    phone: lead.phone,
    title: lead.goal.charAt(0).toUpperCase() + lead.goal.slice(1),
    value: lead.retainerArrUsd,
    score: lead.score,
    stage: lead.stage,
    owner: lead.assignedPartner,
    source: lead.source,
    age: lead.ageLabel,
    slot: lead.bookedSlot,
    live: lead.isUserSubmitted,
    fields: [
      { label: "Entity", value: lead.entity },
      { label: "Revenue", value: lead.revenueBand },
      {
        label: "Possible tax savings",
        value: `$${lead.estimatedTaxSavingsUsd.toLocaleString("en-US")}`,
      },
    ],
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "lead"
          ? "in"
          : m.sender === "ai"
            ? m.author === "You"
              ? "out"
              : "auto"
            : "system",
      text: m.text,
      time: m.timestamp,
    })),
  }),
  move: (lead, stage) => ({ ...lead, stage: stage as CrmStageId }),
  addMessage: (lead, role: MessageRole, text) => ({
    ...lead,
    messages: [
      ...lead.messages,
      {
        id: newId(lead.id),
        sender: SENDER[role],
        author:
          role === "out"
            ? "You"
            : role === "in"
              ? lead.contactName
              : "Aldergate",
        text,
        timestamp: "Just now",
      },
    ],
  }),
  sample: (n, id) =>
    hydrateSeedLead(
      {
        ...CRM_SIMULATED_LEADS[n % CRM_SIMULATED_LEADS.length],
        id,
        stage: "new-inquiry",
        ageLabel: "Just now",
      },
      n + 2,
    ),
};

export function CrmDashboard(props: CrmProps<CrmWorkspaceLead>) {
  return <CrmShell config={CONFIG} {...props} />;
}

/** Shared with the form, so both sides show the same steps and colours */
export const CRM_LOOK = { steps: CONFIG.steps, theme: CONFIG.theme };
