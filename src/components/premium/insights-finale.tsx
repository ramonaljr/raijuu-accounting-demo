"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Mail, Phone, Plus, Star, X } from "lucide-react";
import {
  BRAND,
  BRIEFING_POSTS,
  FAQS,
  MEDIA,
  REVIEWS,
  type BriefingPost,
} from "@/lib/aldergate-data";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

export function InsightsFinale() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [activePost, setActivePost] = useState<BriefingPost | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? "");

  useEffect(() => {
    if (!activePost) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePost]);

  return (
    <>
      {/* 1. Regulatory Briefings & Clickable Modal Reader */}
      <section
        id="briefings"
        className="bg-canvas py-20 text-ink sm:py-28"
        aria-labelledby="briefings-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
                Regulatory Briefings
              </p>
              <h2
                id="briefings-heading"
                className="mt-3 font-serif text-[38px] leading-[1.06] font-normal text-ink sm:text-[50px]"
              >
                Regulatory briefings &amp; partner memos
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-ink">
              Select any briefing to inspect the executive key takeaway and full partner analysis memo.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {BRIEFING_POSTS.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col justify-between border border-line bg-pure transition-colors duration-200 hover:border-forest-accent/55"
              >
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-accent"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-stone">
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-obsidian/18 transition-opacity group-hover:opacity-0"
                    />
                    <span className="absolute top-3 left-3 border border-white/25 bg-obsidian/84 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-sage backdrop-blur-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                        {post.date} · {post.readTime}
                      </p>
                      <h3 className="mt-3 font-serif text-[25px] leading-[1.14] font-normal text-ink transition-colors group-hover:text-forest-accent">
                        {post.title}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-muted-ink">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-line-subtle pt-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={post.avatar}
                          alt={post.author}
                          className="h-7 w-7 rounded-full object-cover grayscale"
                        />
                        <span className="text-[12px] font-medium text-ink">
                          {post.author}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-forest-accent">
                        Read
                        <ArrowRight
                          className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Briefing Reader Modal */}
      <AnimatePresence>
        {activePost ? (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="briefing-modal-title"
          >
            <motion.button
              type="button"
              aria-label="Close briefing memo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setActivePost(null)}
              className="fixed inset-0 bg-obsidian/78 backdrop-blur-xs"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-line bg-pure text-ink shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-pure/95 px-6 py-4 backdrop-blur-xs">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest-accent">
                  {activePost.category} · {activePost.date} · {activePost.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close dialog"
                  className="inline-flex h-8 w-8 items-center justify-center border border-line text-ink transition-colors hover:border-forest hover:bg-forest hover:text-alabaster"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-[16/8] w-full overflow-hidden border-b border-line bg-stone">
                <img
                  src={activePost.coverImage}
                  alt={activePost.coverAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="briefing-modal-title"
                  className="font-serif text-[32px] leading-[1.1] font-normal text-ink sm:text-[38px]"
                >
                  {activePost.title}
                </h3>

                <div className="mt-4 flex items-center gap-3 border-b border-line-subtle pb-5">
                  <img
                    src={activePost.avatar}
                    alt={activePost.author}
                    className="h-9 w-9 rounded-full object-cover grayscale"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-ink">
                      {activePost.author}
                    </p>
                    <p className="text-[12px] text-muted-ink">
                      {activePost.authorRole}
                    </p>
                  </div>
                </div>

                {/* Key Takeaway highlight block */}
                <div className="mt-6 border-l-2 border-forest bg-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest-accent">
                    Key Takeaway
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed font-medium text-ink">
                    {activePost.keyTakeaway}
                  </p>
                </div>

                <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/88">
                  {activePost.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                    Illustrative memo · Not formal tax advice
                  </p>
                  <Link
                    href="/funnel"
                    onClick={() => setActivePost(null)}
                    className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-alabaster transition-colors hover:bg-obsidian"
                  >
                    Discuss with a Partner
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* 2. Client Reviews */}
      <section
        id="reviews"
        className="border-y border-line bg-surface py-20 text-ink sm:py-28"
        aria-labelledby="reviews-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
                Client Outcomes
              </p>
              <h2
                id="reviews-heading"
                className="mt-3 font-serif text-[38px] leading-[1.06] font-normal text-ink sm:text-[50px]"
              >
                Outcomes from operators and founders
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-ink">
              Illustrative feedback representing typical tax, close-cadence, and institutional diligence outcomes.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border border-line bg-pure p-7 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-forest-accent text-forest-accent"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="border border-forest-accent/30 bg-surface px-3 py-1 font-mono text-[11px] font-medium text-forest-accent">
                      {review.savingsDelta}
                    </span>
                  </div>

                  <blockquote className="mt-5 font-serif text-[23px] leading-[1.32] font-normal text-ink sm:text-[25px]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-line-subtle pt-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="h-10 w-10 rounded-full object-cover grayscale"
                    />
                    <div>
                      <p className="text-[13.5px] font-semibold text-ink">
                        {review.author}
                      </p>
                      <p className="text-[12px] text-muted-ink">
                        {review.role}, {review.company}
                      </p>
                    </div>
                  </div>
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink sm:inline">
                    {review.segment}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 12-Col Sticky FAQ */}
      <section
        id="faq"
        className="bg-canvas py-20 text-ink sm:py-28"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left sticky column with Direct Partner Desk card */}
            <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
                Frequently Asked
              </p>
              <h2
                id="faq-heading"
                className="mt-3 font-serif text-[38px] leading-[1.06] font-normal text-ink sm:text-[44px]"
              >
                Questions before onboarding
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-ink">
                Straight answers on retainers, transitioning from your current accountant, and multi-state advisory scope.
              </p>

              {/* Direct Partner Desk Card */}
              <div className="mt-8 border border-obsidian bg-obsidian p-6 text-alabaster">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                  Direct Partner Desk
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <img
                    src={MEDIA.AVATAR_1}
                    alt="Arthur Pendelton, CPA"
                    className="h-11 w-11 rounded-full object-cover ring-1 ring-sage/45 grayscale"
                  />
                  <div>
                    <p className="text-[14px] font-semibold text-alabaster">
                      Arthur Pendelton, CPA
                    </p>
                    <p className="text-[12px] text-muted-inverse">
                      Managing Partner, Tax
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-white/12 pt-4 text-[12.5px] text-alabaster/85">
                  <p className="flex items-center gap-2 font-mono tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                    {BRAND.phone}
                  </p>
                  <p className="flex items-center gap-2 break-all">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
                    {BRAND.email}
                  </p>
                </div>

                <Link
                  href="/funnel"
                  className="mt-5 flex w-full items-center justify-center gap-2 bg-sage px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-obsidian transition-colors hover:bg-sage-hover"
                >
                  Book 20-Min Diagnostic
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right accordion */}
            <div className="border-t border-line lg:col-span-8">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-forest-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest-accent"
                    >
                      <span className="font-serif text-[23px] leading-[1.2] font-normal text-ink sm:text-[26px]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border border-line transition-transform duration-200 ${
                          isOpen
                            ? "rotate-45 border-forest bg-forest text-alabaster"
                            : "bg-pure text-ink"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-muted-ink">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bridgeway Iconic Twin Conic-Gradient Pine-Dial Finale */}
      <section
        id="cta"
        className="relative overflow-hidden bg-obsidian text-alabaster"
        aria-labelledby="finale-heading"
      >
        <ScrollcraftSpotlightCard
          tilt={false}
          spotlightColor="rgba(137, 191, 169, 0.14)"
          className="relative flex min-h-[540px] items-center justify-center py-24 sm:min-h-[600px] sm:py-32"
        >
          {/* Left architectural conic-gradient dial */}
          <div
            aria-hidden="true"
            className="aldergate-conic-left pointer-events-none absolute top-1/2 -left-36 h-[560px] w-[560px] -translate-y-1/2 rounded-full border border-sage/20 opacity-85 sm:-left-28 sm:h-[680px] sm:w-[680px] lg:-left-20"
          >
            <div className="absolute inset-12 rounded-full border border-white/8" />
            <div className="absolute inset-28 rounded-full border border-sage/12" />
          </div>

          {/* Right architectural conic-gradient dial */}
          <div
            aria-hidden="true"
            className="aldergate-conic-right pointer-events-none absolute top-1/2 -right-36 h-[560px] w-[560px] -translate-y-1/2 rounded-full border border-sage/20 opacity-85 sm:-right-28 sm:h-[680px] sm:w-[680px] lg:-right-20"
          >
            <div className="absolute inset-12 rounded-full border border-white/8" />
            <div className="absolute inset-28 rounded-full border border-sage/12" />
          </div>

          {/* Soft obsidian center readability scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 56% 72% at 50% 50%, rgba(6,17,13,0.92) 0%, rgba(6,17,13,0.52) 65%, rgba(6,17,13,0.22) 100%)",
            }}
          />

          <div className="relative z-30 mx-auto max-w-3xl px-5 text-center sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
              Private Diagnostic Session
            </p>
            <h2
              id="finale-heading"
              className="mt-5 text-balance text-[clamp(2.3rem,5vw,4.25rem)] leading-[1.06] font-medium tracking-[-0.02em] text-alabaster"
            >
              Ready to get{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-sage">
                clear financial guidance?
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-muted-inverse sm:text-[16px]">
              Walk through your entity structure, close cadence, and upcoming filing cycle with a licensed Aldergate partner.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <ScrollcraftMagnet strength={0.22} maxOffset={9}>
                <Link
                  href="/funnel"
                  className="group inline-flex items-center justify-center gap-3 border border-alabaster/80 bg-obsidian/45 px-8 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-alabaster transition-colors hover:border-alabaster hover:bg-alabaster hover:text-obsidian"
                >
                  Schedule a Call
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </ScrollcraftMagnet>

              <Link
                href="/funnel?view=crm"
                className="border-b border-sage/45 pb-1 text-[13px] font-medium tracking-[0.05em] text-sage transition-colors hover:border-alabaster hover:text-alabaster"
              >
                Explore GHL CRM Demo →
              </Link>
            </div>
          </div>
        </ScrollcraftSpotlightCard>
      </section>
    </>
  );
}
