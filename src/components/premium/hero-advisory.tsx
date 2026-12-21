"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { MEDIA } from "@/lib/aldergate-data";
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
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.1]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip overflow-y-clip bg-obsidian pt-24 pb-24 text-alabaster sm:pt-28 sm:pb-24"
    >
      {/* Plane 0: Real misty architectural skyline looping video with deep pine-obsidian grade */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
      >
        {prefersReducedMotion ? (
          <img
            src={MEDIA.HERO_POSTER}
            alt=""
            className="h-full w-full object-cover object-center opacity-70 saturate-[0.45] contrast-[1.06]"
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={MEDIA.HERO_POSTER}
            src={MEDIA.HERO_VIDEO}
            className="h-full w-full object-cover object-center opacity-72 saturate-[0.45] contrast-[1.06]"
          />
        )}

        {/* Misty pine-obsidian atmospheric color wash matching Bridgeway */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,28,24,0.68) 0%, rgba(16,38,31,0.50) 40%, rgba(10,24,19,0.72) 76%, rgba(6,17,13,0.96) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(25,71,55,0.28) 0%, rgba(8,21,16,0.22) 55%, rgba(6,17,13,0.68) 100%)",
          }}
        />
      </motion.div>

      {/* Top spacer to vertically center hero copy cleanly below fixed chrome */}
      <div className="h-6 sm:h-10" aria-hidden="true" />

      {/* Plane 1: Centered monumental display headline + clean thin rectangular outlined CTA */}
      <motion.div
        className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center px-5 py-8 text-center sm:px-8"
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
      >
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
          }
          className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-alabaster/72 sm:text-[11px]"
        >
          Strategic Financial Advisory
        </motion.p>

        <motion.h1
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 18, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-4 text-balance text-[clamp(2.45rem,5.9vw,4.95rem)] leading-[1.06] font-normal tracking-[-0.025em] text-alabaster"
        >
          Tax, Accounting &amp; Advisory{" "}
          <span className="mt-1 block font-serif text-[1.12em] leading-[1.0] font-normal italic tracking-[-0.01em] text-alabaster">
            for Growing Businesses
          </span>
        </motion.h1>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-9"
        >
          <ScrollcraftMagnet strength={0.2} maxOffset={8}>
            <Link
              href="/funnel"
              className="inline-flex items-center justify-center border border-alabaster/65 bg-obsidian/22 px-7 py-3 text-[12.5px] font-medium tracking-[0.04em] text-alabaster backdrop-blur-[2px] transition-colors duration-250 hover:border-alabaster hover:bg-alabaster hover:text-obsidian"
            >
              Schedule a Call
            </Link>
          </ScrollcraftMagnet>
        </motion.div>
      </motion.div>

      {/* Quiet bottom institutional trust & scroll line cleared safely above DemoSwitcher */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.8, delay: 0.45 }
        }
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-12"
      >
        <div className="sm:ml-[48%] lg:ml-[50%]">
          <p className="max-w-xs text-[12.5px] leading-relaxed text-alabaster/76">
            Trusted by small and mid-sized businesses across multiple industries.
          </p>
          <a
            href="#services"
            className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-alabaster/70 transition-colors hover:text-alabaster"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
