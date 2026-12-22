"use client";

import { motion } from "motion/react";
import { Clock3, PhoneCall } from "lucide-react";
import { Rise } from "@/components/ledger/rise";
import { Pill, PillButton, wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";

const settle = { type: "spring", duration: 1.5, bounce: 0.15 } as const;

export function LedgerCallback() {
  return (
    <section aria-labelledby="callback-title" className="overflow-x-clip pb-24 text-center md:pb-[150px]">
      <div className={wrap}>
        <Rise>
          <Pill>Not sure yet</Pill>
          <h2 id="callback-title" className="mx-auto mt-3 max-w-[10em] font-ledger text-[clamp(34px,2.95vw,42px)] leading-[1.2] font-medium tracking-[-0.05em]">Talk to Elena before <br />you decide anything</h2>
        </Rise>

        <div className="mx-auto mt-10 flex max-w-[700px] flex-col items-center md:mt-[60px] md:flex-row md:justify-center">
          <motion.img
            src={MEDIA.AVATAR_2}
            alt="Elena Marsh, founder"
            loading="lazy"
            initial={{ opacity: 0, rotate: 4, x: 60 }}
            whileInView={{ opacity: 1, rotate: -3, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={settle}
            className="aspect-[0.8] w-full max-w-[360px] rounded-[10px] object-cover"
          />
          <motion.div
            initial={{ opacity: 0, rotate: -5, x: -60 }}
            whileInView={{ opacity: 1, rotate: 3, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...settle, delay: 0.15 }}
            className="relative -mt-6 flex w-full max-w-[400px] flex-col items-center gap-11 rounded-[10px] bg-white px-6 py-10 md:mt-6 md:-ml-14"
          >
            <div>
              <p className="font-ledger text-[24px] leading-tight tracking-[-0.04em]">Ask Elena to call you</p>
              <p className="mt-1.5 text-[15px] text-lh-muted">A quick 15 minute chat, free of charge.</p>
            </div>
            <PhoneCall aria-hidden="true" strokeWidth={1.2} className="size-14 text-lh-green" />
            <PillButton href="/contact">Request a callback</PillButton>
            <p className="flex items-center gap-2 text-[14px] text-lh-muted">
              <Clock3 aria-hidden="true" className="size-4" strokeWidth={1.5} />
              We call back within one business day.
            </p>
          </motion.div>
        </div>

        <Rise delay={0.2} className="mx-auto mt-14 max-w-[720px] md:mt-[70px]">
          <blockquote className="font-ledger text-[clamp(20px,1.7vw,24px)] leading-[1.25] tracking-[-0.04em] text-balance">
            Every set of books arrives in a different state, and most people are a bit embarrassed about theirs. I would
            rather look at it with you and tell you plainly what it needs, even if that turns out not to be us.
          </blockquote>
          <p className="mt-8 font-ledger text-[20px] tracking-[-0.03em]">Elena Marsh, CPA</p>
          <p className="mt-1 text-[15px] text-lh-muted">Founder</p>
        </Rise>
      </div>
    </section>
  );
}
