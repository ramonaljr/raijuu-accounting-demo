"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Calculator, X } from "lucide-react";
import { WHO_WE_HELP_ROWS, type WhoWeHelpRow } from "@/lib/aldergate-data";
import { TaxCalculator } from "@/components/premium/tax-calculator";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

function ClientRow({ row }: { row: WhoWeHelpRow }) {
  const prefersReducedMotion = useSafeReducedMotion();
  const rowRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.9],
    ["inset(0% 14% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.07, 1]);

  return (
    <article
      ref={rowRef}
      className="grid items-center gap-7 py-6 sm:gap-10 md:grid-cols-12 md:py-7 lg:gap-12"
    >
      {/* Photo left with Scrollcraft continuous clip-path wipe reveal */}
      <div className="md:col-span-6">
        <motion.div
          style={prefersReducedMotion ? undefined : { clipPath }}
          className="relative aspect-[16/9] w-full overflow-hidden bg-stone will-change-[clip-path]"
        >
          <motion.img
            src={row.image}
            alt={row.imageAlt}
            style={prefersReducedMotion ? undefined : { scale: imgScale }}
            className="h-full w-full object-cover object-center contrast-[1.03] saturate-[0.82]"
          />
        </motion.div>
      </div>

      {/* Crisp minimal title + description right */}
      <div className="md:col-span-6 md:pl-2 lg:pl-6">
        <h3 className="max-w-sm text-[clamp(1.45rem,2.3vw,1.95rem)] leading-[1.18] font-normal tracking-[-0.02em] text-ink">
          {row.title}
        </h3>
        <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted-ink">
          {row.description}
        </p>
      </div>
    </article>
  );
}

export function WhoWeHelp() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [calculatorOpen, setCalculatorOpen] = useState(false);

  useEffect(() => {
    const openFromEvent = () => {
      setCalculatorOpen(true);
    };
    const openFromHash = () => {
      if (window.location.hash === "#calculator") {
        setCalculatorOpen(true);
      }
    };
    openFromHash();
    window.addEventListener("aldergate:open-calculator", openFromEvent);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.removeEventListener("aldergate:open-calculator", openFromEvent);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  return (
    <section
      id="who-we-help"
      className="bg-canvas pt-24 pb-10 text-ink sm:pt-32 sm:pb-14"
      aria-labelledby="who-we-help-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Centered section heading matching Bridgeway */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-ink">
            Who We Help
          </p>
          <h2
            id="who-we-help-heading"
            className="mt-4 text-balance text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.16] font-normal tracking-[-0.025em] text-ink"
          >
            We work with businesses that value{" "}
            <span className="font-serif text-[1.1em] font-normal italic text-ink">
              clarity, structure, and long-term stability.
            </span>
          </h2>
        </div>

        {/* 4 crisp horizontal rows: photo left + title/description right */}
        <div className="mt-14 space-y-2 sm:mt-20">
          {WHO_WE_HELP_ROWS.map((row) => (
            <ClientRow key={row.id} row={row} />
          ))}
        </div>

        {/* Bridgeway deep dark emerald geometric woven-chevron banner */}
        <div
          id="calculator"
          className="aldergate-chevron-banner relative mt-12 overflow-hidden px-6 py-18 text-alabaster sm:mt-16 sm:px-12 sm:py-24 lg:px-16"
        >
          {/* Subtle readability vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,17,13,0.28) 0%, rgba(6,17,13,0.72) 56%, rgba(6,17,13,0.82) 100%)",
            }}
          />

          <div className="relative z-10 grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-6" aria-hidden="true" />
            <div className="md:col-span-6">
              <p className="max-w-md text-[clamp(1.55rem,2.7vw,2.2rem)] leading-[1.2] font-normal tracking-[-0.02em] text-alabaster">
                See how we support businesses at every{" "}
                <span className="font-serif text-[1.1em] font-normal italic text-alabaster">
                  stage of development.
                </span>
              </p>

              <button
                type="button"
                onClick={() => setCalculatorOpen((prev) => !prev)}
                aria-expanded={calculatorOpen}
                aria-controls="tax-estimator-sheet"
                className="group mt-6 inline-flex items-center gap-2.5 text-[12.5px] font-medium tracking-[0.02em] text-alabaster/90 transition-colors hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
              >
                <Calculator className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>
                  {calculatorOpen
                    ? "Hide Tax & Entity Savings Estimator"
                    : "Open Tax & Entity Savings Estimator"}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    calculatorOpen ? "rotate-90" : "group-hover:translate-x-1"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Architectural Tax & Entity Savings Estimator Sheet */}
        <AnimatePresence initial={false}>
          {calculatorOpen ? (
            <motion.div
              id="tax-estimator-sheet"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden border-x border-b border-line bg-pure"
            >
              <div className="flex items-center justify-between border-b border-line bg-canvas px-6 py-3.5 sm:px-8">
                <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-forest-accent">
                  Interactive Sheet · Tax &amp; Entity Savings Estimator
                </span>
                <button
                  type="button"
                  onClick={() => setCalculatorOpen(false)}
                  aria-label="Close tax estimator"
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted-ink transition-colors hover:text-ink"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <TaxCalculator embedded />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
