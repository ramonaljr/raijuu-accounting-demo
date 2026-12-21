"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { BRAND, MEDIA } from "@/lib/aldergate-data";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

export function HeroAdvisory() {
  const prefersReducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.11]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.85], [0.55, 0.1]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip overflow-y-clip bg-obsidian pt-24 pb-24 text-alabaster sm:pt-28 sm:pb-24"
    >
      {/* Plane 0: Architectural photography with pine-obsidian atmospheric grade */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={
          prefersReducedMotion
            ? undefined
            : { y: bgY, scale: bgScale }
        }
      >
        <img
          src={MEDIA.HERO_ARCHITECTURE}
          alt=""
          className="h-full w-full object-cover object-center opacity-55 saturate-[0.58] contrast-[1.08]"
        />
        {/* Deep Bridgeway pine-obsidian atmospheric scrims */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,17,13,0.88) 0%, rgba(10,28,21,0.68) 42%, rgba(6,17,13,0.84) 78%, rgba(6,17,13,0.98) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 54% at 50% 48%, rgba(31,99,77,0.34) 0%, rgba(6,17,13,0.18) 54%, rgba(6,17,13,0.72) 100%)",
          }}
        />
      </motion.div>

      {/* Architectural hairline grid overlay */}
      <div
        aria-hidden="true"
        className="aldergate-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Plane 1: Subtle geometric architectural circle echoing Bridgeway's lens */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(86vw,700px)] w-[min(86vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage/18"
        style={
          prefersReducedMotion
            ? { opacity: 0.35 }
            : { scale: ringScale, opacity: ringOpacity }
        }
      >
        <div className="absolute inset-10 rounded-full border border-white/8" />
        <div className="absolute inset-24 hidden rounded-full border border-sage/10 sm:block" />
      </motion.div>

      {/* Top-center positioning note */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 mx-auto max-w-xl px-5 text-center sm:px-8"
      >
        <p className="font-mono text-[11px] leading-relaxed tracking-[0.12em] uppercase text-sage/90 sm:text-[12px]">
          We help businesses navigate taxes, accounting, and compliance with confidence
        </p>
      </motion.div>

      {/* Plane 2: Centered monumental display headline + magnetic outlined CTA */}
      <motion.div
        className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center px-5 py-8 text-center sm:px-8 sm:py-10"
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
      >
        <motion.h1
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 20, filter: "blur(8px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
          }
          className="text-balance text-[clamp(2.55rem,6.4vw,5.4rem)] leading-[1.03] font-medium tracking-[-0.025em] text-alabaster"
        >
          Tax, Accounting &amp; Advisory
          <span className="mt-1 block font-serif text-[1.12em] leading-[0.98] font-normal italic tracking-[-0.01em] text-sage">
            for Growing Businesses
          </span>
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-muted-inverse sm:text-[17px]"
        >
          Partner-led entity structuring, Day-5 accrual closes, and fractional CFO clarity for operators, venture-backed founders, and family offices.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
        >
          <ScrollcraftMagnet strength={0.22} maxOffset={9}>
            <Link
              href="/funnel"
              className="group inline-flex items-center justify-center gap-3 border border-alabaster/75 bg-obsidian/35 px-8 py-4 text-[13px] font-medium tracking-[0.12em] uppercase text-alabaster backdrop-blur-xs transition-colors duration-250 hover:border-alabaster hover:bg-alabaster hover:text-obsidian"
            >
              Schedule a Call
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </ScrollcraftMagnet>

          <a
            href="#calculator"
            className="border-b border-sage/45 pb-1 text-[13px] font-medium tracking-[0.06em] text-sage transition-colors hover:border-alabaster hover:text-alabaster"
          >
            Estimate Tax Savings
          </a>
        </motion.div>
      </motion.div>

      {/* Quiet bottom institutional trust strip (no scroll arrow or bouncing mouse) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.8, delay: 0.55 }
        }
        className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8"
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/12 pt-5 sm:grid-cols-4">
          {BRAND.stats.map((stat) => (
            <div key={stat.label} className="text-left sm:text-center">
              <p className="font-mono text-[18px] font-medium tabular-nums tracking-[-0.02em] text-alabaster sm:text-[21px]">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-muted-inverse">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
