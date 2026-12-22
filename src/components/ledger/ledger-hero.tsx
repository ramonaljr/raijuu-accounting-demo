"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { Rise } from "@/components/ledger/rise";
import { Pill, PillButton, wrap } from "@/components/ledger/ui";
import { OFFICE } from "@/lib/ledger-media";
import { AUDIENCES } from "@/lib/ledger-data";

/** Three stacked cards that fan out into a list on hover, focus or tap. */
function AudienceStack() {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label="Who we work with"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={(e) => e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType !== "mouse" && setOpen(!open)}
      style={{ height: open ? 416 : 150 }}
      className="relative block w-full rounded-[10px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {AUDIENCES.map((card, i) => (
        <span
          key={card.title}
          style={{
            bottom: open ? i * 142 : 18 - i * 9,
            left: open ? 0 : i * 9,
            right: open ? 0 : i * 9,
            zIndex: 3 - i,
          }}
          className="absolute flex h-[132px] gap-4 rounded-[10px] bg-white p-1.5 text-lh-ink shadow-[0_1px_10px_rgb(14_18_9/0.1)] transition-[bottom,left,right] duration-450 ease-lh"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card.image} alt="" className="h-full w-[120px] rounded-[7px] object-cover" />
          <span className="flex flex-1 flex-col justify-between py-2 pr-3">
            <span className="flex justify-between font-ledger text-[20px] leading-6 tracking-[-0.04em]">
              {card.title}
              <span className="font-sans text-[12px] tracking-[0.15em] text-lh-muted">0{i + 1}</span>
            </span>
            <span className="text-[15px] leading-[1.4] text-lh-muted">{card.line}</span>
          </span>
        </span>
      ))}
    </button>
  );
}

export function LedgerHero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "12%"]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-14%"]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[720px] flex-col overflow-hidden text-white md:h-[max(111svh,820px)] md:max-h-[1180px]"
    >
      <motion.div aria-hidden="true" style={{ y: photoY }} className="absolute inset-0 -z-10 bg-[#2c2415]">
        <motion.img
          src={OFFICE.TWO_ADVISORS}
          alt=""
          fetchPriority="high"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="size-full object-cover object-[66%_30%] max-md:mt-[250px] max-md:h-[calc(100%-250px)] md:object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(14_18_9/.66),rgb(14_18_9/.32)_45%,transparent_72%)]" />
        <div className="absolute inset-x-0 top-[250px] h-40 bg-linear-to-b from-[#1e1a10] to-transparent md:hidden" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-lh-night/45 to-transparent" />
      </motion.div>

      <div className={`${wrap} flex flex-1 flex-col pt-[128px] md:pt-[clamp(150px,21svh,215px)]`}>
        <Rise now as="div" delay={0.1}>
          <Pill tone="glass">Accounting and tax, New York and Austin</Pill>
        </Rise>
        <Rise now as="h1" delay={0.2}
          className="mt-3 max-w-[9.6em] font-ledger text-[clamp(46px,5.85vw,88px)] leading-[1.1] font-medium tracking-[-0.05em]"
        >
          Keep your business <span className="text-lh-lime">financially</span> clear.
        </Rise>
        <Rise now as="div" delay={0.3} className="mt-7 md:mt-10">
          <PillButton href="/funnel" tone="white">Book a free 30 min call</PillButton>
        </Rise>
        <Rise now as="div" delay={0.4}
          className="hidden md:absolute md:block md:right-[30px] md:bottom-[max(25vw,26%)] md:w-[430px] xl:bottom-[max(21.5vw,24%)]"
        >
          <AudienceStack />
        </Rise>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-linear-to-t from-lh-page from-12% via-lh-page/55 via-45% to-transparent" />
      <motion.div aria-hidden="true" style={{ y: wordY }} className="pointer-events-none relative mt-14 md:absolute md:inset-x-0 md:bottom-[5%] md:mt-0">
        <motion.p
          initial={{ opacity: 0, y: "35%" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-ledger text-[23.4vw] leading-[1.02] font-medium tracking-[-0.055em] text-white"
        >
          Aldergate
        </motion.p>
      </motion.div>
    </section>
  );
}
