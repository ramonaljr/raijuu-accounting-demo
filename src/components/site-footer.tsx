"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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

  return (
    <footer
      className={`pb-28 pt-16 sm:pt-20 ${
        isLight
          ? "border-t border-line bg-stone text-ink"
          : "border-t border-white/10 bg-obsidian text-alabaster"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Brand + Regulatory Briefing Newsletter */}
          <div className="lg:col-span-5">
            <AldergateLogo tone={isLight ? "dark" : "light"} showSubtitle />
            <p
              className={`mt-5 max-w-sm text-sm leading-relaxed ${
                isLight ? "text-muted-ink" : "text-muted-inverse"
              }`}
            >
              Receive quarterly briefings on federal tax elections, multi-state nexus updates, and fractional CFO benchmarks. Clear counsel, never spam.
            </p>

            {subscribed ? (
              <div
                className={`mt-5 flex max-w-sm items-center gap-2.5 rounded-md border px-4 py-3 text-xs font-medium ${
                  isLight
                    ? "border-forest-accent/30 bg-white text-forest-accent"
                    : "border-sage/40 bg-forest/60 text-sage"
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Subscribed in demo mode — no real emails sent.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-sm flex-col gap-2.5 sm:flex-row"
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
                  placeholder="partner@company.com"
                  className={`min-w-0 flex-1 rounded-md border px-4 py-3 text-sm outline-none transition-colors ${
                    isLight
                      ? "border-line bg-white text-ink placeholder:text-muted-ink/60 focus:border-forest-accent"
                      : "border-white/15 bg-obsidian-elevated text-alabaster placeholder:text-muted-inverse/60 focus:border-sage"
                  }`}
                />
                <button
                  type="submit"
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md px-5 py-3 text-sm font-semibold transition-colors ${
                    isLight
                      ? "bg-forest text-alabaster hover:bg-obsidian"
                      : "bg-sage text-obsidian hover:bg-sage-hover"
                  }`}
                >
                  Brief me
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}

            <p
              className={`mt-3 font-mono text-[11px] tracking-[0.06em] ${
                isLight ? "text-muted-ink/80" : "text-white/45"
              }`}
            >
              {BRAND.serviceArea} · Simulated demo form
            </p>
          </div>

          {/* Right: 3 Clean Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <h3
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-sage/80"
                }`}
              >
                Practice
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { href: "/#who-we-serve", label: "Who We Serve" },
                  { href: "/#services", label: "Advisory Services" },
                  { href: "/#process", label: "How We Work" },
                  { href: "/#calculator", label: "Tax Savings Model" },
                  { href: "/#briefings", label: "Briefings" },
                  { href: "/#faq", label: "FAQ" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-forest-accent"
                          : "text-white/75 hover:text-sage"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-sage/80"
                }`}
              >
                Demo Tiers
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/basic"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-forest-accent"
                        : "text-white/75 hover:text-sage"
                    }`}
                  >
                    Basic Practice Site
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-forest-accent"
                        : "text-white/75 hover:text-sage"
                    }`}
                  >
                    Premium Showcase
                  </Link>
                </li>
                <li>
                  <Link
                    href="/funnel"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-forest-accent"
                        : "text-white/75 hover:text-sage"
                    }`}
                  >
                    Funnel + CRM Demo
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-sage/80"
                }`}
              >
                Offices (Demo)
              </h3>
              <ul
                className={`mt-4 space-y-3 text-sm ${
                  isLight ? "text-ink/80" : "text-white/75"
                }`}
              >
                <li className="font-mono text-[13px] tabular-nums">
                  {BRAND.phone}
                </li>
                <li className="break-all">{BRAND.email}</li>
                <li className={isLight ? "text-muted-ink" : "text-white/50"}>
                  {BRAND.hours}
                </li>
                <li>
                  <a
                    href={hostBrand.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-semibold underline underline-offset-4 transition-colors ${
                      isLight
                        ? "text-forest-accent hover:text-ink"
                        : "text-sage hover:text-white"
                    }`}
                  >
                    Book this build →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
            isLight
              ? "border-line text-muted-ink"
              : "border-white/10 text-white/50"
          }`}
        >
          <p>
            Fictional firm &amp; illustrative tax figures · {BRAND.license}
          </p>
          <p>
            Concept Demo by{" "}
            <a
              href={hostBrand.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-4 transition-colors ${
                isLight
                  ? "text-ink hover:text-forest-accent"
                  : "text-white/85 hover:text-sage"
              }`}
            >
              {hostBrand.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
