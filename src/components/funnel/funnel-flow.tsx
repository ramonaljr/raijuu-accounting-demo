"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  RotateCcw,
  ShieldCheck,
  TrendingDown,
} from "lucide-react";
import type { AccountingWebhookPayload } from "@/components/funnel/workspace-lead";
import {
  StepHeading,
  StepPrompt,
  focusFirstInvalid,
  useStepGuide,
} from "@/components/funnel/step-guide";
import { NextSteps } from "@/components/crm/next-steps";
import {
  HoneypotField,
  clearFunnelDraft,
  fetchLiveBusyEvents,
  generateUpcomingSlots,
  isHoneypotTripped,
  loadFunnelDraft,
  readBusyEvents,
  saveFunnelDraft,
  useFunnelCurrency,
  type SlotDayGroup,
  type SlotOption,
} from "@/components/crm/funnel";
import { CRM_LOOK } from "@/components/funnel/crm-dashboard";
import type { BookedSlotPayload } from "@/components/funnel/funnel-workspace";
import { useHostBrand } from "@/lib/use-host-brand";
import {
  FUNNEL_ENTITY_OPTIONS,
  FUNNEL_GOAL_OPTIONS,
  FUNNEL_REVENUE_OPTIONS,
  FUNNEL_TIMELINE_OPTIONS,
  TAX_CALCULATOR_CONFIG,
  buildSmsPreview,
  buildWebhookPayload,
  estimateBusinessTaxSavings,
  scoreAccountingLead,
  type AccountingLeadInput,
  type AccountingLeadScoreResult,
  type EntityType,
  type FunnelEntityValue,
  type FunnelGoalValue,
  type FunnelRevenueValue,
  type FunnelTimelineValue,
  type TaxSavingsResult,
} from "@/lib/aldergate-data";

const REVENUE_MIDPOINT_PROFIT: Record<FunnelRevenueValue, number> = {
  "under-500k": 180000,
  "500k-2m": 380000,
  "2m-10m": 820000,
  "10m-plus": 1850000,
};

function profitToRevenueBand(profitUsd: number): FunnelRevenueValue {
  if (profitUsd < 240000) return "under-500k";
  if (profitUsd < 560000) return "500k-2m";
  if (profitUsd < 1300000) return "2m-10m";
  return "10m-plus";
}

function mapFunnelEntityToCalcEntity(entity: FunnelEntityValue): EntityType {
  if (entity === "multi-entity") return "partnership";
  return entity;
}

function mapQueryEntity(raw: string): FunnelEntityValue | null {
  const norm = raw.trim().toLowerCase();
  if (norm === "llc") return "llc";
  if (norm === "s-corp" || norm === "scorp") return "s-corp";
  if (norm === "c-corp" || norm === "ccorp") return "c-corp";
  if (norm === "multi-entity" || norm === "partnership" || norm === "holding") {
    return "multi-entity";
  }
  return null;
}

