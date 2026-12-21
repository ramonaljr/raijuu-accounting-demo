"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CLIENT_EMBLEMS, REVIEWS } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

function EmblemGlyph({ id }: { id: string }) {
  switch (id) {
    case "northfield":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
          <circle cx="14" cy="14" r="10" fill="#6f2822" />
          <path d="M8 14h12M14 8c2.6 2 2.6 10 0 12" stroke="#f2f3f3" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case "riverton":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" fill="none" stroke="#3c7a47" strokeWidth="1.8" strokeDasharray="2.2 2.2" />
          <circle cx="14" cy="14" r="4.5" fill="#3c7a47" />
        </svg>
      );
    case "kestrel":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
          <path d="M6 19l5-10h11l-5 10H6z" fill="#9e3d8b" />
          <circle cx="14" cy="14" r="2.2" fill="#f2f3f3" />
        </svg>
      );
    case "stonebridge":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
          <rect x="6" y="7" width="16" height="14" rx="4" fill="#2d4c9c" />
          <path d="M10 14h8M14 10l4 4-4 4" stroke="#f2f3f3" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "bluecrest":
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
          <path d="M6 18c0-5 4-9 9-9 4 0 7 3 7 7v2H6z" fill="none" stroke="#5d7c94" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M11 18v-3a3 3 0 016 0v3" fill="none" stroke="#5d7c94" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
          <path d="M8 14a6 6 0 016-6h2M20 14a6 6 0 01-6 6h-2" stroke="#18878f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <circle cx="14" cy="14" r="2" fill="#18878f" />
        </svg>
      );
  }
}

export function TestimonialsCarousel() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = REVIEWS[activeIndex] ?? REVIEWS[0];
  const topLogos = CLIENT_EMBLEMS.filter((e) => e.position === "top");
  const sideLogos = CLIENT_EMBLEMS.filter((e) => e.position === "side");

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  }

  return (
    <section
      id="testimonials"
      className="bg-canvas py-24 text-ink sm:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Centered heading matching Bridgeway */}
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-ink">
            Long-Term Relationships
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 text-[clamp(2.2rem,4vw,3.35rem)] leading-[1.08] font-normal tracking-[-0.025em] text-ink"
          >
            Built on{" "}
            <span className="block font-serif text-[1.1em] font-normal italic text-ink">
              accuracy &amp; trust.
            </span>
          </h2>
        </div>

        {/* Top row of 4 crisp SVG client emblems */}
        <div className="mt-16 grid grid-cols-2 gap-8 sm:mt-20 md:grid-cols-4 md:gap-6">
          {topLogos.map((logo) => (
            <div
              key={logo.id}
              className="flex flex-col items-center justify-center gap-2.5 text-center"
            >
              <EmblemGlyph id={logo.id} />
              <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-muted-ink">
                {logo.name}
              </span>
            </div>
          ))}
        </div>

        {/* Middle framing row: left emblem | centered quote carousel | right emblem */}
        <div className="mt-14 grid items-center gap-10 md:mt-16 md:grid-cols-12">
          {/* Left side emblem */}
          <div className="hidden flex-col items-center justify-center gap-2.5 text-center md:col-span-2 md:flex">
            {sideLogos[0] ? (
              <>
                <EmblemGlyph id={sideLogos[0].id} />
                <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-muted-ink">
                  {sideLogos[0].name}
                </span>
              </>
            ) : null}
          </div>

          {/* Center quote carousel */}
          <div className="md:col-span-8">
            <div className="flex items-center justify-between gap-4 sm:gap-8">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-muted-ink transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-accent"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="min-h-[190px] flex-1 text-center sm:min-h-[175px]">
                <span
                  aria-hidden="true"
                  className="font-serif text-[52px] leading-none text-ink"
                >
                  &ldquo;
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReview.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="-mt-4"
                  >
                    <blockquote className="mx-auto max-w-xl text-balance text-[clamp(1.15rem,2vw,1.55rem)] leading-[1.42] font-normal tracking-[-0.015em] text-ink">
                      {activeReview.quote}
                    </blockquote>

                    <p className="mt-6 text-[12px] tracking-[0.02em] text-muted-ink">
                      {activeReview.author}, {activeReview.company}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-muted-ink transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-accent"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4 pagination dots */}
            <div
              className="mt-8 flex items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Select testimonial"
            >
              {REVIEWS.map((review, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Testimonial ${idx + 1} by ${review.author}`}
                    onClick={() => setActiveIndex(idx)}
                    className="flex h-5 w-5 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-accent"
                  >
                    <span
                      className={`block h-1.5 w-1.5 rounded-full transition-colors ${
                        isSelected ? "bg-ink" : "bg-ink/25 hover:bg-ink/55"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right side emblem */}
          <div className="hidden flex-col items-center justify-center gap-2.5 text-center md:col-span-2 md:flex">
            {sideLogos[1] ? (
              <>
                <EmblemGlyph id={sideLogos[1].id} />
                <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-muted-ink">
                  {sideLogos[1].name}
                </span>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
