"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AldergateLogo } from "@/components/aldergate-logo";
import { BRAND } from "@/lib/aldergate-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  /* Bridgeway Light Alabaster Architectural Footer (Premium page) */
  if (isLight) {
    return (
      <footer className="border-t border-line bg-surface pt-14 pb-24 text-ink sm:pt-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left: Giant bracketed [ALDERGATE] serif wordmark + concise thesis */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <Link href="/" aria-label="Aldergate Advisory Home" className="inline-block">
                  <AldergateLogo tone="dark" size="xl" />
                </Link>
                <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-muted-ink">
                  Professional tax, accounting, and advisory services for businesses seeking clarity, compliance, and long-term stability.
                </p>
              </div>
            </div>

            {/* Right: COMPANY & OUR SERVICES + stacked Social / Contacts / Address */}
            <div className="grid grid-cols-2 gap-10 lg:col-span-6">
              <div>
                <h3 className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-muted-ink">
                  Company
                </h3>
                <ul className="mt-3.5 space-y-1.5 text-[22px] leading-[1.3] font-normal tracking-[-0.02em] text-ink sm:text-[25px]">
                  <li>
                    <a href="#authority" className="transition-colors hover:text-forest-accent">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#who-we-help" className="transition-colors hover:text-forest-accent">
                      Who We Help
                    </a>
                  </li>
                  <li>
                    <a href="#insights" className="transition-colors hover:text-forest-accent">
                      Insights
                    </a>
                  </li>
                  <li>
                    <Link href="/funnel" className="transition-colors hover:text-forest-accent">
                      Contacts
                    </Link>
                  </li>
                </ul>

                <div className="mt-12 space-y-7 text-[12px]">
                  <div>
                    <h4 className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-muted-ink">
                      Social
                    </h4>
                    <ul className="mt-2.5 space-y-1 text-ink/85">
                      <li>LinkedIn</li>
                      <li>Instagram</li>
                      <li>Twitter · X</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-muted-ink">
                      Contacts
                    </h4>
                    <ul className="mt-2.5 space-y-1 text-ink/85">
                      <li className="break-all">{BRAND.email}</li>
                      <li className="font-mono tabular-nums">{BRAND.phone}</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-muted-ink">
                      Office
                    </h4>
                    <p className="mt-2.5 leading-relaxed text-ink/85">
                      {BRAND.offices[0].address}
                      <br />
                      United States
                    </p>
                    <Link
                      href="/funnel"
                      className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-ink transition-colors hover:text-forest-accent"
                    >
                      <span>Schedule Diagnostic</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-muted-ink">
                  Our Services
                </h3>
                <ul className="mt-3.5 space-y-1.5 text-[22px] leading-[1.3] font-normal tracking-[-0.02em] text-ink sm:text-[25px]">
                  <li>
                    <a href="#services" className="transition-colors hover:text-forest-accent">
                      Core
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="transition-colors hover:text-forest-accent">
                      Specialized
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="transition-colors hover:text-forest-accent">
                      Advisory
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Newsletter & Legal Row */}
          <div className="mt-16 grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-[14px] font-normal tracking-[-0.01em] text-ink">
                Subscribe to our newsletter
              </p>

              {subscribed ? (
                <div className="mt-3 flex max-w-md items-center gap-2 border border-forest-accent/35 bg-pure px-4 py-2.5 text-xs font-medium text-forest-accent">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Subscribed in demo mode — no real emails sent.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-3 flex max-w-md flex-col gap-2 sm:flex-row"
                >
                  <label htmlFor="aldergate-newsletter-email" className="sr-only">
                    Work email address
                  </label>
                  <input
                    id="aldergate-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="min-w-0 flex-1 border border-line bg-pure px-3.5 py-2.5 text-[12.5px] text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-forest-accent"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center border border-ink/55 bg-transparent px-5 py-2.5 text-[12px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-alabaster"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-muted-ink lg:col-span-6 lg:justify-between">
              <p>{BRAND.disclosure}</p>
              <div className="flex items-center gap-4">
                <Link href="/basic" className="transition-colors hover:text-ink">
                  Basic Demo
                </Link>
                <Link href="/funnel?view=crm" className="transition-colors hover:text-ink">
                  CRM Demo
                </Link>
                <a
                  href={hostBrand.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink transition-colors hover:text-forest-accent"
                >
                  <span>Book Build</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  /* Dark Obsidian Footer variant (preserved for Basic / Funnel routes if used) */
  return (
    <footer className="border-t border-white/10 bg-obsidian pb-28 pt-16 text-alabaster sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <AldergateLogo tone="light" showSubtitle />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-inverse">
              Receive quarterly briefings on federal tax elections, multi-state nexus updates, and fractional CFO benchmarks. Clear counsel, never spam.
            </p>

            {subscribed ? (
              <div className="mt-5 flex max-w-sm items-center gap-2.5 rounded-md border border-sage/40 bg-forest/60 px-4 py-3 text-xs font-medium text-sage">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Subscribed in demo mode — no real emails sent.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-sm flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="aldergate-newsletter-email-dark" className="sr-only">
                  Work email address
                </label>
                <input
                  id="aldergate-newsletter-email-dark"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="partner@company.com"
                  className="min-w-0 flex-1 rounded-md border border-white/15 bg-obsidian-elevated px-4 py-3 text-sm text-alabaster placeholder:text-muted-inverse/60 outline-none transition-colors focus:border-sage"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-sage px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-sage-hover"
                >
                  Brief me
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}

            <p className="mt-3 font-mono text-[11px] tracking-[0.06em] text-white/45">
              {BRAND.serviceArea} · Simulated demo form
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sage/80">
                Practice
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { href: "/#services", label: "Our Services" },
                  { href: "/#who-we-help", label: "Who We Help" },
                  { href: "/#approach", label: "Approach" },
                  { href: "/#insights", label: "Insights" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-white/75 transition-colors hover:text-sage"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sage/80">
                Demo Tiers
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link href="/basic" className="text-white/75 transition-colors hover:text-sage">
                    Basic Practice Site
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-white/75 transition-colors hover:text-sage">
                    Premium Showcase
                  </Link>
                </li>
                <li>
                  <Link href="/funnel" className="text-white/75 transition-colors hover:text-sage">
                    Funnel + CRM Demo
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sage/80">
                Offices (Demo)
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li className="font-mono text-[13px] tabular-nums">{BRAND.phone}</li>
                <li className="break-all">{BRAND.email}</li>
                <li className="text-white/50">{BRAND.hours}</li>
                <li>
                  <a
                    href={hostBrand.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sage underline underline-offset-4 transition-colors hover:text-white"
                  >
                    Book this build →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Fictional firm &amp; illustrative tax figures · {BRAND.license}
          </p>
          <p>
            Concept Demo by{" "}
            <a
              href={hostBrand.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/85 underline underline-offset-4 transition-colors hover:text-sage"
            >
              {hostBrand.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
