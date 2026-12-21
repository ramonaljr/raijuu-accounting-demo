"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

function ClosingCard({ className = "" }: { className?: string }) {
  return (
    <article
      className={`flex flex-col justify-between border border-forest bg-forest p-8 text-alabaster ${className}`}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-sage">
            Resolution
          </span>
          <span className="font-mono text-[11px] text-white/55">05</span>
        </div>
        <h3 className="mt-8 font-serif text-[38px] leading-[1.06] font-normal text-alabaster">
          Audit-Ready in{" "}
          <span className="italic text-sage">14 Days</span>
        </h3>
        <p className="mt-4 text-[14.5px] leading-relaxed text-alabaster/82">
          We migrate chart of accounts, tie out prior-year balances, configure bank feeds, and hand you a signed annual tax roadmap inside two business weeks.
        </p>
      </div>

      <div className="mt-10 border-t border-white/15 pt-5">
        <Link
          href="/funnel"
          className="group inline-flex items-center gap-2.5 border border-alabaster/65 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-alabaster transition-colors hover:bg-alabaster hover:text-obsidian"
        >
          Start Diagnostic
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

export function AdvisoryProcess() {
  const prefersReducedMotion = useSafeReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxPan, setMaxPan] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxPan(overflow);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const panX = useTransform(scrollYProgress, [0.05, 0.95], [0, -maxPan]);
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      id="process"
      className="border-b border-line bg-surface text-ink"
      aria-labelledby="process-heading"
    >
      {/* Desktop pinned horizontal pan rail */}
      {!prefersReducedMotion ? (
        <div
          ref={stageRef}
          className="relative hidden lg:block lg:h-[235svh]"
        >
          <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16">
            <div className="mx-auto w-full max-w-7xl px-10">
              <div className="flex items-end justify-between gap-8 pb-10">
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
                    How We Work
                  </p>
                  <h2
                    id="process-heading"
                    className="mt-2 font-serif text-[48px] leading-[1.06] font-normal text-ink"
                  >
                    A calm cadence from audit to close
                  </h2>
                </div>
                <div className="w-64 shrink-0 pb-2">
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                    <span>01 Diagnostic</span>
                    <span>05 Ready</span>
                  </div>
                  <div className="mt-2 h-[2px] w-full bg-line">
                    <motion.div
                      aria-hidden="true"
                      style={{ scaleX: barScaleX }}
                      className="h-full origin-left bg-forest"
                    />
                  </div>
                </div>
              </div>

              <div ref={viewportRef} className="w-full overflow-hidden">
                <motion.div
                  ref={trackRef}
                  data-pan-track="true"
                  style={{ x: panX }}
                  className="flex flex-nowrap gap-6 pr-8 will-change-transform"
                >
                  {PROCESS_STEPS.map((item) => (
                    <article
                      key={item.step}
                      className="flex min-h-[390px] w-[390px] shrink-0 flex-col justify-between border border-line bg-pure p-8 xl:w-[420px]"
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-line-subtle pb-4">
                          <span className="font-serif text-[42px] leading-none text-forest-accent">
                            {item.step}
                          </span>
                          <span className="border border-line bg-canvas px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="mt-7 font-serif text-[32px] leading-[1.1] font-normal text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-[14.5px] leading-relaxed text-muted-ink">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-8 border-t border-line-subtle pt-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                          Deliverable
                        </p>
                        <p className="mt-1 text-[13.5px] font-semibold text-ink">
                          {item.deliverable}
                        </p>
                      </div>
                    </article>
                  ))}

                  <ClosingCard className="min-h-[390px] w-[400px] shrink-0 xl:w-[430px]" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile & reduced-motion responsive grid fallback */}
      <div
        className={`mx-auto max-w-7xl px-5 py-20 sm:px-8 ${
          prefersReducedMotion ? "block" : "block lg:hidden"
        }`}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-accent">
          How We Work
        </p>
        {prefersReducedMotion ? (
          <h2
            id="process-heading"
            className="mt-2 font-serif text-[38px] leading-[1.06] font-normal text-ink sm:text-[46px]"
          >
            A calm cadence from audit to close
          </h2>
        ) : (
          <p className="mt-2 font-serif text-[36px] leading-[1.08] font-normal text-ink sm:text-[42px]">
            A calm cadence from audit to close
          </p>
        )}

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="flex flex-col justify-between border border-line bg-pure p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-line-subtle pb-3">
                  <span className="font-serif text-[34px] leading-none text-forest-accent">
                    {item.step}
                  </span>
                  <span className="border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-[26px] leading-[1.12] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted-ink">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 border-t border-line-subtle pt-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  Deliverable
                </p>
                <p className="mt-1 text-[13px] font-semibold text-ink">
                  {item.deliverable}
                </p>
              </div>
            </article>
          ))}

          <ClosingCard className="sm:col-span-2 lg:col-span-2" />
        </div>
      </div>
    </section>
  );
}
