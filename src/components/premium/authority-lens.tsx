"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { LENS_PILLARS, MEDIA } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

export function AuthorityLens() {
  const prefersReducedMotion = useSafeReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.34) {
      setActiveIndex(0);
    } else if (latest < 0.68) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  const lensScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.03, 0.96]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const activePillar = LENS_PILLARS[activeIndex] ?? LENS_PILLARS[0];

  function jumpToPillar(idx: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = idx === 0 ? 0.1 : idx === 1 ? 0.5 : 0.88;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      id="authority"
      className="relative bg-obsidian text-alabaster"
      aria-labelledby="authority-heading"
    >
      {/* Desktop pinned circular emerald lens matching Bridgeway */}
      {!prefersReducedMotion ? (
        <div
          ref={stageRef}
          className="relative hidden lg:block lg:h-[220svh]"
        >
          <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden pt-20 pb-12">
            {/* Monochrome boardroom background */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{ scale: bgScale }}
            >
              <img
                src={MEDIA.BOARDROOM_TEAM}
                alt=""
                className="h-full w-full object-cover object-center opacity-58 grayscale contrast-[1.06]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,17,13,0.58) 0%, rgba(6,17,13,0.34) 48%, rgba(6,17,13,0.72) 100%)",
                }}
              />
            </motion.div>

            {/* Top-center positioning heading (single unique H2 on desktop) */}
            <div className="pointer-events-none absolute top-22 left-1/2 z-20 w-full max-w-md -translate-x-1/2 px-6 text-center">
              <h2
                id="authority-heading"
                className="text-[22px] leading-[1.22] font-normal tracking-[-0.015em] text-alabaster sm:text-[25px]"
              >
                A reliable partner for your financial matters.
              </h2>
            </div>

            {/* Left vertical 3-dot progress track */}
            <div
              className="absolute top-1/2 left-8 z-30 flex -translate-y-1/2 flex-col items-center gap-3"
              role="tablist"
              aria-label="Institutional standards"
            >
              {LENS_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${pillar.index} ${pillar.title}`}
                    onClick={() => jumpToPillar(idx)}
                    className="flex h-6 w-6 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        isActive
                          ? "h-2.5 w-2.5 bg-alabaster"
                          : "h-1.5 w-1.5 bg-alabaster/40 hover:bg-alabaster/75"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Bridgeway signature centered translucent pine-emerald glass lens circle */}
            <motion.div
              style={{ scale: lensScale }}
              className="relative z-20 mt-10 flex aspect-square w-[min(46vw,480px)] flex-col items-center justify-center rounded-full px-12 text-center backdrop-blur-[2px] xl:w-[min(48vw,520px)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 46% 36%, rgba(44,122,95,0.62) 0%, rgba(28,89,68,0.58) 54%, rgba(16,52,40,0.68) 100%)",
                  boxShadow: "inset 0 0 80px rgba(6,17,13,0.22)",
                }}
              />

              <div className="relative z-10 w-full max-w-[380px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-[36px] leading-[1.1] font-normal tracking-[-0.02em] text-alabaster xl:text-[42px]">
                      {activePillar.title}
                    </h3>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom caption anchored inside the emerald circle matching Bridgeway */}
              <div className="absolute right-12 bottom-12 left-12 z-10 mx-auto max-w-[260px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-[9.5px] leading-relaxed tracking-[0.12em] uppercase text-alabaster/78"
                  >
                    {activePillar.description}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      ) : null}

      {/* Mobile stacked fallback (and desktop fallback under reduced motion — zero duplicate H2s) */}
      <div
        className={`relative overflow-hidden py-20 sm:py-24 ${
          prefersReducedMotion ? "block" : "block lg:hidden"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={MEDIA.BOARDROOM_TEAM}
            alt=""
            className="h-full w-full object-cover opacity-28 grayscale"
          />
          <div className="absolute inset-0 bg-obsidian/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-md text-center">
            {prefersReducedMotion ? (
              <h2
                id="authority-heading"
                className="text-[28px] leading-[1.18] font-normal tracking-[-0.02em] text-alabaster sm:text-[34px]"
              >
                A reliable partner for your financial matters.
              </h2>
            ) : (
              <p className="text-[28px] leading-[1.18] font-normal tracking-[-0.02em] text-alabaster sm:text-[34px]">
                A reliable partner for your financial matters.
              </p>
            )}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {LENS_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="flex flex-col justify-between border border-sage/25 bg-emerald-lens/35 p-6 backdrop-blur-xs"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-sage">
                    {pillar.index} / 03
                  </span>
                  <h3 className="mt-4 text-[24px] leading-[1.15] font-normal tracking-[-0.015em] text-alabaster">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-alabaster/80">
                    {pillar.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/14 pt-3 font-mono text-[10px] tracking-[0.12em] uppercase text-sage">
                  {pillar.metric}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
