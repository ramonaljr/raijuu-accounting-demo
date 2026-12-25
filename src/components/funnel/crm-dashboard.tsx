"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { attributionValues } from "@/components/crm/funnel";
import { day, stageKind } from "@/components/crm/store";
import {
  formatMoney,
  type CrmConfig,
  type CrmProps,
  type CrmState,
  type StageKind,
} from "@/components/crm/types";
import {
  hydrateSeedLead,
  type CrmWorkspaceLead,
} from "@/components/funnel/workspace-lead";
import { CRM_SIMULATED_LEADS, CRM_STAGES } from "@/lib/aldergate-data";

const STAGE_META: Record<string, { odds: number; kind?: StageKind }> = {
  "new-inquiry": { odds: 0.1, kind: "open" },
  "audit-scored": { odds: 0.35, kind: "open" },
  "discovery-booked": { odds: 0.65, kind: "open" },
  "retainer-sent": { odds: 0.85, kind: "open" },
  "active-retainer": { odds: 1, kind: "won" },
  lost: { odds: 0, kind: "lost" },
};

const PARTNERS = ["Elena Marsh, CPA", "Mark Ellison, CPA"];

const ENTITIES = ["LLC", "S-Corp", "C-Corp", "Multi-Entity"];

const CURRENT_MONTH_PERIOD = new Date().toLocaleDateString("en-US", {
  month: "long",
  year: "numeric",
});

/** The form sends "S-CORP"; match it to the choice so filters and rules find it */
function entityChoice(value: string) {
  return ENTITIES.find((e) => e.toLowerCase() === value.toLowerCase()) ?? value;
}

function retainerMrr(state: CrmState): { total: number; count: number } {
  const closes = state.records.filter((r) => r.object === "closes");
  const activeCloses = closes.filter(
    (r) => String(r.values.status ?? "") !== "Closed",
  );
  const closeDealIds = new Set(
    closes.map((r) => r.dealId).filter((id): id is string => Boolean(id)),
  );
  const closeSum = activeCloses.reduce(
    (sum, r) => sum + (Number(r.values.fee) || 0),
    0,
  );
  const wonIds = new Set(
    state.stages.filter((s) => stageKind(s) === "won").map((s) => s.id),
  );
  const unclosedWon = state.deals.filter(
    (d) => wonIds.has(d.stage) && !closeDealIds.has(d.id),
  );
  const wonSum = unclosedWon.reduce(
    (sum, d) => sum + Math.round((Number(d.value) || 0) / 12),
    0,
  );
  return {
    total: closeSum + wonSum,
    count: activeCloses.length + unclosedWon.length,
  };
}

function pendingDocsCount(state: CrmState): { total: number; overdue: number } {
  const today = day(0);
  const pending = state.records.filter(
    (r) =>
      r.object === "documents" &&
      String(r.values.status ?? "") === "Requested",
  );
  const overdue = pending.filter((r) => {
    const due = String(r.values.due ?? "");
    return due && due < today;
  }).length;
  return { total: pending.length, overdue };
}

