"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { LENS_PILLARS } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const HEADING = "Your numbers, looked after by people who know your name.";
const COUNT = LENS_PILLARS.length;

export function AuthorityLens() {
  const prefersReducedMotion = useSafeReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveIndex(Math.min(COUNT - 1, Math.max(0, Math.floor(latest * COUNT))));
  });

  // The wedge gains a quarter turn with every slide: 90, 180, 270, 360.
  const sweep = useSpring(0, { stiffness: 70, damping: 20 });
  useEffect(() => {
    sweep.set(((activeIndex + 1) / COUNT) * 360);
  }, [activeIndex, sweep]);
  const wedge = useMotionTemplate`conic-gradient(from 0deg, rgba(63,158,124,0.72) 0deg, rgba(47,132,103,0.72) ${sweep}deg, transparent ${sweep}deg)`;

  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const activePillar = LENS_PILLARS[activeIndex] ?? LENS_PILLARS[0];

  function jumpToPillar(idx: number) {
    const el = stageRef.current;
    if (!el) return;
    const docTop = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: docTop + scrollable * ((idx + 0.5) / COUNT),
      behavior: "smooth",
    });
  }

  return (
    <section
      id="authority"
      className="relative bg-obsidian text-alabaster"
      aria-labelledby="authority-heading"
    >
      <h2 id="authority-heading" className="sr-only">
        {HEADING}
      </h2>

      {!prefersReducedMotion ? (
        <div ref={stageRef} className="relative h-[340svh] lg:h-[420svh]">
          <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
            {/* One photo per slide, stacked and cross-faded */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{ scale: photoScale }}
            >
              {LENS_PILLARS.map((pillar, idx) => (
                <img
                  key={pillar.id}
                  src={pillar.image}
                  alt=""
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
                    idx === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,17,13,0.72)_0%,rgba(6,17,13,0.5)_45%,rgba(6,17,13,0.74)_100%)]" />
            </motion.div>

            <p
              aria-hidden="true"
              className="absolute top-24 left-1/2 lg:top-28 z-20 w-[17rem] text-[18px] leading-[1.25] font-light tracking-[-0.02em] max-lg:-translate-x-1/2 max-lg:text-center lg:w-[20rem] lg:text-[23px]"
            >
              {HEADING}
            </p>

            <div className="absolute top-1/2 left-3 z-30 flex -translate-y-1/2 flex-col items-center gap-1 lg:left-8">
              {LENS_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  aria-current={idx === activeIndex ? "step" : undefined}
                  aria-label={`Show: ${pillar.title}`}
                  onClick={() => jumpToPillar(idx)}
                  className="flex h-7 w-7 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "h-2.5 w-2.5 bg-alabaster"
                        : "h-1.5 w-1.5 bg-alabaster/45"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Growing wedge over a faint full disc */}
            <div className="relative z-10 flex aspect-square w-[min(82vw,68svh)] items-center justify-center lg:w-[min(42vw,58svh)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-emerald-lens/25"
              />
              <motion.div
                aria-hidden="true"
                data-wedge
                className="absolute inset-0 rounded-full"
                style={{ backgroundImage: wedge }}
              />
              <AnimatePresence mode="wait">
                <motion.h3
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="relative max-w-[11ch] text-center text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.02] font-light tracking-[-0.04em] text-balance"
                >
                  {activePillar.title}
                </motion.h3>
              </AnimatePresence>
            </div>

            <div className="absolute bottom-24 left-1/2 z-20 w-[17rem] max-lg:-translate-x-1/2 max-lg:text-center lg:bottom-20 lg:w-[19rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePillar.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="text-[14px] leading-relaxed text-alabaster/85"
                >
                  {activePillar.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p
            aria-hidden="true"
            className="mx-auto max-w-md text-center text-[28px] leading-[1.18] font-light tracking-[-0.02em] sm:text-[34px]"
          >
            {HEADING}
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {LENS_PILLARS.map((pillar) => (
              <article key={pillar.id}>
                <img
                  src={pillar.image}
                  alt=""
                  className="aspect-[16/10] w-full object-cover"
                />
                <h3 className="mt-4 text-[24px] leading-[1.15] font-light tracking-[-0.02em]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-alabaster/80">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Slanted edge that levels out as the next section arrives */}
      <SlantedEdge still={prefersReducedMotion} />
    </section>
  );
}

function SlantedEdge({ still }: { still: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end 0.35"],
  });
  const left = useTransform(scrollYProgress, [0, 1], [92, 0]);
  const clipPath = useMotionTemplate`polygon(0 ${left}%, 100% 0, 100% 100%, 0 100%)`;
  if (still) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-[14vw] max-h-52"
    >
      <motion.div className="h-full w-full bg-canvas" style={{ clipPath }} />
    </div>
  );
}
