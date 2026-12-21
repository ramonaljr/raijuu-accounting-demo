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
  Sparkles,
  TrendingDown,
} from "lucide-react";
import {
  AutomationTrace,
  type AccountingWebhookPayload,
} from "@/components/funnel/automation-trace";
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

    const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(
      cursor
    );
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

const STEP_LABELS = [
  "Entity",
  "Profit & Revenue",
  "Tax Goal",
  "Contact",
] as const;

export interface AccountingSubmissionSnapshot {
  input: AccountingLeadInput;
  scoring: AccountingLeadScoreResult;
  taxModel: TaxSavingsResult;
  payload: AccountingWebhookPayload;
  smsBody: string;
}

interface FunnelFlowProps {
  onLeadSubmitted?: (snapshot: AccountingSubmissionSnapshot) => void;
  onSlotBooked?: (slotLabel: string) => void;
  onOpenCrm?: () => void;
}

export function FunnelFlow({
  onLeadSubmitted,
  onSlotBooked,
  onOpenCrm,
}: FunnelFlowProps = {}) {
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = mounted && rawReducedMotion;
  const hostBrand = useHostBrand();

  useEffect(() => {
    setMounted(true);
  }, []);

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const [entity, setEntity] = useState<FunnelEntityValue>("s-corp");
  const [revenue, setRevenue] = useState<FunnelRevenueValue>("2m-10m");
  const [annualProfitUsd, setAnnualProfitUsd] = useState<number>(
    TAX_CALCULATOR_CONFIG.defaultProfitUsd
  );
  const [goal, setGoal] = useState<FunnelGoalValue>("tax-reduction");
  const [timeline, setTimeline] = useState<FunnelTimelineValue>("this-quarter");
  const [preseededNote, setPreseededNote] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [submission, setSubmission] =
    useState<AccountingSubmissionSnapshot | null>(null);

  // Booking picker slots generated client-side to prevent hydration mismatch
  const [slotDays, setSlotDays] = useState<SlotDay[]>([]);
  const [selectedDayId, setSelectedDayId] = useState<string>("day-0");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [bookedSlotLabel, setBookedSlotLabel] = useState<string | null>(null);

  useEffect(() => {
    setSlotDays(buildUpcomingSlotDays());
  }, []);

  // Pre-seed from ?profit=...&entity=...
  useEffect(() => {
    const rawProfit = searchParams.get("profit");
    const rawEntity = searchParams.get("entity");
    const seededParts: string[] = [];

    if (rawEntity) {
      const mapped = mapQueryEntity(rawEntity);
      if (mapped) {
        setEntity(mapped);
        const label =
          FUNNEL_ENTITY_OPTIONS.find((o) => o.value === mapped)?.label ?? mapped;
        seededParts.push(label);
      }
    }

    if (rawProfit) {
      const parsed = Number(rawProfit);
      if (Number.isFinite(parsed) && parsed >= 50000 && parsed <= 10000000) {
        const clamped = Math.round(
          Math.min(
            TAX_CALCULATOR_CONFIG.maxProfitUsd,
            Math.max(TAX_CALCULATOR_CONFIG.minProfitUsd, parsed)
          ) / 20000
        ) * 20000;
        setAnnualProfitUsd(clamped);
        setRevenue(profitToRevenueBand(clamped));
        seededParts.push(`${formatCompactUsd(clamped)} net profit`);
      }
    }

    if (seededParts.length > 0) {
      setPreseededNote(
        `Pre-filled from Tax Savings Model: ${seededParts.join(" · ")}`
      );
    }
  }, [searchParams]);

  const liveTaxModel = useMemo(
    () =>
      estimateBusinessTaxSavings({
        annualProfitUsd,
        currentEntity: mapFunnelEntityToCalcEntity(entity),
        optimizeScorp: true,
        includeRetirement: true,
        includeCredits: goal === "fundraise-diligence" || entity === "c-corp",
      }),
    [annualProfitUsd, entity, goal]
  );

  function goToStep(nextStep: number) {
    setDirection(nextStep >= step ? 1 : -1);
    setStep(Math.max(0, Math.min(3, nextStep)));
  }

  function handleSelectRevenue(next: FunnelRevenueValue) {
    setRevenue(next);
    setAnnualProfitUsd(REVENUE_MIDPOINT_PROFIT[next]);
  }

  function handleProfitSlider(val: number) {
    setAnnualProfitUsd(val);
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
        taxModel.estimatedAnnualSavingsUsd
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
    setSelectedTime("");
    setSubmission(snapshot);
    onLeadSubmitted?.(snapshot);
  }

  function handleReset() {
    setSubmission(null);
    setBookedSlotLabel(null);
    setSelectedTime("");
    setDirection(-1);
    setStep(0);
  }

  const activeDay = slotDays.find((d) => d.id === selectedDayId) ?? slotDays[0];

  function handleConfirmBooking() {
    if (!activeDay || !selectedTime) return;
    const label = `${activeDay.weekday}, ${activeDay.dateLabel} at ${selectedTime} ET`;
    setBookedSlotLabel(label);
    onSlotBooked?.(label);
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
    const firstName =
      submission.input.name?.trim().split(/\s+/)[0] || "there";
    const tierBadgeClass =
      submission.scoring.tier === "Hot"
        ? "border-sage/50 bg-forest text-sage"
        : submission.scoring.tier === "Warm"
          ? "border-sage/30 bg-obsidian text-alabaster"
          : "border-white/20 bg-obsidian text-muted-inverse";

    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        {/* Instant Tax Blueprint & AI Readiness Score */}
        <section className="overflow-hidden rounded-xl border border-sage/30 bg-obsidian-elevated p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] tabular-nums ${tierBadgeClass}`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {submission.scoring.score} / 100 · {submission.scoring.tierLabel}
                </span>
                <span className="rounded-full border border-white/15 bg-obsidian px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Instant Tax Blueprint
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-[-0.02em] text-alabaster sm:text-4xl">
                {firstName}, {submission.input.company} qualifies for{" "}
                <span className="italic text-sage">
                  {submission.scoring.recommendedPackage}.
                </span>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-inverse">
                Based on your{" "}
                <span className="font-mono uppercase text-alabaster">
                  {submission.input.entity}
                </span>{" "}
                structure and{" "}
                <span className="font-mono tabular-nums text-alabaster">
                  {formatUsd(submission.taxModel.annualProfitUsd)}
                </span>{" "}
                modeled annual profit, your file has been routed to{" "}
                <span className="font-medium text-sage">
                  {submission.scoring.assignedPartner}
                </span>{" "}
                ({submission.scoring.responseSla}).
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:self-center">
              {onOpenCrm && (
                <button
                  type="button"
                  onClick={onOpenCrm}
                  className="inline-flex items-center gap-2 rounded-sm bg-sage px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-obsidian transition-colors hover:bg-sage-hover"
                >
                  <span>Inspect in GHL CRM</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-white/15 bg-obsidian px-4 py-2.5 text-xs font-medium text-alabaster/85 transition-colors hover:border-sage/50 hover:text-sage"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Run another inquiry
              </button>
            </div>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 lg:grid-cols-4">
            <div className="rounded-lg border border-sage/25 bg-forest/35 p-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                Est. Annual Tax Saved
              </dt>
              <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-sage">
                {formatUsd(submission.scoring.estimatedTaxSavingsUsd)}
              </dd>
            </div>
            <div className="rounded-lg border border-white/10 bg-obsidian/70 p-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                Effective Rate Drop
              </dt>
              <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-alabaster">
                {submission.taxModel.currentEffectiveRatePct}% →{" "}
                {submission.taxModel.optimizedEffectiveRatePct}%
              </dd>
            </div>
            <div className="rounded-lg border border-white/10 bg-obsidian/70 p-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                5-Yr Compounded Impact
              </dt>
              <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-alabaster">
                {formatCompactUsd(submission.taxModel.fiveYearCompoundedImpactUsd)}
              </dd>
            </div>
            <div className="rounded-lg border border-white/10 bg-obsidian/70 p-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                Modeled Retainer ARR
              </dt>
              <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-alabaster">
                {formatUsd(submission.scoring.estimatedRetainerArrUsd)}
              </dd>
            </div>
          </dl>

          {submission.scoring.reasons.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {submission.scoring.reasons.map((reason) => (
                <span
                  key={reason}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-obsidian/60 px-3 py-1 text-[11px] text-alabaster/80"
                >
                  <Check className="h-3 w-3 text-sage" aria-hidden="true" />
                  {reason}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Slot Picker + Live Automation Trace */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="flex flex-col rounded-xl border border-white/12 bg-obsidian-elevated p-6 lg:col-span-5 sm:p-7">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Step 2 · Reserve Partner Call
            </div>
            <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-[-0.015em] text-alabaster">
              Book a 15-minute diagnostic
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-inverse">
              Simulated booking calendar showing how qualified inquiries
              self-schedule and auto-advance inside the CRM pipeline.
            </p>

            {bookedSlotLabel ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex flex-1 flex-col justify-between rounded-lg border border-sage/40 bg-forest/45 p-5"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage/20 text-sage">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
                    Partner Slot Reserved (Simulated)
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-alabaster">
                    {bookedSlotLabel}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-inverse">
                    In production, calendar invites, SMS reminders, and a
                    prior-year document checklist dispatch automatically to{" "}
                    <span className="font-mono text-alabaster">
                      {submission.input.email}
                    </span>
                    . Your CRM card has moved to{" "}
                    <strong className="text-sage">Discovery Booked</strong>.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setBookedSlotLabel(null)}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-obsidian px-4 py-2 text-xs font-medium text-alabaster transition-colors hover:border-sage/50 hover:text-sage"
                >
                  Choose another time
                </button>
              </div>
            ) : (
              <div className="mt-6 flex flex-1 flex-col">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Select day
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {slotDays.map((day) => {
                    const isActive = day.id === (activeDay?.id ?? "day-0");
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => {
                          setSelectedDayId(day.id);
                          setSelectedTime("");
                        }}
                        className={`rounded-md border px-3 py-2.5 text-center transition-colors ${
                          isActive
                            ? "border-sage bg-forest text-alabaster"
                            : "border-white/12 bg-obsidian text-muted-inverse hover:border-white/25 hover:text-alabaster"
                        }`}
                      >
                        <span className="block font-mono text-[10px] uppercase tracking-[0.14em]">
                          {day.weekday}
                        </span>
                        <span className="mt-0.5 block text-sm font-semibold tabular-nums">
                          {day.dateLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Available slots (ET)
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(activeDay?.times ?? ["9:30 AM", "11:00 AM", "2:30 PM"]).map(
                    (time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-2.5 font-mono text-xs tabular-nums transition-colors ${
                            isSelected
                              ? "border-sage bg-sage font-semibold text-obsidian"
                              : "border-white/12 bg-obsidian text-alabaster/85 hover:border-sage/50"
                          }`}
                        >
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {time}
                        </button>
                      );
                    }
                  )}
                </div>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    disabled={!selectedTime}
                    onClick={handleConfirmBooking}
                    className={`flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                      selectedTime
                        ? "bg-sage text-obsidian hover:bg-sage-hover"
                        : "cursor-not-allowed border border-white/12 bg-obsidian text-muted-inverse"
                    }`}
                  >
                    {selectedTime
                      ? `Confirm ${activeDay?.weekday} · ${selectedTime}`
                      : "Select a slot to reserve"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-muted-inverse">
              <span>Want this intake system for your firm?</span>
              <a
                href={hostBrand.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sage transition-colors hover:text-alabaster"
              >
                Book build →
              </a>
            </div>
          </section>

          <div className="lg:col-span-7">
            <AutomationTrace
              payload={submission.payload}
              smsBody={submission.smsBody}
              scoring={submission.scoring}
              firstName={firstName}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  const progressPct = ((step + 1) / 4) * 100;

  return (
    <div className="overflow-hidden rounded-xl border border-white/12 bg-obsidian-elevated">
      {/* Progress Header */}
      <div className="border-b border-white/10 bg-obsidian/70 px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sage">
              Step {step + 1} of 4
            </span>
            <span className="text-white/20">·</span>
            <span className="text-xs font-medium text-alabaster">
              {STEP_LABELS[step]}
            </span>
          </div>

          <span className="hidden items-center gap-1.5 font-mono text-[11px] tabular-nums text-muted-inverse sm:inline-flex">
            <TrendingDown className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            Est. {formatUsd(liveTaxModel.estimatedAnnualSavingsUsd)}/yr tax upside
          </span>
        </div>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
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
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sage/35 bg-forest/60 px-3 py-1 font-mono text-[10px] text-sage">
            <Check className="h-3 w-3" aria-hidden="true" />
            {preseededNote}
          </p>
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
                <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-alabaster sm:text-4xl">
                  Which entity structure fits your business today?
                </h2>
                <p className="mt-2 text-sm text-muted-inverse">
                  Determines baseline tax exposure, reasonable-compensation rules,
                  and partner specialist routing.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {FUNNEL_ENTITY_OPTIONS.map((option) => {
                    const selected = entity === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setEntity(option.value)}
                        className={`flex flex-col rounded-lg border p-4 text-left transition-colors ${
                          selected
                            ? "border-sage bg-forest/55"
                            : "border-white/12 bg-obsidian/65 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              selected
                                ? "border-sage bg-sage text-obsidian"
                                : "border-white/25"
                            }`}
                          >
                            {selected && (
                              <Check className="h-3 w-3" aria-hidden="true" />
                            )}
                          </span>
                          {option.badge && (
                            <span className="rounded-sm border border-sage/30 bg-sage/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-sage">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-3.5 text-sm font-semibold text-alabaster">
                          {option.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-inverse">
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
                <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-alabaster sm:text-4xl">
                  What is your annual revenue &amp; net profit range?
                </h2>
                <p className="mt-2 text-sm text-muted-inverse">
                  Select a revenue tier below or dial in your estimated annual net
                  profit for a tighter tax blueprint.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {FUNNEL_REVENUE_OPTIONS.map((option) => {
                    const selected = revenue === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelectRevenue(option.value)}
                        className={`flex flex-col rounded-lg border p-4 text-left transition-colors ${
                          selected
                            ? "border-sage bg-forest/55"
                            : "border-white/12 bg-obsidian/65 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-base font-medium tabular-nums text-alabaster">
                            {option.label}
                          </span>
                          {option.badge && (
                            <span className="rounded-sm border border-sage/30 bg-sage/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-sage">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
                          {option.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Fine-tuner Net Profit Slider */}
                <div className="mt-6 rounded-lg border border-white/12 bg-obsidian/70 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="funnel-profit-slider"
                      className="text-xs font-medium text-alabaster/90"
                    >
                      Estimated annual net profit
                    </label>
                    <span className="font-mono text-xl font-medium tabular-nums text-sage">
                      {formatUsd(annualProfitUsd)}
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
                    className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sage"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[10px] tabular-nums text-muted-inverse">
                    <span>$120k</span>
                    <span>
                      Est. {formatUsd(liveTaxModel.estimatedAnnualSavingsUsd)}/yr
                      saved · {liveTaxModel.recommendedTier}
                    </span>
                    <span>$2.5M</span>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-7">
                <div>
                  <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-alabaster sm:text-4xl">
                    Primary advisory goal &amp; target timeline
                  </h2>
                  <p className="mt-2 text-sm text-muted-inverse">
                    These inputs calibrate your readiness score, partner matching,
                    and automated onboarding sequence.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-inverse">
                    Primary goal
                  </p>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {FUNNEL_GOAL_OPTIONS.map((option) => {
                      const selected = goal === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setGoal(option.value)}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            selected
                              ? "border-sage bg-forest/55"
                              : "border-white/12 bg-obsidian/65 hover:border-white/25"
                          }`}
                        >
                          <p className="text-sm font-semibold text-alabaster">
                            {option.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-inverse">
                            {option.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-inverse">
                    Target timeline
                  </p>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {FUNNEL_TIMELINE_OPTIONS.map((option) => {
                      const selected = timeline === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setTimeline(option.value)}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            selected
                              ? "border-sage bg-forest/55"
                              : "border-white/12 bg-obsidian/65 hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-alabaster">
                              {option.label}
                            </span>
                            {option.badge && (
                              <span className="rounded-sm border border-sage/30 bg-sage/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-sage">
                                {option.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-muted-inverse">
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
              <form id="aldergate-funnel-form" onSubmit={handleSubmit} noValidate>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-alabaster sm:text-4xl">
                      Where should we deliver your Tax Blueprint?
                    </h2>
                    <p className="mt-2 text-sm text-muted-inverse">
                      Submit to calculate your readiness score, reserve a partner
                      call, and watch the GHL automation fire live.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePrefillSample}
                    className="rounded-sm border border-sage/40 bg-forest/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sage transition-colors hover:border-sage hover:bg-forest"
                  >
                    Prefill sample inquiry
                  </button>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="funnel-name"
                      className="block text-xs font-medium text-alabaster/90"
                    >
                      Full name <span className="text-sage">*</span>
                    </label>
                    <input
                      id="funnel-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Morgan Halstead"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formErrors.fullName)
                          setFormErrors((p) => ({ ...p, fullName: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm text-alabaster placeholder:text-muted-inverse/50 outline-none transition-colors focus:border-sage ${
                        formErrors.fullName ? "border-red-500/80" : "border-white/15"
                      }`}
                    />
                    {formErrors.fullName && (
                      <p className="mt-1 text-xs text-red-400">
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="funnel-company"
                      className="block text-xs font-medium text-alabaster/90"
                    >
                      Company / Entity <span className="text-sage">*</span>
                    </label>
                    <input
                      id="funnel-company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Halstead Architectural Studio"
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        if (formErrors.company)
                          setFormErrors((p) => ({ ...p, company: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm text-alabaster placeholder:text-muted-inverse/50 outline-none transition-colors focus:border-sage ${
                        formErrors.company ? "border-red-500/80" : "border-white/15"
                      }`}
                    />
                    {formErrors.company && (
                      <p className="mt-1 text-xs text-red-400">
                        {formErrors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="funnel-email"
                      className="block text-xs font-medium text-alabaster/90"
                    >
                      Work email <span className="text-sage">*</span>
                    </label>
                    <input
                      id="funnel-email"
                      type="email"
                      autoComplete="email"
                      placeholder="morgan@halstead-demo.example"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrors.email)
                          setFormErrors((p) => ({ ...p, email: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm text-alabaster placeholder:text-muted-inverse/50 outline-none transition-colors focus:border-sage ${
                        formErrors.email ? "border-red-500/80" : "border-white/15"
                      }`}
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-xs text-red-400">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="funnel-phone"
                      className="block text-xs font-medium text-alabaster/90"
                    >
                      Mobile phone <span className="text-sage">*</span>
                    </label>
                    <input
                      id="funnel-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(212) 555-0149"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formErrors.phone)
                          setFormErrors((p) => ({ ...p, phone: "" }));
                      }}
                      className={`mt-1.5 w-full rounded-md border bg-obsidian px-3.5 py-2.5 font-mono text-[13px] tabular-nums text-alabaster placeholder:font-sans placeholder:text-muted-inverse/50 outline-none transition-colors focus:border-sage ${
                        formErrors.phone ? "border-red-500/80" : "border-white/15"
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-red-400">
                        {formErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-white/10 bg-obsidian/70 p-3.5 text-xs text-muted-inverse">
                  <Lock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-alabaster">
                      Simulated demo submission:
                    </strong>{" "}
                    No real SMS messages, emails, or external CRM webhooks leave
                    your browser. Everything executes locally in demo state.
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Footer */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => goToStep(step - 1)}
            disabled={step === 0}
            className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
              step === 0
                ? "cursor-not-allowed text-white/25"
                : "text-alabaster/80 hover:bg-white/5 hover:text-alabaster"
            }`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => goToStep(step + 1)}
              className="inline-flex items-center gap-2 rounded-sm bg-sage px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-obsidian transition-colors hover:bg-sage-hover"
            >
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              form="aldergate-funnel-form"
              className="inline-flex items-center gap-2 rounded-sm bg-sage px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-obsidian transition-colors hover:bg-sage-hover"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              See blueprint &amp; run trace
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