const CONFIG: CrmConfig<CrmWorkspaceLead> = {
  brand: "Aldergate",
  basePath: "/accounting-demo",
  greetingName: "Elena",
  person: "client",
  people: "clients",
  valueLabel: "Yearly fee",
  monthly: [
    62000, 71000, 96000, 128000, 84000, 66000, 72000, 79000, 91000, 103000,
    88000, 54000,
  ],
  monthlyTarget: 80000,
  stages: CRM_STAGES.map((s) => ({
    id: s.id,
    label: s.label,
    odds: STAGE_META[s.id]?.odds ?? 0.5,
    kind: STAGE_META[s.id]?.kind ?? "open",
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
  calendarResource: {
    label: "Partner",
    field: "owner",
    options: PARTNERS,
  },
  overviewExtras: [
    {
      id: "retainer-mrr",
      label: "Retainer MRR",
      tone: "accent",
      value: (state) =>
        formatMoney(retainerMrr(state).total, state.settings?.currency ?? "USD"),
      detail: (state) => {
        const { count } = retainerMrr(state);
        return `${count} active ${count === 1 ? "close / retainer" : "closes & retainers"}`;
      },
    },
    {
      id: "pending-docs",
      label: "Pending Client Docs",
      tone: "warning",
      value: (state) => String(pendingDocsCount(state).total),
      detail: (state) => {
        const { overdue } = pendingDocsCount(state);
        return overdue > 0
          ? `${overdue} overdue · follow up`
          : "All requested items on track";
      },
    },
  ],
  templates: [
    {
      name: "Discovery Prep Checklist",
      channel: "email",
      body: "Hi {name},\n\nLooking forward to our partner discovery call ({slot}). To make the most of our 20 minutes together, please have handy:\n- Your last two filed business tax returns\n- A year-to-date profit & loss statement and balance sheet\n- Any open IRS or state notices\n\nSpeak soon,\n{owner}",
    },
    {
      name: "Document Chase Reminder",
      channel: "email",
      body: "Hi {name},\n\nJust checking in on the outstanding requested items in your Aldergate document checklist. Once uploaded, we can keep your filing and monthly close right on schedule.\n\nReply here if you have any trouble pulling the export.\n\nBest,\n{owner}",
    },
    {
      name: "Filing Ready for Signature",
      channel: "email",
      body: "Hi {name},\n\nGood news — your return is reviewed and ready for partner sign-off and e-file authorization. Please review the summary and reply to confirm so we can submit ahead of the deadline.\n\nBest,\n{owner}",
    },
    {
      name: "Monthly Close Summary",
      channel: "email",
      body: "Hi {name},\n\nYour monthly books for {company} are reconciled and ready for review. Highlights, variance notes, and updated quarterly tax projections are enclosed in your reporting package.\n\nLet us know if you would like a quick 15-minute walkthrough.\n\nBest,\n{owner}",
    },
  ],
  savedViews: [
    {
      scope: "deals",
      name: "S-Corp & C-Corp",
      mode: "table",
      filterLogic: "or",
      filters: [
        { field: "entity", op: "is", value: "S-Corp" },
        { field: "entity", op: "is", value: "C-Corp" },
      ],
      sort: { field: "value", desc: true },
      hidden: [],
    },
    {
      scope: "documents",
      name: "Waiting on Docs",
      mode: "table",
      filters: [{ field: "status", op: "is", value: "Requested" }],
      sort: { field: "due", desc: false },
      hidden: [],
    },
    {
      scope: "filings",
      name: "Extension Filed",
      mode: "table",
      filters: [{ field: "extension", op: "is", value: "true" }],
      sort: { field: "due", desc: false },
      hidden: [],
    },
  ],
  events: [
    {
      title: "Engagement Review: Northbrook Precision Mfg. (David Chen)",
      start: `${day(1)}T11:00`,
      end: `${day(1)}T11:30`,
      dealId: "lead-alder-01",
      resource: "Mark Ellison, CPA",
      status: "confirmed",
      notes: "Walk through multi-state PTET letter and onboarding timeline.",
    },
    {
      title: "Partner Discovery: Kestrel Data Systems (Claire Morales)",
      start: `${day(2)}T10:30`,
      end: `${day(2)}T11:00`,
      dealId: "lead-alder-02",
      resource: "Elena Marsh, CPA",
      status: "confirmed",
      notes: "Series A ASC 606 diligence scope and Day-5 close rhythm.",
    },
    {
      title: "Partner Discovery: Mercer Ridge Holdings (Jonathan Mercer)",
      start: `${day(3)}T14:00`,
      end: `${day(3)}T14:45`,
      dealId: "lead-alder-03",
      resource: "Mark Ellison, CPA",
      status: "confirmed",
      notes: "11-SPV K-1 consolidation and cost segregation review.",
    },
    {
      title: "S-Corp Roadmap Call: Redwood Dental Collective (Dr. Priya Nair)",
      start: `${day(4)}T15:00`,
      end: `${day(4)}T15:30`,
      dealId: "lead-alder-04",
      resource: "Mark Ellison, CPA",
      status: "tentative",
      notes: "Review Cash Balance Plan contribution capacity.",
    },
  ],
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
    {
      id: "closes",
      label: "Monthly Close",
      single: "Close",
      fields: [
        { id: "name", label: "Period", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: [
            "Waiting on bank feed",
            "Reconciling",
            "Partner review",
            "Closed",
          ],
        },
        { id: "fee", label: "Monthly fee", type: "money" },
        { id: "due", label: "Due", type: "date" },
        { id: "reconciled", label: "Reconciled", type: "yesno" },
        { id: "client", label: "Client", type: "relation", targetObject: "deals" },
        {
          id: "company",
          label: "Company",
          type: "relation",
          targetObject: "companies",
        },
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
    {
      object: "closes",
      person: "David Chen",
      values: {
        name: `${CURRENT_MONTH_PERIOD} — Northbrook`,
        status: "Reconciling",
        fee: 3000,
        due: day(5),
        reconciled: false,
        client: "lead-alder-01",
        company: "co-0",
      },
    },
    {
      object: "closes",
      person: "Claire Morales",
      values: {
        name: `${CURRENT_MONTH_PERIOD} — Kestrel`,
        status: "Partner review",
        fee: 3500,
        due: day(4),
        reconciled: true,
        client: "lead-alder-02",
        company: "co-1",
      },
    },
    {
      object: "closes",
      person: "Jonathan Mercer",
      values: {
        name: `${CURRENT_MONTH_PERIOD} — Mercer Ridge`,
        status: "Waiting on bank feed",
        fee: 4500,
        due: day(7),
        reconciled: false,
        client: "lead-alder-03",
        company: "co-2",
      },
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
    {
      when: { type: "stage", stage: "active-retainer" },
      steps: [
        {
          type: "createRecord",
          object: "closes",
          values: {
            name: `${CURRENT_MONTH_PERIOD} — {company}`,
            status: "Waiting on bank feed",
            due: day(5),
            reconciled: false,
          },
        },
        {
          type: "task",
          title: "Kick off monthly close onboarding for {name}",
          days: 1,
        },
      ],
    },
    {
      when: {
        type: "dateDue",
        scope: "documents",
        dateField: "due",
        offsetDays: 0,
      },
      steps: [
        {
          type: "task",
          title: "Follow up on overdue document for {name}",
          days: 0,
        },
        {
          type: "message",
          channel: "email",
          text: "Hi {name}, friendly reminder that a requested document is now due so we can keep your filing on schedule.",
        },
      ],
    },
  ],
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.contactName,
    company: lead.company,
    // Link Jonathan Mercer to both Mercer Ridge Holdings (co-2) and Northbrook Precision Mfg. (co-0)
    // so multi-entity linking pills render immediately out of the box.
    ...(lead.id === "lead-alder-03" ? { companyIds: ["co-2", "co-0"] } : {}),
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
    ...((lead as { tags?: string[] }).tags?.length
      ? { tags: (lead as { tags?: string[] }).tags }
      : {}),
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
  onFunnelLead: (lead, deal) => {
    const values: Record<string, string | number | boolean | null> = {
      entity: entityChoice(lead.entity),
      revenue: lead.revenueBand.replace(" – ", " to "),
      savings: lead.estimatedTaxSavingsUsd,
      ...attributionValues(lead.utm),
    };

    const records = [
      {
        id: `rec-funnel-documents-${deal.id}`,
        object: "documents",
        values: {
          name: "Last two business tax returns & YTD P&L",
          status: "Requested",
          due: day(3),
          notes: `Discovery prep checklist for ${deal.company ?? deal.name}.`,
        },
      },
    ];

    if (!lead.bookedSlot) {
      return { values, records };
    }

    const start = lead.bookedSlotStart || `${day(1)}T10:00`;
    const end = lead.bookedSlotEnd || `${day(1)}T10:30`;
    const resource = lead.bookedResource || lead.assignedPartner || PARTNERS[0];

    return {
      values,
      event: {
        id: `evt-funnel-${deal.id}`,
        title: `Partner Discovery: ${deal.company ?? deal.name} (${deal.name})`,
        start,
        end,
        dealId: deal.id,
        resource,
        status: "confirmed",
        notes: lead.bookedSlot,
      },
      records,
    };
  },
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
export const CRM_LOOK = {
  steps: CONFIG.steps,
  theme: CONFIG.theme,
  storageKey: "crm:Aldergate",
  basePath: CONFIG.basePath,
};
