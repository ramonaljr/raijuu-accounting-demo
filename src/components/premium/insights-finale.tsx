"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { BRIEFING_POSTS, type BriefingPost } from "@/lib/aldergate-data";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

export function InsightsFinale() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [activePost, setActivePost] = useState<BriefingPost | null>(null);

  const [featuredPost, ...secondaryPosts] = BRIEFING_POSTS;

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
      {/* Section 6 — Insights & Updates (#E4E7E6 Cool Mist): Asymmetric 1-large-left + 2-small-right */}
      <section
        id="insights"
        className="bg-surface py-20 text-ink sm:py-28"
        aria-labelledby="insights-heading"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-6">
              <h2
                id="insights-heading"
                className="text-[clamp(2.2rem,4vw,3.35rem)] leading-[1.06] font-normal tracking-[-0.025em] text-ink"
              >
                <span className="font-serif text-[1.1em] font-normal italic text-ink">
                  Insights &amp;
                </span>{" "}
                <span className="block">Updates</span>
              </h2>
            </div>

            <div className="md:col-span-6 md:pt-2">
              <p className="max-w-sm text-[13px] leading-relaxed text-muted-ink">
                Practical insights on tax, accounting, and regulatory developments — designed to help business owners stay informed and make confident decisions.
              </p>
            </div>
          </div>

          {/* Asymmetric editorial grid */}
          <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:gap-7">
            {/* Large Left Feature Article */}
            {featuredPost ? (
              <article className="group lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setActivePost(featuredPost)}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-accent"
                >
                  <div className="aspect-[16/13] w-full overflow-hidden bg-stone">
                    <img
                      src={featuredPost.coverImage}
                      alt={featuredPost.coverAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="mt-4 max-w-lg text-[clamp(1.25rem,1.9vw,1.55rem)] leading-[1.28] font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-forest-accent">
                    {featuredPost.title}
                  </h3>
                </button>
              </article>
            ) : null}

            {/* Two Small Right Articles Side-by-Side */}
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6 lg:gap-6">
              {secondaryPosts.slice(0, 2).map((post) => (
                <article key={post.id} className="group">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-accent"
                  >
                    <div className="aspect-[1/1] w-full overflow-hidden bg-stone">
                      <img
                        src={post.coverImage}
                        alt={post.coverAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <h3 className="mt-4 text-[16px] leading-[1.32] font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-forest-accent">
                      {post.title}
                    </h3>
                  </button>
                </article>
              ))}
            </div>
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
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-forest-accent">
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

                <div className="mt-6 border-l-2 border-forest bg-surface p-5">
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-forest-accent">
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
                  <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted-ink">
                    Illustrative memo · Not formal tax advice
                  </p>
                  <Link
                    href="/funnel"
                    onClick={() => setActivePost(null)}
                    className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] uppercase text-alabaster transition-colors hover:bg-obsidian"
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

      {/* Section 7 — Dark Pine Twin Conic-Dial Finale */}
      <section
        id="cta"
        className="relative overflow-hidden bg-obsidian text-alabaster"
        aria-labelledby="finale-heading"
      >
        <ScrollcraftSpotlightCard
          tilt={false}
          spotlightColor="rgba(137, 191, 169, 0.12)"
          className="relative flex min-h-[500px] items-center justify-center py-24 sm:min-h-[580px] sm:py-32"
        >
          {/* Left architectural conic-gradient dial */}
          <div
            aria-hidden="true"
            className="aldergate-conic-left pointer-events-none absolute top-1/2 -left-40 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-90 sm:-left-28 sm:h-[680px] sm:w-[680px] lg:-left-16"
          />

          {/* Right architectural conic-gradient dial */}
          <div
            aria-hidden="true"
            className="aldergate-conic-right pointer-events-none absolute top-1/2 -right-40 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-90 sm:-right-28 sm:h-[680px] sm:w-[680px] lg:-right-16"
          />

          {/* Soft center vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 52% 72% at 50% 50%, rgba(6,17,13,0.72) 0%, rgba(6,17,13,0.28) 65%, rgba(6,17,13,0.12) 100%)",
            }}
          />

          <div className="relative z-30 mx-auto max-w-2xl px-5 text-center sm:px-8">
            <h2
              id="finale-heading"
              className="text-balance text-[clamp(2.25rem,4.6vw,3.85rem)] leading-[1.06] font-normal tracking-[-0.025em] text-alabaster"
            >
              Ready to get clear{" "}
              <span className="block font-serif text-[1.12em] font-normal italic text-alabaster">
                financial guidance?
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xs text-[13px] leading-relaxed text-alabaster/70">
              Speak with our team and understand how we can support your business.
            </p>

            <div className="mt-9">
              <ScrollcraftMagnet strength={0.2} maxOffset={8}>
                <Link
                  href="/funnel"
                  className="inline-flex items-center justify-center border border-alabaster/60 bg-obsidian/35 px-7 py-3 text-[12.5px] font-medium tracking-[0.04em] text-alabaster transition-colors hover:border-alabaster hover:bg-alabaster hover:text-obsidian"
                >
                  Contact Us
                </Link>
              </ScrollcraftMagnet>
            </div>
          </div>
        </ScrollcraftSpotlightCard>
      </section>
    </>
  );
}
