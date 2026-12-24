import {
  buildSmsPreview,
  buildWebhookPayload,
  type AccountingLeadInput,
  type AccountingLeadScoreResult,
  type CrmLead,
  type FunnelEntityValue,
  type FunnelRevenueValue,
} from "@/lib/aldergate-data";

export type AccountingWebhookPayload = ReturnType<typeof buildWebhookPayload>;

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
  bookedSlotStart?: string;
  bookedSlotEnd?: string;
  bookedResource?: string;
  utm?: Record<string, string | undefined>;
  isUserSubmitted?: boolean;
}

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

export function hydrateSeedLead(
  seed: CrmLead,
  index: number,
): CrmWorkspaceLead {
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
        ? "Multi-state"
        : seed.retainerArrUsd >= 28000
          ? "Company"
          : "Solo",
    assignedPartner: seed.assignedPartner,
    responseSla:
      seed.tier === "Hot" ? "< 15 min partner SMS" : "Same business day",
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
        author: "CRM",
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
