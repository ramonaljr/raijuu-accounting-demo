"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Rise } from "@/components/ledger/rise";
import { PillButton, h2, wrap } from "@/components/ledger/ui";
import { STEPS } from "@/lib/ledger-data";

/** Four cards. The line fills as you scroll and the card it reaches turns green. */
export function LedgerSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.65"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setReached(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
  });

  return (
    <section id="approach" className="scroll-mt-20 pb-24 md:pb-[150px]">
      <div className={wrap}>
        <Rise><h2 className={`${h2} text-center`}>From call to clean books</h2></Rise>
        <div ref={ref} className="mt-10 md:mt-[60px]">
          <div aria-hidden="true" className="mb-5 h-[3px] overflow-hidden rounded-full bg-lh-line max-lg:hidden">
            <motion.div style={{ scaleX: fill }} className="h-full origin-left bg-lh-green" />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {STEPS.map((s, i) => {
              const on = i === reached;
              return (
                <Rise
                  as="li"
                  key={s.title}
                  delay={0.2 + i * 0.1}
                  className={`flex min-h-[290px] flex-col justify-between rounded-[10px] p-6 transition-colors duration-700 ease-lh md:min-h-[480px] md:p-[30px] ${on ? "bg-lh-green text-white" : "bg-white"}`}
                >
                  <p className={`flex items-center gap-2 text-[15px] transition-colors duration-700 ${on ? "text-white/85" : "text-lh-muted"}`}>
                    <span aria-hidden="true" className="size-2 rounded-[2px] bg-lh-lime" />
                    {s.when}
                  </p>
                  <p aria-hidden="true" className={`text-center font-ledger text-[88px] leading-none tracking-[-0.06em] transition-colors duration-700 lg:text-[108px] ${on ? "text-lh-lime" : "text-[#dadada]"}`}>
                    0{i + 1}
                  </p>
                  <div>
                    <h3 className="font-ledger text-[clamp(26px,2.2vw,32px)] leading-[1.15] font-medium tracking-[-0.04em]">{s.title}</h3>
                    <p className={`mt-2 text-[15px] leading-[1.45] transition-colors duration-700 ${on ? "text-white/85" : "text-lh-muted"}`}>{s.text}</p>
                  </div>
                </Rise>
              );
            })}
          </ol>
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-x-8 gap-y-5 text-center md:mt-[55px] md:flex-row">
          <PillButton href="/funnel">Book a free 30 min call</PillButton>
          <p className="text-[15px] text-lh-muted">
            No commitment. Bring last month&apos;s bank statement and we will tell you what it would cost.
          </p>
        </div>
      </div>
    </section>
  );
}
