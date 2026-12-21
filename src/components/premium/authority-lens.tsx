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

  const lensScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.03, 0.96]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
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
      {/* Desktop pinned circular emerald lens (disabled under reduced motion) */}
      {!prefersReducedMotion ? (
        <div
          ref={stageRef}
          className="relative hidden lg:block lg:h-[220svh]"
        >
          <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
            {/* Monochrome boardroom background */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ scale: bgScale }}
            >
              <img
                src={MEDIA.BOARDROOM_TEAM}
                alt=""
                className="h-full w-full object-cover object-center opacity-50 grayscale contrast-[1.08]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,17,13,0.72) 0%, rgba(6,17,13,0.44) 48%, rgba(6,17,13,0.8) 100%)",
                }}
              />
            </motion.div>

            {/* Section heading anchored quietly at top-left so H2 stays single & unique */}
            <div className="pointer-events-none absolute top-24 left-10 z-20 max-w-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage">
                Advisory Standard
              </p>
              <h2
                id="authority-heading"
                className="mt-2 font-serif text-[32px] leading-[1.08] font-normal text-alabaster"
              >
                Built for precision across every filing.
              </h2>
            </div>

            {/* Left vertical progress dots */}
            <div
              className="absolute top-1/2 left-10 z-30 flex -translate-y-1/2 flex-col gap-5"
              aria-label="Advisory pillar progress"
            >
              {LENS_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => jumpToPillar(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className="group flex items-center gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
                  >
                    <span
                      className={`block w-[3px] rounded-full transition-all duration-300 ${
                        isActive
                          ? "h-9 bg-sage"
                          : "h-4 bg-white/30 group-hover:bg-white/60"
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        isActive
                          ? "text-alabaster"
                          : "text-white/45 group-hover:text-white/75"
                      }`}
                    >
                      {pillar.index} · {pillar.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bridgeway signature translucent circular pine-emerald lens */}
            <motion.div
              style={{ scale: lensScale }}
              className="relative z-20 flex aspect-square w-[min(56vw,540px)] flex-col items-center justify-center rounded-full border border-sage/30 px-12 text-center shadow-[0_32px_90px_rgba(6,17,13,0.55),inset_0_0_84px_rgba(6,17,13,0.42)] backdrop-blur-[7px]"
            >
              {/* Translucent pine-emerald glass fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 38% 32%, rgba(31,99,77,0.82) 0%, rgba(20,57,44,0.78) 62%, rgba(6,17,13,0.86) 100%)",
                }}
              />

              {/* Rotating calibrated hairline reticle */}
              <motion.div
                aria-hidden="true"
                style={{ rotate: ringRotate }}
                className="pointer-events-none absolute -inset-5 rounded-full border border-dashed border-sage/28"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-white/10"
              />

              <div className="relative z-10 w-full max-w-[360px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
                      {activePillar.index} / 03
                    </p>
                    <h3 className="mt-4 font-serif text-[40px] leading-[1.05] font-normal text-alabaster">
                      {activePillar.title}
                    </h3>
                    <p className="mt-5 text-[15px] leading-relaxed text-alabaster/85">
                      {activePillar.description}
                    </p>
                    <div className="mt-7 border-t border-white/15 pt-4">
                      <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-sage">
                        {activePillar.metric}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right quiet partner marker */}
            <div className="pointer-events-none absolute right-10 bottom-10 z-20 hidden text-right xl:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Big Four Pedigree · Independent Counsel
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile stacked fallback (and full desktop fallback when prefers-reduced-motion is active) */}
      <div
        className={`relative overflow-hidden py-18 sm:py-22 ${
          prefersReducedMotion ? "block" : "block lg:hidden"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={MEDIA.BOARDROOM_TEAM}
            alt=""
            className="h-full w-full object-cover opacity-24 grayscale"
          />
          <div className="absolute inset-0 bg-obsidian/86" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage">
            Advisory Standard
          </p>
          {/* Only render H2 here when desktop pinned stage is unmounted (reduced motion) so DOM stays free of duplicate H2s */}
          {prefersReducedMotion ? (
            <h2
              id="authority-heading"
              className="mt-2 font-serif text-[36px] leading-[1.08] text-alabaster sm:text-[42px]"
            >
              Built for precision across every filing.
            </h2>
          ) : (
            <p className="mt-2 font-serif text-[34px] leading-[1.08] text-alabaster sm:text-[40px]">
              Built for precision across every filing.
            </p>
          )}

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LENS_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="flex flex-col justify-between border border-sage/22 bg-forest/38 p-6 backdrop-blur-xs"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sage/40 bg-emerald-lens/65 font-mono text-[11px] text-alabaster">
                      {pillar.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage">
                      {pillar.shortLabel}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-[28px] leading-[1.1] text-alabaster">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-alabaster/80">
                    {pillar.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/12 pt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-sage">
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
