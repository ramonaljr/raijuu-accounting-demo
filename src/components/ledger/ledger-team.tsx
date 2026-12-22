"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { LH_EASE, Rise } from "@/components/ledger/rise";
import { Pill, h2, wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";
import { TEAM, mailFor } from "@/lib/ledger-data";

type Person = (typeof TEAM)[number];

export function Portrait({ person, className = "" }: { person: Person; className?: string }) {
  return (
    <span className={`block overflow-hidden rounded-[8px] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={person.image}
        alt={person.name}
        loading="lazy"
        style={{ objectPosition: person.focus, scale: person.zoom, transformOrigin: person.focus }}
        className="size-full object-cover"
      />
    </span>
  );
}


function TeamSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const reduced = useSafeReducedMotion();
  const [[at, way], setAt] = useState<[number, number]>([0, 1]);
  const [auto, setAuto] = useState(true);
  const [held, setHeld] = useState(false);
  const person = TEAM[at];

  const go = (step: number) => setAt(([n]) => [(n + step + TEAM.length) % TEAM.length, step]);

  useEffect(() => {
    if (!auto || held || !seen || reduced) return;
    const t = setTimeout(() => go(1), 5000);
    return () => clearTimeout(t);
  }, [auto, held, seen, reduced, at]);

  const arrow = "grid size-9 place-items-center rounded-full transition-colors duration-450 ease-lh hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-lh-lime";

  return (
    <div
      ref={ref}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="flex h-full min-h-[600px] flex-col overflow-hidden p-6 md:p-[50px]"
    >
      <div className="flex items-center justify-between text-[15px]">
        <p className="text-white/80">Meet the team</p>
        <div className="flex items-center gap-1.5">
          <button type="button" aria-label="Previous person" className={arrow} onClick={() => { setAuto(false); go(-1); }}>
            <ArrowLeft className="size-[18px]" strokeWidth={1.5} />
          </button>
          <p aria-live={auto ? "off" : "polite"}>
            <span className="sr-only">{person.name}, </span>
            <span className="text-lh-lime">0{at + 1}</span> / 0{TEAM.length}
          </p>
          <button type="button" aria-label="Next person" className={arrow} onClick={() => { setAuto(false); go(1); }}>
            <ArrowRight className="size-[18px]" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div className="relative mt-8 flex-1">
        <AnimatePresence initial={false} custom={way}>
          <motion.div
            key={at}
            custom={way}
            variants={{
              from: (w: number) => (reduced ? { opacity: 0 } : { x: w * 480, scale: 0.8, opacity: 0 }),
              here: { x: 0, scale: 1, opacity: 1 },
              gone: (w: number) => (reduced ? { opacity: 0 } : { x: w * -480, scale: 0.8, opacity: 0 }),
            }}
            initial="from"
            animate="here"
            exit="gone"
            transition={{ duration: reduced ? 0 : 0.45, ease: LH_EASE }}
            className="absolute inset-0 flex flex-col items-center justify-between text-center"
          >
            <div className="flex w-full flex-col items-center">
              <Portrait person={person} className="aspect-square w-full max-w-[300px]" />
              <p className="mt-6 font-ledger text-[clamp(26px,2.2vw,32px)] leading-tight font-medium tracking-[-0.04em]">{person.name}</p>
              <p className="mt-1.5 text-[15px] text-white/80">{person.role}</p>
            </div>
            <p className="font-ledger text-[17px] tracking-[-0.02em] break-all">{mailFor(person)}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function LedgerTeam() {
  return (
    <section id="team" className="scroll-mt-20 pb-24 md:pb-[150px]">
      <div className={`${wrap} grid gap-4 lg:grid-cols-[1.53fr_1fr] lg:gap-[30px]`}>
        <Rise className="relative isolate flex min-h-[460px] flex-col justify-between overflow-hidden rounded-[10px] p-6 text-white md:min-h-[700px] md:p-[50px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MEDIA.PARTNER_TABLE} alt="The team around a meeting table" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(14_18_9/.6),transparent_50%,rgb(14_18_9/.7))]" />
          <div>
            <Pill>The practice</Pill>
            <h2 className={`${h2} mt-3 max-w-[8.5em]`}>Four people. You will know all of them</h2>
          </div>
          <p className="max-w-[21em] font-ledger text-[20px] leading-[1.25] tracking-[-0.03em] md:self-end md:text-right">
            Every client gets one named contact and a second person who knows the file, so vacations are never a problem.
          </p>
        </Rise>
        <Rise delay={0.2} className="rounded-[10px] bg-lh-green text-white">
          <TeamSlider />
        </Rise>
      </div>
    </section>
  );
}
