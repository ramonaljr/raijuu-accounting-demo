"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import {
  CLIENT_SEGMENTS,
  SERVICES_ADVISORY,
  type ClientSegment,
} from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

function SegmentRow({
  segment,
  reverse,
}: {
  segment: ClientSegment;
  reverse: boolean;
}) {
  const prefersReducedMotion = useSafeReducedMotion();
  const rowRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.92],
    reverse
      ? ["inset(0% 0% 0% 14%)", "inset(0% 0% 0% 0%)"]
      : ["inset(0% 14% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <article
      ref={rowRef}
      className="grid items-center gap-10 border-t border-line py-14 first:border-t-0 first:pt-4 lg:grid-cols-12 lg:gap-14 lg:py-20"
    >
      {/* Image plane with continuous scroll-linked clipPath edge wipe */}
      <div
        className={`relative lg:col-span-6 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { clipPath }}
          className="relative aspect-[16/11] w-full overflow-hidden border border-line bg-stone will-change-[clip-path]"
        >
          <motion.img
            src={segment.image}
            alt={segment.imageAlt}
            style={prefersReducedMotion ? undefined : { scale: imgScale }}
            className="h-full w-full object-cover object-center contrast-[1.03] saturate-[0.86]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/52 via-transparent to-transparent"
          />

          {/* Compact architectural metric badge pinned bottom-left */}
          <div className="absolute bottom-4 left-4 border border-white/20 bg-obsidian/86 px-4 py-2.5 text-alabaster backdrop-blur-xs">
            <p className="font-mono text-[18px] leading-none font-medium tabular-nums text-sage">
              {segment.keyMetric.value}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-white/75">
              {segment.keyMetric.label}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Editorial copy column */}
      <div
        className={`lg:col-span-6 ${
          reverse ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-forest-accent">
            {segment.index}
          </span>
          <span className="h-[1px] w-6 bg-forest-accent/40" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
            {segment.eyebrow}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-[34px] leading-[1.08] font-normal text-ink sm:text-[42px]">
          {segment.title}
        </h3>

        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-ink sm:text-[16px]">
          {segment.description}
        </p>

        <ul className="mt-6 space-y-2.5">
          {segment.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/90"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-forest-accent"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {segment.tags.map((tag) => (
            <span
              key={tag}
              className="border border-line bg-pure px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/80"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ClientSegments() {
  return (
    <div className="bg-canvas text-ink">
      {/* Who We Serve — Alternating Editorial Rows */}
      <section
        id="who-we-serve"
        className="mx-auto max-w-7xl px-5 pt-20 pb-14 sm:px-8 sm:pt-28 lg:px-10"
        aria-labelledby="segments-heading"
      >
        <div className="flex flex-col gap-5 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
              Who We Serve
            </p>
            <h2
              id="segments-heading"
              className="mt-3 font-serif text-[38px] leading-[1.06] font-normal text-ink sm:text-[50px]"
            >
              Who we counsel through inflection points
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-ink">
            Dedicated partner pods tailored to entity complexity, multi-state filings, and investor reporting cadences.
          </p>
        </div>

        <div>
          {CLIENT_SEGMENTS.map((segment, index) => (
            <SegmentRow
              key={segment.id}
              segment={segment}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </section>

      {/* Core Services — Compact 4-Card Architectural Capabilities Grid */}
      <section
        id="services"
        className="border-t border-line bg-canvas"
        aria-labelledby="services-heading"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
                Advisory Disciplines
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-serif text-[36px] leading-[1.08] font-normal text-ink sm:text-[46px]"
              >
                Four disciplines, one accountable partner
              </h2>
            </div>
            <Link
              href="/funnel"
              className="inline-flex w-fit items-center gap-1.5 border-b border-forest-accent/45 pb-1 text-[13px] font-semibold text-forest-accent transition-colors hover:border-ink hover:text-ink"
            >
              Request scope blueprint
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_ADVISORY.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between bg-canvas p-7 transition-colors duration-200 hover:bg-pure"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-forest-accent">
                      {service.index}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-forest-accent/40" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-[26px] leading-[1.12] font-normal text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13px] font-medium text-forest-accent">
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted-ink">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-line-subtle pt-4 text-[12.5px] text-ink/85">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest-accent/65"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 border-t border-line-subtle pt-3.5 font-mono text-[10px] uppercase tracking-[0.13em] text-muted-ink">
                  {service.cadence}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