function formatUsd(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

function formatCompactUsd(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(2).replace(/\.00$/, "")}M`;
  }
  if (amount >= 1000) {
    return `$${Math.round(amount / 1000)}k`;
  }
  return formatUsd(amount);
}

interface SlotDay {
  id: string;
  weekday: string;
  dateLabel: string;
  times: string[];
}

function buildUpcomingSlotDays(): SlotDay[] {
  const days: SlotDay[] = [];
  const cursor = new Date();
  let added = 0;

  while (added < 3) {
    cursor.setDate(cursor.getDate() + 1);
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    const weekday = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
    }).format(cursor);
    const dateLabel = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(cursor);

    days.push({
      id: `day-${added}`,
      weekday,
      dateLabel,
      times:
        added === 0
          ? ["9:30 AM", "11:00 AM", "2:30 PM"]
          : added === 1
            ? ["10:00 AM", "1:00 PM", "3:30 PM", "4:45 PM"]
            : ["9:00 AM", "11:30 AM", "2:00 PM"],
    });
    added += 1;
  }

  return days;
}

const DRAFT_KEY = `${CRM_LOOK.storageKey}:funnel-draft`;

interface AccountingDraft {
  step: number;
  entity: FunnelEntityValue;
  revenue: FunnelRevenueValue;
  annualProfitUsd: number;
  goal: FunnelGoalValue;
  timeline: FunnelTimelineValue;
  fullName: string;
  company: string;
  email: string;
  phone: string;
}

const DIAGNOSTIC_TIMES = ["9:30 AM", "11:00 AM", "1:30 PM", "3:30 PM"] as const;

const STEP_LABELS = [
  "Entity",
  "Profit & Revenue",
  "Tax Goal",
  "Contact",
] as const;

/** What each step needs before the visitor can move on */
const STEP_QUESTIONS: Record<string, string>[] = [
  { entity: "a business structure" },
  { revenue: "your revenue range" },
  { goal: "a goal", timeline: "a timeline" },
];

export interface AccountingSubmissionSnapshot {
  input: AccountingLeadInput;
  scoring: AccountingLeadScoreResult;
  taxModel: TaxSavingsResult;
  payload: AccountingWebhookPayload;
  smsBody: string;
}

interface FunnelFlowProps {
  onLeadSubmitted?: (snapshot: AccountingSubmissionSnapshot) => void;
  onSlotBooked?: (slot: BookedSlotPayload) => void;
  onOpenCrm?: () => void;
}

export function FunnelFlow({
  onLeadSubmitted,
  onSlotBooked,
  onOpenCrm,
}: FunnelFlowProps = {}) {
  const { formatMoney, formatCompact } = useFunnelCurrency(CRM_LOOK.storageKey);
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = mounted && rawReducedMotion;
  const hostBrand = useHostBrand();

  useEffect(() => {
    setMounted(true);
  }, []);

  const guide = useStepGuide();
  const { pick } = guide;
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const [entity, setEntity] = useState<FunnelEntityValue>("s-corp");
  const [revenue, setRevenue] = useState<FunnelRevenueValue>("2m-10m");
  const [annualProfitUsd, setAnnualProfitUsd] = useState<number>(
    TAX_CALCULATOR_CONFIG.defaultProfitUsd,
  );
  const [goal, setGoal] = useState<FunnelGoalValue>("tax-reduction");
  const [timeline, setTimeline] = useState<FunnelTimelineValue>("this-quarter");
  const [preseededNote, setPreseededNote] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [draftRestored, setDraftRestored] = useState(false);
  const [draftChecked, setDraftChecked] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [submission, setSubmission] =
    useState<AccountingSubmissionSnapshot | null>(null);

  // Booking picker slots generated client-side to prevent hydration mismatch
  const [slotDays, setSlotDays] = useState<SlotDayGroup[]>([]);
  const [selectedDayId, setSelectedDayId] = useState<string>("day-0");
  const [selectedSlotId, setSelectedSlotId] = useState<string>("");
  const [bookedSlotLabel, setBookedSlotLabel] = useState<string | null>(null);
  const [bookedSlot, setBookedSlot] = useState<SlotOption | null>(null);

  useEffect(() => {
    const localBusy = readBusyEvents(CRM_LOOK.storageKey);
    const build = (busy: typeof localBusy) =>
      setSlotDays(
        generateUpcomingSlots({
          days: 3,
          includeWeekends: false,
          times: DIAGNOSTIC_TIMES,
          durationMinutes: 30,
          tzLabel: "ET",
          busyEvents: busy,
        }),
      );
    build(localBusy);
    let active = true;
    void fetchLiveBusyEvents(CRM_LOOK.basePath).then((liveBusy) => {
      if (!active || liveBusy.length === 0) return;
      build([...localBusy, ...liveBusy]);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const saved = loadFunnelDraft<AccountingDraft>(DRAFT_KEY);
    if (saved && typeof saved.step === "number") {
      setStep(Math.max(0, Math.min(3, saved.step)));
      if (saved.entity) setEntity(saved.entity);
      if (saved.revenue) setRevenue(saved.revenue);
      if (typeof saved.annualProfitUsd === "number") {
        setAnnualProfitUsd(saved.annualProfitUsd);
      }
      if (saved.goal) setGoal(saved.goal);
      if (saved.timeline) setTimeline(saved.timeline);
      setFullName(saved.fullName ?? "");
      setCompany(saved.company ?? "");
      setEmail(saved.email ?? "");
      setPhone(saved.phone ?? "");
      pick("entity", "revenue", "goal", "timeline");
      setDraftRestored(true);
    }
    setDraftChecked(true);
  }, [pick]);

  useEffect(() => {
    if (!draftChecked || submission) return;
    if (step === 0 && !fullName && !company && !email && !phone) return;
    saveFunnelDraft<AccountingDraft>(DRAFT_KEY, {
      step,
      entity,
      revenue,
      annualProfitUsd,
      goal,
      timeline,
      fullName,
      company,
      email,
      phone,
    });
  }, [
    draftChecked,
    submission,
    step,
    entity,
    revenue,
    annualProfitUsd,
    goal,
    timeline,
    fullName,
    company,
    email,
    phone,
  ]);

  // Pre-seed from ?profit=...&entity=...
  useEffect(() => {
    const rawProfit = searchParams.get("profit");
    const rawEntity = searchParams.get("entity");
    const seededParts: string[] = [];

    if (rawEntity) {
      const mapped = mapQueryEntity(rawEntity);
      if (mapped) {
        setEntity(mapped);
        pick("entity");
        const label =
          FUNNEL_ENTITY_OPTIONS.find((o) => o.value === mapped)?.label ??
          mapped;
        seededParts.push(label);
      }
    }

    if (rawProfit) {
      const parsed = Number(rawProfit);
      if (Number.isFinite(parsed) && parsed >= 50000 && parsed <= 10000000) {
        const clamped =
          Math.round(
            Math.min(
              TAX_CALCULATOR_CONFIG.maxProfitUsd,
              Math.max(TAX_CALCULATOR_CONFIG.minProfitUsd, parsed),
            ) / 20000,
          ) * 20000;
        setAnnualProfitUsd(clamped);
        pick("revenue");
        setRevenue(profitToRevenueBand(clamped));
        seededParts.push(`${formatCompactUsd(clamped)} net profit`);
      }
    }

    if (seededParts.length > 0) {
      setPreseededNote(
        `Pre-filled from Tax Savings Model: ${seededParts.join(" · ")}`,
      );
    }
  }, [searchParams, pick]);

  const liveTaxModel = useMemo(
    () =>
      estimateBusinessTaxSavings({
        annualProfitUsd,
        currentEntity: mapFunnelEntityToCalcEntity(entity),
        optimizeScorp: true,
        includeRetirement: true,
        includeCredits: goal === "fundraise-diligence" || entity === "c-corp",
      }),
    [annualProfitUsd, entity, goal],
  );

  function goToStep(nextStep: number) {
    setDirection(nextStep >= step ? 1 : -1);
    setStep(Math.max(0, Math.min(3, nextStep)));
  }

  function handleSelectRevenue(next: FunnelRevenueValue) {
    setRevenue(next);
    guide.pick("revenue");
    setAnnualProfitUsd(REVENUE_MIDPOINT_PROFIT[next]);
  }

  function handleProfitSlider(val: number) {
    setAnnualProfitUsd(val);
    guide.pick("revenue");
    setRevenue(profitToRevenueBand(val));
  }

  function handlePrefillSample() {
    setFullName("Morgan Halstead");
    setCompany("Halstead Architectural Studio");
    setEmail("morgan@halstead-demo.example");
    setPhone("(212) 555-0149");
    setFormErrors({});
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your name.";
    }
    if (company.trim().length < 2) {
      errors.company = "Please enter your company or entity name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid work email address.";
    }
    if (phone.replace(/\D/g, "").length < 7) {
      errors.phone = "Please enter a valid phone number.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      focusFirstInvalid(event.currentTarget);
      return;
    }

    setFormErrors({});

    const input: AccountingLeadInput = {
      entity,
      revenue,
      goal,
      timeline,
      name: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
    };

    const rawScoring = scoreAccountingLead(input);
    const taxModel = estimateBusinessTaxSavings({
      annualProfitUsd,
      currentEntity: mapFunnelEntityToCalcEntity(entity),
      optimizeScorp: true,
      includeRetirement: true,
      includeCredits: goal === "fundraise-diligence" || entity === "c-corp",
    });

    const scoring: AccountingLeadScoreResult = {
      ...rawScoring,
      estimatedTaxSavingsUsd: Math.max(
        rawScoring.estimatedTaxSavingsUsd,
        taxModel.estimatedAnnualSavingsUsd,
      ),
    };

    const payload = buildWebhookPayload(input, scoring);
    const smsBody = buildSmsPreview(input, scoring);

    const snapshot: AccountingSubmissionSnapshot = {
      input,
      scoring,
      taxModel,
      payload,
      smsBody,
    };

    setBookedSlotLabel(null);
    setBookedSlot(null);
    setSelectedSlotId("");
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setSubmission(snapshot);
    if (isHoneypotTripped(honeypot)) return;
    onLeadSubmitted?.(snapshot);
  }

  function handleReset() {
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setHoneypot("");
    setSubmission(null);
    setBookedSlotLabel(null);
    setBookedSlot(null);
    setSelectedSlotId("");
    setDirection(-1);
    setStep(0);
    setPreseededNote(null);
    guide.reset();
  }

  const activeDay = slotDays.find((d) => d.id === selectedDayId) ?? slotDays[0];
  const activeSlot = activeDay?.slots.find((s) => s.id === selectedSlotId) ?? null;

  function handleConfirmBooking() {
    if (!activeSlot) return;
    setBookedSlotLabel(activeSlot.label);
    setBookedSlot(activeSlot);
    onSlotBooked?.({
      label: activeSlot.label,
      start: activeSlot.start,
      end: activeSlot.end,
      resource: submission?.scoring.assignedPartner,
    });
  }

  const slideVariants = prefersReducedMotion
    ? {
        enter: { opacity: 1, x: 0 },
        center: { opacity: 1, x: 0 },
        exit: { opacity: 1, x: 0 },
      }
    : {
        enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
        center: { opacity: 1, x: 0 },
        exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -28 : 28 }),
      };

  if (submission) {
    const firstName = submission.input.name?.trim().split(/\s+/)[0] || "there";
    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        {/* Instant Tax Blueprint & AI Readiness Score */}
        <section className="overflow-hidden rounded-xl border border-emerald-lens bg-pure p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-line bg-canvas px-3 py-1 text-[12px] text-muted-ink">
                  Your estimate
                </span>
              </div>

              <StepHeading ready={guide.ready} className="mt-4 font-ledger text-3xl font-medium leading-tight tracking-[-0.02em] text-obsidian sm:text-4xl">
                {firstName}, the{" "}
                <span className="text-emerald-lens">
                  {submission.scoring.recommendedPackage} plan
                </span>{" "}
                fits {submission.input.company}.
              </StepHeading>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">
                This is based on{" "}
                <span className="tabular-nums text-obsidian">
                  {formatMoney(submission.taxModel.annualProfitUsd)}
                </span>{" "}
                profit a year.{" "}
                <span className="font-medium text-emerald-lens">
                  {submission.scoring.assignedPartner}
                </span>{" "}
                will take your call.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:self-center">
              {onOpenCrm && (
                <button
                  type="button"
                  onClick={onOpenCrm}
                  className="inline-flex items-center gap-2 rounded-sm bg-sage px-4 py-2.5 text-xs font-semibold text-obsidian transition-colors hover:bg-sage-hover"
                >
                  <span>See it in the CRM</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-line bg-canvas px-4 py-2.5 text-xs font-medium text-obsidian transition-colors hover:border-emerald-lens hover:text-emerald-lens"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Start again
              </button>
            </div>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-line pt-6 lg:grid-cols-4">
            <div className="rounded-lg border border-emerald-lens bg-[#eef0dc] p-4">
              <dt className="text-[12px] text-muted-ink">
                Est. Tax Saved a Year
              </dt>
              <dd className="mt-1 text-2xl font-medium tabular-nums text-emerald-lens">
                {formatMoney(submission.scoring.estimatedTaxSavingsUsd)}
              </dd>
            </div>
            <div className="rounded-lg border border-line bg-canvas p-4">
              <dt className="text-[12px] text-muted-ink">
                Tax Rate
              </dt>
              <dd className="mt-1 text-2xl font-medium tabular-nums text-obsidian">
                {submission.taxModel.currentEffectiveRatePct}% →{" "}
                {submission.taxModel.optimizedEffectiveRatePct}%
              </dd>
            </div>
            <div className="rounded-lg border border-line bg-canvas p-4">
              <dt className="text-[12px] text-muted-ink">
                Saved Over 5 Years
              </dt>
              <dd className="mt-1 text-2xl font-medium tabular-nums text-obsidian">
                {formatCompact(
                  submission.taxModel.fiveYearCompoundedImpactUsd,
                )}
              </dd>
            </div>
            <div className="rounded-lg border border-line bg-canvas p-4">
              <dt className="text-[12px] text-muted-ink">
                Your Contact
              </dt>
              <dd className="mt-1 text-2xl font-medium tabular-nums text-obsidian">
                {submission.scoring.assignedPartner.split(",")[0]}
              </dd>
            </div>
          </dl>

        </section>

        {/* Slot Picker + Live Automation Trace */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="flex flex-col rounded-xl border border-line bg-pure p-6 lg:col-span-5 sm:p-7">
            <div className="inline-flex items-center gap-2 text-[12px] text-emerald-lens">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Step 2 · Book a first call
            </div>
            <h3 className="mt-1.5 font-ledger text-2xl font-medium tracking-[-0.015em] text-obsidian">
              Book a 15-minute diagnostic
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-ink">
              Choose a day and time for your first call. This is a demo, so
              nothing is really booked.
            </p>

            {bookedSlotLabel ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex flex-1 flex-col justify-between rounded-lg border border-emerald-lens bg-[#eef0dc] p-5"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage/20 text-emerald-lens">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[12px] text-emerald-lens">
                    Partner Slot Reserved (Simulated)
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-obsidian">
                    {bookedSlotLabel}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-ink">
                    In production, calendar invites, SMS reminders, and a
                    prior-year checklist would go to{" "}
                    <span className="text-obsidian">
                      {submission.input.email}
                    </span>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setBookedSlotLabel(null)}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm border border-line bg-canvas px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:border-emerald-lens hover:text-emerald-lens"
                >
                  Choose another time
                </button>
              </div>
            ) : (
              <div className="mt-6 flex flex-1 flex-col">
                <p className="text-[12px] text-muted-ink">Select day</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {slotDays.map((day) => {
                    const isActive = day.id === (activeDay?.id ?? "day-0");
                    return (
                      <button
                        key={day.id}
                        type="button" aria-pressed={isActive}
                        onClick={() => {
                          setSelectedDayId(day.id);
                          setSelectedSlotId("");
                        }}
                        className={`rounded-md border px-3 py-2.5 text-center transition-colors ${
                          isActive
                            ? "border-emerald-lens bg-[#eef0dc] text-obsidian"
                            : "border-line bg-canvas text-muted-ink hover:border-line hover:text-obsidian"
                        }`}
                      >
                        <span className="block text-[12px] ">
                          {day.weekday}
                        </span>
                        <span className="mt-0.5 block text-sm font-semibold tabular-nums">
                          {day.dateLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-5 text-[12px] text-muted-ink">
                  Available slots (ET)
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(activeDay?.slots ?? []).map((slot) => {
                    const isSelected = selectedSlotId === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={slot.busy}
                        aria-pressed={isSelected}
                        title={slot.busy ? slot.busyReason || "Already booked" : undefined}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-2.5 text-xs tabular-nums transition-colors ${
                          slot.busy
                            ? "cursor-not-allowed border-line bg-surface/60 text-muted-ink line-through"
                            : isSelected
                              ? "border-emerald-lens bg-sage font-semibold text-obsidian"
                              : "border-line bg-canvas text-obsidian hover:border-emerald-lens"
                        }`}
                      >
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {slot.timeLabel}
                        {slot.busy && <span className="no-underline text-[11px]">(Booked)</span>}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    disabled={!activeSlot}
                    onClick={handleConfirmBooking}
                    className={`flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold transition-colors ${
                      activeSlot
                        ? "bg-sage text-obsidian hover:bg-sage-hover"
                        : "cursor-not-allowed border border-line bg-canvas text-muted-ink"
                    }`}
                  >
                    {activeSlot
                      ? `Confirm ${activeDay?.weekday} · ${activeSlot.timeLabel}`
                      : "Select a slot to reserve"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted-ink">
              <span>Want this intake system for your firm?</span>
              <a
                href={hostBrand.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-lens transition-colors hover:text-obsidian"
              >
                Book build →
              </a>
            </div>
          </section>

          <div className="lg:col-span-7">
            <NextSteps
              {...CRM_LOOK}
              name={firstName}
              message={submission.smsBody}
              recipientEmail={submission.input.email}
              recipientPhone={submission.input.phone}
              calendarInvite={
                bookedSlot
                  ? {
                      title: `Partner Discovery: ${submission.input.company}`,
                      start: bookedSlot.start,
                      end: bookedSlot.end,
                      description: `15-min tax diagnostic with ${submission.scoring.assignedPartner}. Estimated savings: ${formatMoney(submission.scoring.estimatedTaxSavingsUsd)}/yr.`,
                      location: "Video call (link sent by partner)",
                      organizerName: submission.scoring.assignedPartner,
                      attendeeName: submission.input.name,
                      attendeeEmail: submission.input.email,
                    }
                  : null
              }
              receipt={{
                title: "Tax advisory estimate summary",
                summaryLines: [
                  { label: "Company", value: submission.input.company || "—" },
                  { label: "Recommended plan", value: submission.scoring.recommendedPackage },
                  {
                    label: "Est. tax savings",
                    value: `${formatMoney(submission.scoring.estimatedTaxSavingsUsd)}/yr`,
                  },
                  { label: "Assigned partner", value: submission.scoring.assignedPartner },
                  ...(bookedSlotLabel ? [{ label: "Discovery call", value: bookedSlotLabel }] : []),
                ],
                footer: `Aldergate Advisory · Response SLA: ${submission.scoring.responseSla}`,
              }}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  const progressPct = ((step + 1) / 4) * 100;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-pure">
      {/* Progress Header */}
      <div className="border-b border-line bg-canvas px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="text-[12px] font-medium text-emerald-lens">
              Step {step + 1} of 4
            </span>
            <span className="text-muted-ink">·</span>
            <span className="text-xs font-medium text-obsidian">
              {STEP_LABELS[step]}
            </span>
          </div>

          <span className={guide.picked("revenue") ? "hidden items-center gap-1.5 text-[12px] tabular-nums text-muted-ink sm:inline-flex" : "hidden"}>
            <TrendingDown
              className="h-3.5 w-3.5 text-emerald-lens"
              aria-hidden="true"
            />
            Est. {formatMoney(liveTaxModel.estimatedAnnualSavingsUsd)}/yr tax
            upside
          </span>
        </div>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-surface">
          <motion.div
            className="h-full rounded-full bg-sage"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{
              type: prefersReducedMotion ? "tween" : "spring",
              duration: prefersReducedMotion ? 0 : undefined,
              stiffness: 260,
              damping: 30,
            }}
          />
        </div>

        {preseededNote && (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-lens bg-[#eef0dc] px-3 py-1 text-[12px] text-emerald-lens">
            <Check className="h-3 w-3" aria-hidden="true" />
            {preseededNote}
          </p>
        )}

        {draftRestored && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-pure px-3.5 py-2 text-xs text-muted-ink">
            <span>Draft restored from your last visit</span>
            <button
              type="button"
              onClick={handleReset}
              className="font-semibold text-emerald-lens hover:text-obsidian"
            >
              Start over
            </button>
          </div>
        )}
      </div>

      {/* Sliding Step Content */}
      <div className="p-5 sm:p-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {step === 0 && (
              <div>
                <StepHeading ready={guide.ready} className="font-ledger text-3xl font-medium tracking-[-0.02em] text-obsidian sm:text-4xl">
                  How is your business set up?
                </StepHeading>
                <p className="mt-2 text-sm text-muted-ink">
                  This decides which taxes apply and who should call you.
                </p>

                <div role="group" aria-label="Entity" className="mt-6 grid gap-3 sm:grid-cols-2">
                  {FUNNEL_ENTITY_OPTIONS.map((option) => {
                    const selected = guide.picked("entity") && entity === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button" aria-pressed={selected}
                        onClick={() => { setEntity(option.value); guide.pick("entity"); }}
                        className={`flex flex-col rounded-lg border p-4 text-left transition-colors ${
                          selected
                            ? "border-emerald-lens bg-[#eef0dc]"
                            : "border-line bg-canvas hover:border-line"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              selected
                                ? "border-emerald-lens bg-sage text-obsidian"
                                : "border-line"
                            }`}
                          >
                            {selected && (
                              <Check className="h-3 w-3" aria-hidden="true" />
                            )}
                          </span>
                          {option.badge && (
                            <span className="rounded-sm border border-emerald-lens bg-sage/10 px-2 py-0.5 text-[12px] text-emerald-lens">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-3.5 text-sm font-semibold text-obsidian">
                          {option.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-ink">
                          {option.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <StepHeading ready={guide.ready} className="font-ledger text-3xl font-medium tracking-[-0.02em] text-obsidian sm:text-4xl">
                  How much does the business make?
                </StepHeading>
                <p className="mt-2 text-sm text-muted-ink">
                  Choose your yearly revenue. You can also set your profit for a
                  closer estimate.
                </p>

                <div role="group" aria-label="Annual revenue" className="mt-6 grid gap-3 sm:grid-cols-2">
                  {FUNNEL_REVENUE_OPTIONS.map((option) => {
                    const selected = guide.picked("revenue") && revenue === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button" aria-pressed={selected}
                        onClick={() => handleSelectRevenue(option.value)}
                        className={`flex flex-col rounded-lg border p-4 text-left transition-colors ${
                          selected
                            ? "border-emerald-lens bg-[#eef0dc]"
                            : "border-line bg-canvas hover:border-line"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-medium tabular-nums text-obsidian">
                            {option.label}
                          </span>
                          {option.badge && (
                            <span className="rounded-sm border border-emerald-lens bg-sage/10 px-2 py-0.5 text-[12px] text-emerald-lens">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                          {option.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Fine-tuner Net Profit Slider */}
                <div className="mt-6 rounded-lg border border-line bg-canvas p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="funnel-profit-slider"
                      className="text-xs font-medium text-obsidian"
                    >
                      Estimated annual net profit
                    </label>
                    <span className="text-xl font-medium tabular-nums text-emerald-lens">
                      {guide.picked("revenue") ? formatMoney(annualProfitUsd) : "Not set"}
                    </span>
                  </div>
                  <input
                    id="funnel-profit-slider"
                    type="range"
                    min={TAX_CALCULATOR_CONFIG.minProfitUsd}
                    max={TAX_CALCULATOR_CONFIG.maxProfitUsd}
                    step={TAX_CALCULATOR_CONFIG.stepProfitUsd}
                    value={annualProfitUsd}
                    onChange={(e) => handleProfitSlider(Number(e.target.value))}
                    className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface accent-sage"
                  />
                  <div className="mt-2 flex justify-between text-[12px] tabular-nums text-muted-ink">
                    <span>$120k</span>
                    <span>
                      {guide.picked("revenue")
                        ? `Est. ${formatMoney(liveTaxModel.estimatedAnnualSavingsUsd)}/yr saved`
                        : "Drag to set"}
                    </span>
                    <span>$2.5M</span>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-7">
                <div>
                  <StepHeading ready={guide.ready} className="font-ledger text-3xl font-medium tracking-[-0.02em] text-obsidian sm:text-4xl">
                    What do you need, and by when?
                  </StepHeading>
                  <p className="mt-2 text-sm text-muted-ink">
                    These answers decide who you speak to and what we send you
                    first.
                  </p>
                </div>

                <div>
                  <p className="text-[12px] text-muted-ink">Primary goal</p>
                  <div role="group" aria-label="Primary goal" className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {FUNNEL_GOAL_OPTIONS.map((option) => {
                      const selected = guide.picked("goal") && goal === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button" aria-pressed={selected}
                          onClick={() => { setGoal(option.value); guide.pick("goal"); }}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            selected
                              ? "border-emerald-lens bg-[#eef0dc]"
                              : "border-line bg-canvas hover:border-line"
                          }`}
                        >
                          <p className="text-sm font-semibold text-obsidian">
                            {option.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-ink">
                            {option.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[12px] text-muted-ink">Target timeline</p>
                  <div role="group" aria-label="Target timeline" className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {FUNNEL_TIMELINE_OPTIONS.map((option) => {
                      const selected = guide.picked("timeline") && timeline === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button" aria-pressed={selected}
                          onClick={() => { setTimeline(option.value); guide.pick("timeline"); }}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            selected
                              ? "border-emerald-lens bg-[#eef0dc]"
                              : "border-line bg-canvas hover:border-line"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-obsidian">
                              {option.label}
                            </span>
                            {option.badge && (
                              <span className="rounded-sm border border-emerald-lens bg-sage/10 px-2 py-0.5 text-[12px] text-emerald-lens">
                                {option.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-muted-ink">
                            {option.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <form
                id="aldergate-funnel-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <StepHeading ready={guide.ready} className="font-ledger text-3xl font-medium tracking-[-0.02em] text-obsidian sm:text-4xl">
                      Where should we send your estimate?
                    </StepHeading>
                    <p className="mt-2 text-sm text-muted-ink">
                      See your estimate, then pick a time for your first call.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePrefillSample}
                    className="rounded-sm border border-emerald-lens bg-[#eef0dc] px-3 py-1.5 text-[12px] text-emerald-lens transition-colors hover:border-emerald-lens hover:bg-[#eef0dc]"
                  >
                    Prefill sample inquiry
                  </button>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <HoneypotField value={honeypot} onChange={setHoneypot} />
                  <div>
                    <label
                      htmlFor="funnel-name"
                      className="block text-xs font-medium text-obsidian"
                    >
                      Full name <span className="text-emerald-lens">*</span>
                    </label>
                    <input
                      id="funnel-name"
 aria-invalid={Boolean(formErrors.fullName)}
 aria-describedby={Boolean(formErrors.fullName) ? "funnel-name-error" : undefined}
                      type="text"
                      autoComplete="name"
                      placeholder="Morgan Halstead"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formErrors.fullName)
                          setFormErrors((p) => ({ ...p, fullName: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-canvas px-3.5 py-2.5 text-sm text-obsidian placeholder:text-muted-ink outline-none transition-colors focus:border-emerald-lens ${
                        formErrors.fullName
                          ? "border-red-500/80"
                          : "border-line"
                      }`}
                    />
                    {formErrors.fullName && (
                      <p id="funnel-name-error" role="alert" className="mt-1 text-xs text-red-700">
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="funnel-company"
                      className="block text-xs font-medium text-obsidian"
                    >
                      Company / Entity{" "}
                      <span className="text-emerald-lens">*</span>
                    </label>
                    <input
                      id="funnel-company"
 aria-invalid={Boolean(formErrors.company)}
 aria-describedby={Boolean(formErrors.company) ? "funnel-company-error" : undefined}
                      type="text"
                      autoComplete="organization"
                      placeholder="Halstead Architectural Studio"
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        if (formErrors.company)
                          setFormErrors((p) => ({ ...p, company: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-canvas px-3.5 py-2.5 text-sm text-obsidian placeholder:text-muted-ink outline-none transition-colors focus:border-emerald-lens ${
                        formErrors.company ? "border-red-500/80" : "border-line"
                      }`}
                    />
                    {formErrors.company && (
                      <p id="funnel-company-error" role="alert" className="mt-1 text-xs text-red-700">
                        {formErrors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="funnel-email"
                      className="block text-xs font-medium text-obsidian"
                    >
                      Work email <span className="text-emerald-lens">*</span>
                    </label>
                    <input
                      id="funnel-email"
 aria-invalid={Boolean(formErrors.email)}
 aria-describedby={Boolean(formErrors.email) ? "funnel-email-error" : undefined}
                      type="email"
                      autoComplete="email"
                      placeholder="morgan@halstead-demo.example"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrors.email)
                          setFormErrors((p) => ({ ...p, email: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-canvas px-3.5 py-2.5 text-sm text-obsidian placeholder:text-muted-ink outline-none transition-colors focus:border-emerald-lens ${
                        formErrors.email ? "border-red-500/80" : "border-line"
                      }`}
                    />
                    {formErrors.email && (
                      <p id="funnel-email-error" role="alert" className="mt-1 text-xs text-red-700">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="funnel-phone"
                      className="block text-xs font-medium text-obsidian"
                    >
                      Mobile phone <span className="text-emerald-lens">*</span>
                    </label>
                    <input
                      id="funnel-phone"
 aria-invalid={Boolean(formErrors.phone)}
 aria-describedby={Boolean(formErrors.phone) ? "funnel-phone-error" : undefined}
                      type="tel"
                      autoComplete="tel"
                      placeholder="(212) 555-0149"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formErrors.phone)
                          setFormErrors((p) => ({ ...p, phone: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-canvas px-3.5 py-2.5 text-[13px] tabular-nums text-obsidian placeholder:font-sans placeholder:text-muted-ink outline-none transition-colors focus:border-emerald-lens ${
                        formErrors.phone ? "border-red-500/80" : "border-line"
                      }`}
                    />
                    {formErrors.phone && (
                      <p id="funnel-phone-error" role="alert" className="mt-1 text-xs text-red-700">
                        {formErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-line bg-canvas p-3.5 text-xs text-muted-ink">
                  <Lock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-lens"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-obsidian">
                      Simulated demo submission:
                    </strong>{" "}
                    No real SMS messages, emails, or CRM updates leave your
                    browser. Everything executes locally in demo state.
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </AnimatePresence>

        <StepPrompt className="mt-5 text-red-700">{guide.prompt}</StepPrompt>

        {/* Navigation Footer */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
          <button
            type="button"
            onClick={() => goToStep(step - 1)}
            disabled={step === 0}
            className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
              step === 0
                ? "cursor-not-allowed text-muted-ink"
                : "text-obsidian hover:bg-surface hover:text-obsidian"
            }`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => {
                if (guide.check(STEP_QUESTIONS[step])) goToStep(step + 1);
              }}
              className="inline-flex items-center gap-2 rounded-sm bg-sage px-6 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-sage-hover"
            >
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              form="aldergate-funnel-form"
              className="inline-flex items-center gap-2 rounded-sm bg-sage px-6 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-sage-hover"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              See my tax plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
