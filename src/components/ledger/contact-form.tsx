"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, ChevronDown, LoaderCircle } from "lucide-react";

const NEEDS = ["Bookkeeping", "Tax returns", "Payroll", "Sales tax", "CFO help", "Not sure yet"];
const label = "block text-[12px] font-medium tracking-[0.13em] uppercase";
const field =
  "mt-2 w-full rounded-none border-0 border-b border-lh-ink/30 bg-transparent py-2.5 text-[16px] font-normal tracking-normal normal-case text-lh-ink outline-none transition-colors duration-450 ease-lh placeholder:text-lh-ink/65 focus:border-lh-ink focus-visible:shadow-[0_1px_0_var(--color-lh-ink)]";

type State = "ready" | "sending" | "sent";

export function ContactForm() {
  const [state, setState] = useState<State>("ready");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state !== "ready") return;
    const form = e.currentTarget;
    setState("sending");
    // Demo only: nothing leaves the page
    timer.current = window.setTimeout(() => {
      form.reset();
      setState("sent");
    }, 900);
  };

  return (
    <form onSubmit={submit} onInput={() => state === "sent" && setState("ready")} className="rounded-[10px] bg-lh-lime p-6 md:p-[70px]">
      <div className="grid gap-x-[50px] gap-y-8 md:grid-cols-2">
        <label className={label}>Name*<input name="name" required autoComplete="name" placeholder="Your full name" className={field} /></label>
        <label className={label}>Email address*<input name="email" type="email" required autoComplete="email" placeholder="you@business.com" className={field} /></label>
        <label className={label}>Business name<input name="business" autoComplete="organization" placeholder="What is it called?" className={field} /></label>
        <label className={label}>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Best number for you" className={field} /></label>
        <fieldset className="md:col-span-2">
          <legend className={label}>What do you need</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {NEEDS.map((need) => (
              <label key={need} className="cursor-pointer">
                <input type="checkbox" name="need" value={need} className="peer sr-only" />
                <span className="block rounded-full bg-white/60 px-4 py-2 text-[15px] transition-colors duration-450 ease-lh peer-checked:bg-lh-green peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lh-green hover:bg-white">
                  {need}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <Choice name="setup" title="Current setup" options={["Spreadsheets", "QuickBooks", "Xero", "Another accountant", "Nothing yet"]} />
        <Choice name="behind" title="How far behind" options={["Up to date", "A few months", "A year", "More than a year"]} />
        <label className={`${label} md:col-span-2`}>
          Anything else
          <textarea name="message" rows={4} placeholder="A messy inbox, a letter you don't understand, a deadline" className={`${field} resize-y`} />
        </label>
      </div>
      <div className="mt-9 flex flex-col items-start gap-5 md:flex-row md:items-center">
        <button
          type="submit"
          aria-disabled={state !== "ready"}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-lh-green px-6 text-[15px] font-medium text-white transition-colors duration-450 ease-lh hover:bg-lh-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-lh-green"
        >
          {state === "sending" ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : null}
          {state === "sent" ? <Check aria-hidden="true" className="size-4" /> : null}
          {{ ready: "Send message", sending: "Sending", sent: "Thank you" }[state]}
        </button>
        <p role="status" className="text-[14px] leading-[1.45]">
          {state === "sent"
            ? "That worked. This is a demo, so nothing was actually sent."
            : "This is a demo form. Nothing you type is sent or saved."}
        </p>
      </div>
    </form>
  );
}

function Choice({ name, title, options }: { name: string; title: string; options: string[] }) {
  return (
    <label className={`${label} relative`}>
      {title}
      <select name={name} className={`${field} cursor-pointer appearance-none pr-8`}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-0 bottom-3.5 size-4" />
    </label>
  );
}
