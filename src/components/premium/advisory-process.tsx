"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { APPROACH_STEPS, type ApproachStep } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

function ApproachRow({ step }: { step: ApproachStep }) {
  const prefersReducedMotion = useSafeReducedMotion();
  const rowRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (step.mediaType !== "video" || prefersReducedMotion) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, [step.mediaType, prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.03]);

  return (
    <div
      ref={rowRef}
      className="grid gap-8 border-t border-line/70 py-14 first:border-t-0 first:pt-6 lg:grid-cols-12 lg:gap-12 lg:py-20"
    >
      {/* Left column: sticky editorial index, title & bottom-anchored narrative */}
      <div className="lg:col-span-6">
        <div className="flex flex-col justify-between gap-10 lg:sticky lg:top-28 lg:min-h-[380px] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted-ink/75">
              {step.step}
            </p>
            <h3 className="mt-2 max-w-xs text-[clamp(1.75rem,2.7vw,2.4rem)] leading-[1.14] font-normal tracking-[-0.02em] text-ink">
              {step.title}
            </h3>
          </div>

          <p className="max-w-md text-[13px] leading-[1.68] text-muted-ink">
            {step.description}
          </p>
        </div>
      </div>

      {/* Right column: real looping video (Step 01) or crisp sticky editorial photo */}
      <div className="lg:col-span-6">
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-obsidian/10">
          {step.mediaType === "video" ? (
            prefersReducedMotion ? (
              <img
                src={step.posterSrc ?? step.mediaSrc}
                alt={step.mediaAlt}
                className="h-full w-full object-cover object-center contrast-[1.03] saturate-[0.88]"
              />
            ) : (
              <motion.video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster={step.posterSrc}
                src={step.mediaSrc}
                aria-label={step.mediaAlt}
                style={{ scale: mediaScale }}
                className="h-full w-full object-cover object-center contrast-[1.04] saturate-[0.88] will-change-transform"
              />
            )
          ) : (
            <motion.img
              src={step.mediaSrc}
              alt={step.mediaAlt}
              style={prefersReducedMotion ? undefined : { scale: mediaScale }}
              className="h-full w-full object-cover object-center contrast-[1.03] saturate-[0.84] will-change-transform"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function AdvisoryProcess() {
  return (
    <section
      id="approach"
      className="bg-surface text-ink"
      aria-labelledby="approach-heading"
    >
      {/* Subtle embossed cool-mist architectural chevron header band matching Bridgeway */}
      <div className="aldergate-mist-chevrons relative h-28 w-full overflow-hidden sm:h-36" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(228,231,230,0.08) 0%, rgba(228,231,230,0.85) 85%, #e4e7e6 100%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pt-4 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <h2
          id="approach-heading"
          className="max-w-md text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-normal tracking-[-0.025em] text-ink"
        >
          A clear, structured{" "}
          <span className="block font-serif text-[1.12em] font-normal italic text-ink">
            approach
          </span>
        </h2>

        {/* Vertical sticky 3-step split — zero horizontal pan rail */}
        <div className="mt-14 sm:mt-20">
          {APPROACH_STEPS.map((step) => (
            <ApproachRow key={step.step} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
