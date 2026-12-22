"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { day } from "@/components/crm/store";
import type { CrmConfig, CrmProps } from "@/components/crm/types";
import {
  hydrateSeedLead,
  type CrmWorkspaceLead,
} from "@/components/funnel/workspace-lead";
import { CRM_SIMULATED_LEADS, CRM_STAGES } from "@/lib/aldergate-data";

const ODDS = [0.1, 0.35, 0.65, 0.85];

const ENTITIES = ["LLC", "S-Corp", "C-Corp", "Multi-Entity"];

/** The form sends "S-CORP"; match it to the choice so filters and rules find it */
function entityChoice(value: string) {
  return ENTITIES.find((e) => e.toLowerCase() === value.toLowerCase()) ?? value;
}

const CONFIG: CrmConfig<CrmWorkspaceLead> = {
  brand: "Aldergate",
  greetingName: "Elena",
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
    bg: "#e9ebe6",
    card: "#fbfbf9",
    ink: "#202b12",
    muted: "#5d6455",
    line: "#d8dbd3",
    a: ["#4a5a35", "#ffffff"],
    b: ["#f6f986", "#202b12"],
    dark: ["#0e1209", "#f6f6f6"],
    hi: ["#eff1c4", "#202b12"],
    chart: "#4a5a35",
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
  fields: [
    {
      id: "entity",
      label: "Entity",
      type: "choice",
      options: ENTITIES,
    },
    {
      id: "revenue",
      label: "Yearly revenue",
      type: "choice",
      options: ["Under $500K", "$500K to $2M", "$2M to $10M", "$10M+"],
    },
    { id: "savings", label: "Possible tax savings", type: "money" },
    { id: "yearEnd", label: "Year end", type: "date" },
    {
      id: "software",
      label: "Bookkeeping software",
      type: "choice",
      options: ["QuickBooks", "Xero", "Spreadsheets", "Other"],
    },
    { id: "letter", label: "Engagement letter signed", type: "yesno" },
  ],
  objects: [
    {
      id: "filings",
      label: "Filings",
      single: "Filing",
      fields: [
        { id: "name", label: "Return", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Waiting on client", "Preparing", "In review", "Filed"],
        },
        { id: "year", label: "Tax year", type: "text" },
        { id: "due", label: "Due", type: "date" },
        { id: "owed", label: "Tax owed", type: "money" },
        { id: "extension", label: "Extension filed", type: "yesno" },
      ],
    },
    {
      id: "documents",
      label: "Documents",
      single: "Document",
      fields: [
        { id: "name", label: "Document", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Requested", "Received", "Checked"],
        },
        { id: "due", label: "Needed by", type: "date" },
        { id: "notes", label: "Notes", type: "text" },
      ],
    },
  ],
  records: () => [
    {
      object: "filings",
      person: "David Chen",
      values: {
        name: "1120-S and state PTET",
        status: "Preparing",
        year: "2026",
        due: day(34),
        owed: 18400,
        extension: false,
      },
    },
    {
      object: "filings",
      person: "Jonathan Mercer",
      values: {
        name: "1065 with 11 K-1s",
        status: "Waiting on client",
        year: "2026",
        due: day(41),
        extension: true,
      },
    },
    {
      object: "filings",
      person: "Claire Morales",
      values: {
        name: "1120 with R&D credit",
        status: "In review",
        year: "2026",
        due: day(20),
        owed: 0,
        extension: false,
      },
    },
    {
      object: "documents",
      person: "Jonathan Mercer",
      values: {
        name: "K-1 owner list",
        status: "Requested",
        due: day(4),
        notes: "All 11 entities",
      },
    },
    {
      object: "documents",
      person: "David Chen",
      values: {
        name: "Year-end bank statements",
        status: "Received",
        due: day(-1),
      },
    },
    {
      object: "documents",
      person: "Dr. Priya Nair",
      values: { name: "Payroll summary", status: "Requested", due: day(6) },
    },
    {
      object: "documents",
      person: "Owen Gallagher",
      values: { name: "Last filed return", status: "Checked", due: day(-8) },
    },
  ],
  companies: {
    fields: [
      { id: "entity", label: "Entity type", type: "text" },
      { id: "yearEnd", label: "Year end", type: "text" },
    ],
    records: () => [
      {
        name: "Northbrook Precision Mfg.",
        values: {
          status: "Active",
          industry: "Manufacturing",
          yearEnd: "December",
        },
      },
      {
        name: "Kestrel Data Systems",
        values: {
          status: "Prospect",
          industry: "Software",
          yearEnd: "December",
        },
      },
      {
        name: "Mercer Ridge Holdings",
        values: { status: "Active", industry: "Real estate", yearEnd: "June" },
      },
      {
        name: "Redwood Dental Collective",
        values: {
          status: "Prospect",
          industry: "Healthcare",
          yearEnd: "December",
        },
      },
      {
        name: "Cinder & Oak Hospitality",
        values: {
          status: "Prospect",
          industry: "Restaurants",
          yearEnd: "September",
        },
      },
    ],
  },
  rules: [
    {
      when: { type: "created" },
      if: { field: "entity", op: "is", value: "C-Corp" },
      steps: [{ type: "owner", owner: "Elena Marsh, CPA" }],
    },
    {
      when: { type: "created" },
      if: { field: "savings", op: "more", value: "20000" },
      steps: [
        { type: "task", title: "Read the last return for {name}", days: 0 },
      ],
    },
    {
      when: { type: "stage", stage: "discovery-booked" },
      steps: [
        { type: "task", title: "Send {name} the document list", days: 1 },
      ],
    },
    {
      when: { type: "stage", stage: "retainer-sent" },
      steps: [
        {
          type: "message",
          text: "Hi {name}, your engagement letter is ready to read. Reply here with any questions.",
        },
        { type: "wait", amount: 2, unit: "days" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "retainer-sent" },
        },
        {
          type: "task",
          title: "Call {name} about the engagement letter",
          days: 0,
        },
      ],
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
    values: {
      entity: entityChoice(lead.entity),
      revenue: lead.revenueBand.replace(" – ", " to "),
      savings: lead.estimatedTaxSavingsUsd,
    },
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
