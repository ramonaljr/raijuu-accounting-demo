import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, Phone, Star } from "lucide-react";
import { AldergateLogo } from "@/components/aldergate-logo";
import { BasicContactForm } from "@/components/basic/basic-contact-form";
import { SiteFooter } from "@/components/site-footer";
import {
  BRAND,
  MEDIA,
} from "@/lib/aldergate-data";
import { QUOTES, SERVICES, STATS, STEPS } from "@/lib/ledger-data";

const AVATARS = [MEDIA.AVATAR_1, MEDIA.AVATAR_2, MEDIA.AVATAR_3];

export const metadata: Metadata = {
  title: `${BRAND.name} — Basic Brochure Website Demo`,
  description: `Simple brochure website for a small accounting firm: ${BRAND.name} in ${BRAND.serviceArea}.`,
};

export default function BasicPage() {
  return (
    <div className="min-h-screen bg-alabaster text-ink">
      {/* Clean Alabaster Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-alabaster/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/basic" className="shrink-0" aria-label="Aldergate Advisory Basic Home">
            <AldergateLogo tone="dark" />
          </Link>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-7 text-sm text-muted-ink md:flex"
          >
            <a href="#services" className="transition-colors hover:text-ink">
              Services
            </a>
            <a href="#process" className="transition-colors hover:text-ink">
              Process
            </a>
            <a href="#reviews" className="transition-colors hover:text-ink">
              Reviews
            </a>
            <a href="#contact" className="transition-colors hover:text-ink">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center rounded-sm border border-forest-accent bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-alabaster transition-colors hover:bg-obsidian"
          >
            Schedule Call
          </a>
        </div>
      </header>

      <main>
        {/* Static Split Editorial Hero (Zero pinning, zero calculators) */}
        <section className="border-b border-line bg-alabaster">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-sm border border-line bg-pure px-3 py-1 font-mono text-[12px] uppercase tracking-[0.16em] text-forest-accent">
                Basic Website Tier · {BRAND.serviceArea}
              </p>

              <h1 className="mt-5 font-ledger text-[clamp(2.5rem,5vw,3.95rem)] font-medium leading-[1.06] tracking-[-0.04em] text-ink">
                Bookkeeping and tax for small businesses.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-ink">
                {BRAND.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3 text-sm font-semibold text-alabaster transition-colors hover:bg-obsidian"
                >
                  Request a consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center rounded-sm border border-line bg-pure px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-stone"
                >
                  View core services
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-4">
                {STATS.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-[13px] leading-snug text-muted-ink">
                      {label}
                    </dt>
                    <dd className="text-xl font-semibold tabular-nums text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-line bg-stone">
                <img
                  src={MEDIA.ADVISOR_MEETING}
                  alt="An accountant going through the numbers with two clients"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted-ink">
                <span>New York &amp; Austin</span>
                <span>Est. {BRAND.foundedYear}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Core Service Cards */}
        <section id="services" className="border-b border-line bg-pure py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-forest-accent">
                Core Services
              </p>
              <h2 className="mt-2 font-ledger text-3xl font-medium tracking-[-0.04em] text-ink sm:text-4xl">
                What we do, and what it costs
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-base">
                Every price is fixed and agreed before we start.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {SERVICES.map((service) => (
                <article
                  key={service.slug}
                  className="flex flex-col rounded-lg border border-line bg-alabaster/60 p-6 sm:p-7 md:last:odd:col-span-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-ledger text-2xl font-medium tracking-[-0.03em] text-ink">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-ink">
                      <span className="text-lg font-semibold text-ink">
                        {service.price}
                      </span>{" "}
                      {service.unit}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                    {service.text}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-4 text-[13px] text-ink/85">
                    {service.included.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Process List */}
        <section id="process" className="border-b border-line bg-stone/70 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-forest-accent">
                  How We Work
                </p>
                <h2 className="mt-2 font-ledger text-3xl font-medium tracking-[-0.04em] text-ink sm:text-4xl">
                  What happens after you call
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                  We speak to your last accountant, so you don&apos;t have to.
                </p>
              </div>

              <ol className="divide-y divide-line rounded-lg border border-line bg-pure lg:col-span-8">
                {STEPS.map((item) => (
                  <li
                    key={item.when}
                    className="grid gap-2 p-6 sm:grid-cols-12 sm:gap-5"
                  >
                    <p className="text-sm font-semibold text-forest-accent sm:col-span-3">
                      {item.when}
                    </p>
                    <div className="sm:col-span-9">
                      <h3 className="text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 3 Client Reviews */}
        <section id="reviews" className="border-b border-line bg-alabaster py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-forest-accent">
                  Client Perspectives
                </p>
                <h2 className="mt-2 font-ledger text-3xl font-medium tracking-[-0.04em] text-ink sm:text-4xl">
                  What clients say
                </h2>
              </div>
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-ink">
                Illustrative demo testimonials
              </span>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {QUOTES.map((review, i) => (
                <figure
                  key={review.name}
                  className="flex flex-col justify-between rounded-lg border border-line bg-pure p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-forest-accent"
                        role="img"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, star) => (
                          <Star
                            key={star}
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <blockquote className="mt-4 text-sm leading-relaxed text-ink/90">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <img
                      src={AVATARS[i]}
                      alt=""
                      className="h-10 w-10 rounded-full border border-line object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {review.name}
                      </p>
                      <p className="truncate text-xs text-muted-ink">
                        {review.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-stone/50 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-forest-accent">
                Contact Desk
              </p>
              <h2 className="mt-2 font-ledger text-3xl font-medium tracking-[-0.04em] text-ink sm:text-4xl">
                Talk to us
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                Tell us about your business and what is bothering you. This is a
                demo form, so nothing is sent.
              </p>

              <ul className="mt-7 space-y-4 text-sm text-ink/85">
                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest-accent"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[13px] tabular-nums">
                    {BRAND.phone}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest-accent"
                    aria-hidden="true"
                  />
                  <span className="break-all">{BRAND.email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest-accent"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 text-xs text-muted-ink">
                    {BRAND.offices.map((office) => (
                      <p key={office.city}>
                        <strong className="font-medium text-ink">
                          {office.city}:
                        </strong>{" "}
                        {office.address}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <div className="mt-8 rounded-lg border border-line bg-pure p-5">
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-ink">
                  Compare Demo Scope
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                  This static page represents the{" "}
                  <strong className="text-ink">Basic Brochure</strong> tier—no
                  interactive calculators, Scrollcraft transitions, or CRM
                  automation.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-alabaster px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-forest-accent hover:text-forest-accent"
                  >
                    View Premium Site
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/funnel"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-forest-accent/30 bg-forest/8 px-3 py-1.5 text-xs font-semibold text-forest-accent transition-colors hover:bg-forest hover:text-alabaster"
                  >
                    View Funnel + CRM
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BasicContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter tone="dark" />
    </div>
  );
}
