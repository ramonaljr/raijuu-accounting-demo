"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Star } from "lucide-react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { QuietFilm } from "@/components/ledger/quiet-film";
import { LH_EASE, Rise } from "@/components/ledger/rise";
import { wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";
import { QUOTES } from "@/lib/ledger-data";

const HOLD = 5000;

export function LedgerReviews() {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const reduced = useSafeReducedMotion();
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const running = auto && seen && !reduced;
  const q = QUOTES[at];

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setAt((n) => (n + 1) % QUOTES.length), HOLD);
    return () => clearTimeout(t);
  }, [running, at]);

  return (
    <section
      ref={ref}
      aria-label="What clients say"
      className="relative isolate flex min-h-[760px] flex-col overflow-hidden bg-lh-night text-white md:min-h-[900px]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <QuietFilm src={MEDIA.PROCESS_VIDEO} poster={MEDIA.PROCESS_POSTER} className="size-full scale-110 object-cover blur-[5px]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_18_9/.35),rgb(14_18_9/.5)_45%,rgb(14_18_9/.95))]" />
      </div>
      <div className={`${wrap} flex flex-1 flex-col justify-between gap-16 py-8 md:pt-[50px] md:pb-[60px]`}>
        <Rise className="w-[220px] rounded-[10px] bg-white/12 px-6 py-8 text-center backdrop-blur-xl">
          <p className="font-ledger text-[clamp(64px,7vw,100px)] leading-none tracking-[-0.06em] text-lh-lime">4.9</p>
          <p className="mt-3 flex justify-center gap-1 text-lh-lime" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((n) => <Star key={n} className="size-4 fill-current" />)}
          </p>
          <p className="mt-3 text-[15px]">Sample reviews</p>
        </Rise>

        <Rise delay={0.2} className="md:ml-[49%] md:max-w-[620px]">
          <div className="flex min-h-[290px] items-end md:min-h-[300px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={at}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.45, ease: LH_EASE }}
              >
                <blockquote className="font-ledger font-medium text-[clamp(28px,2.95vw,44px)] leading-[1.18] tracking-[-0.04em] text-balance">
                  &ldquo;{q.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-9">
                  <span className="font-ledger text-[20px] tracking-[-0.02em]">{q.name}</span>
                  <span className="mt-1 block text-[15px] text-white/75">{q.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-5 flex items-center">
            {QUOTES.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setAuto(false);
                  setAt(i);
                }}
                aria-label={`Read the review from ${item.name}`}
                aria-current={i === at}
                className="py-3 pr-3.5 focus-visible:outline-2 focus-visible:outline-lh-lime"
              >
                <span className={`block h-[3px] overflow-hidden rounded-full bg-white/35 transition-[width] duration-500 ${i === at ? "w-14" : "w-7"}`}>
                  {i === at ? (
                    <motion.span
                      key={`${at}-${running}`}
                      initial={{ scaleX: running ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: running ? HOLD / 1000 : 0, ease: "linear" }}
                      className="block h-full origin-left bg-white"
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
        </Rise>
      </div>
    </section>
  );
}
