"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  entityType: string;
  annualRevenue: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  entityType: "S-Corporation",
  annualRevenue: "$1M – $5M",
  message: "",
};

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (values.company.trim().length < 2) {
    errors.company = "Please enter your business or entity name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid work email address.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 7) {
    errors.phone = "Please enter a phone number with at least 7 digits.";
  }

  return errors;
}

export function BasicContactForm() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedAt(
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date())
    );
  }

  function handleReset() {
    setValues(INITIAL_STATE);
    setErrors({});
    setSubmittedAt(null);
  }

  if (submittedAt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-line bg-pure p-7 sm:p-9"
      >
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest/10 text-forest-accent">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-forest-accent">
          Demo Consultation Request Received · {submittedAt}
        </p>

        <h3 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ink">
          Thank you, {values.fullName.trim().split(/\s+/)[0]}.
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-ink">
          In a live deployment, this request routes to our intake desk for{" "}
          <span className="font-medium text-ink">{values.company}</span> (
          {values.entityType} · {values.annualRevenue}) to prepare an initial
          consultation within one business day.
        </p>

        <dl className="mt-6 grid gap-3 rounded-md border border-line bg-canvas p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
              Work Email
            </dt>
            <dd className="mt-0.5 truncate font-medium text-ink">
              {values.email}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
              Phone
            </dt>
            <dd className="mt-0.5 font-mono text-[13px] font-medium tabular-nums text-ink">
              {values.phone}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-xs leading-relaxed text-muted-ink">
          Demo disclosure: No email or message was transmitted. This static
          brochure form intentionally omits instant lead scoring, live CRM
          sync, and automated SMS scheduling.
        </p>

        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-stone"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-line bg-pure p-7 sm:p-9"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-ink">
          Request a consultation
        </h3>
        <span className="rounded-sm border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
          Demo Form
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-name"
            className="block text-xs font-medium text-ink"
          >
            Full name <span className="text-forest-accent">*</span>
          </label>
          <input
            id="basic-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Morgan Halstead"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            className={`mt-1.5 w-full rounded-md border bg-canvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-forest-accent focus:bg-pure ${
              errors.fullName ? "border-red-700/70" : "border-line"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="basic-company"
            className="block text-xs font-medium text-ink"
          >
            Company / Entity <span className="text-forest-accent">*</span>
          </label>
          <input
            id="basic-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Halstead Studio LLC"
            value={values.company}
            onChange={(e) => updateField("company", e.target.value)}
            aria-invalid={Boolean(errors.company)}
            className={`mt-1.5 w-full rounded-md border bg-canvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-forest-accent focus:bg-pure ${
              errors.company ? "border-red-700/70" : "border-line"
            }`}
          />
          {errors.company && (
            <p className="mt-1 text-xs text-red-700">{errors.company}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="basic-email"
            className="block text-xs font-medium text-ink"
          >
            Work email <span className="text-forest-accent">*</span>
          </label>
          <input
            id="basic-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="morgan@company.com"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={`mt-1.5 w-full rounded-md border bg-canvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-forest-accent focus:bg-pure ${
              errors.email ? "border-red-700/70" : "border-line"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="basic-phone"
            className="block text-xs font-medium text-ink"
          >
            Phone number <span className="text-forest-accent">*</span>
          </label>
          <input
            id="basic-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(212) 555-0149"
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={`mt-1.5 w-full rounded-md border bg-canvas/60 px-3.5 py-2.5 font-mono text-[13px] text-ink placeholder:font-sans placeholder:text-muted-ink/60 outline-none transition-colors focus:border-forest-accent focus:bg-pure ${
              errors.phone ? "border-red-700/70" : "border-line"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="basic-entity"
            className="block text-xs font-medium text-ink"
          >
            Entity structure
          </label>
          <select
            id="basic-entity"
            name="entityType"
            value={values.entityType}
            onChange={(e) => updateField("entityType", e.target.value)}
            className="mt-1.5 w-full rounded-md border border-line bg-canvas/60 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-forest-accent focus:bg-pure"
          >
            <option value="LLC / Partnership">LLC / Partnership</option>
            <option value="S-Corporation">S-Corporation</option>
            <option value="C-Corporation">C-Corporation</option>
            <option value="Multi-Entity / Family Office">
              Multi-Entity / Family Office
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="basic-revenue"
            className="block text-xs font-medium text-ink"
          >
            Annual revenue
          </label>
          <select
            id="basic-revenue"
            name="annualRevenue"
            value={values.annualRevenue}
            onChange={(e) => updateField("annualRevenue", e.target.value)}
            className="mt-1.5 w-full rounded-md border border-line bg-canvas/60 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-forest-accent focus:bg-pure"
          >
            <option value="Under $500K">Under $500K</option>
            <option value="$500K – $1M">$500K – $1M</option>
            <option value="$1M – $5M">$1M – $5M</option>
            <option value="$5M – $25M">$5M – $25M</option>
            <option value="$25M+">$25M+</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="basic-message"
            className="block text-xs font-medium text-ink"
          >
            Notes <span className="text-muted-ink">(optional)</span>
          </label>
          <textarea
            id="basic-message"
            name="message"
            rows={3}
            placeholder="Share your current filing deadlines, accounting stack, or advisory priorities..."
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="mt-1.5 w-full resize-y rounded-md border border-line bg-canvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-forest-accent focus:bg-pure"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-md bg-forest px-5 py-3 text-sm font-semibold text-alabaster transition-colors hover:bg-obsidian"
      >
        Submit consultation request
      </button>

      <p className="mt-3 text-center text-xs text-muted-ink">
        Simulated brochure submission — no real data leaves your browser.
      </p>
    </form>
  );
}
