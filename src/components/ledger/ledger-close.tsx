"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { QuietFilm } from "@/components/ledger/quiet-film";
import { Rise } from "@/components/ledger/rise";
import { LedgerLogo, Pill, wrap } from "@/components/ledger/ui";
import { BRAND, MEDIA } from "@/lib/aldergate-data";
import { SERVICES } from "@/lib/ledger-data";
import { useHostBrand } from "@/lib/use-host-brand";

const TICKET = [
  ["Length", "30 minutes"],
  ["With", "Elena or Mark"],
  ["Where", "Phone or video"],
  ["Cost", "Free"],
] as const;

/** The lime "thirty minutes" band with its torn ticket. */
export function LedgerTicket() {
  return (
    <section aria-labelledby="ticket-title" className="overflow-x-clip bg-lh-lime py-20 md:py-[100px]">
      <div className={`${wrap} flex flex-col items-center justify-between gap-14 max-md:text-center md:flex-row md:items-start`}>
        <div>
          <Rise><Pill tone="green">Next step</Pill></Rise>
          <Rise delay={0.2}>
            <h2 id="ticket-title" className="mt-3 font-ledger text-[clamp(44px,5.4vw,82px)] leading-[1.1] font-medium tracking-[-0.05em]">
              Thirty minutes, <br />no sales pitch
            </h2>
            <p className="mt-7 max-w-[27em] text-[16px] text-balance leading-[1.5] text-lh-ink/80">
              Bring the question you have been avoiding. You will leave with a fixed price and a plain answer, whether or not you sign up.
            </p>
          </Rise>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 60, rotate: 4 }}
          whileInView={{ opacity: 1, y: 0, rotate: -4 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", duration: 1.5, bounce: 0.15, delay: 0.2 }}
          className="w-full max-w-[450px]"
        >
          <dl className="lh-torn bg-white px-6 pt-10 pb-5 md:px-8">
            {TICKET.map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-lh-line py-4 text-[15px]">
                <dt className="text-lh-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/funnel"
            className="group flex items-center justify-center gap-3 rounded-[8px] bg-lh-green py-3 text-[15px] font-medium text-white transition-colors duration-450 ease-lh hover:bg-lh-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-lh-green"
          >
            Book a first call
            <ArrowRight aria-hidden="true" className="size-[18px] -rotate-12 transition-[rotate,translate] duration-450 ease-lh group-hover:translate-x-1.5 group-hover:rotate-0" strokeWidth={1.75} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

const PRACTICE = [
  ["/about", "About us"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
  ["/contact", "Contact us"],
] as const;

export function LedgerFooter() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useSafeReducedMotion();
  const host = useHostBrand();
  const path = usePathname();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0.2, 1], [reduced ? "0%" : "45%", "0%"]);

  const head = "text-[12px] font-medium tracking-[0.15em] uppercase";
  const link = "text-[15px] text-white/80 aria-[current]:text-lh-lime transition-colors duration-450 ease-lh hover:text-lh-lime focus-visible:outline-2 focus-visible:outline-lh-lime";
  const col = "flex flex-col items-start gap-2.5 md:border-l md:border-white/15 md:pl-6";

  return (
    <footer ref={ref} className="relative isolate overflow-hidden bg-lh-night pt-20 text-white md:pt-[150px]">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <QuietFilm src={MEDIA.HERO_VIDEO} poster={MEDIA.HERO_POSTER} className="size-full scale-105 object-cover blur-[3px]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(32_43_18/.78),rgb(14_18_9/.95)_80%)]" />
      </div>
      <motion.p
        aria-hidden="true"
        style={{ y: wordY }}
        className="pointer-events-none absolute inset-x-0 bottom-[-0.5vw] -z-10 text-center font-ledger text-[24.5vw] leading-[0.95] font-semibold tracking-[-0.055em] whitespace-nowrap text-lh-lime max-md:bottom-[52px]"
      >
        Aldergate
      </motion.p>

      <div className={`${wrap} pb-[calc(17vw+60px)] md:pb-[8vw]`}>
        <div className="rounded-[10px] border border-white/12 bg-[rgb(40_50_32/.62)] p-6 backdrop-blur-[14px] md:p-[70px_70px_60px]">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.6fr_1fr_1fr_1.35fr]">
            <Rise className="col-span-2 md:col-span-1">
              <LedgerLogo mark="text-lh-lime" />
              <p className="mt-5 max-w-[21em] text-[15px] text-balance leading-[1.45] text-white/80">
                Accounting and tax for small businesses. {BRAND.offices[0].address}.
              </p>
            </Rise>
            <Rise delay={0.2} className={col}>
              <p className={head}>Services</p>
              {SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} aria-current={path === `/services/${s.slug}` ? "page" : undefined} className={link}>{s.title}</Link>)}
            </Rise>
            <Rise delay={0.3} className={col}>
              <p className={head}>Practice</p>
              {PRACTICE.map(([href, label]) => <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined} className={link}>{label}</Link>)}
            </Rise>
            <Rise delay={0.4} className={`${col} col-span-2 md:col-span-1`}>
              <p className={head}>Get in touch</p>
              <p className="font-ledger text-[20px] tracking-[-0.03em]">{BRAND.phone}</p>
              <p className="font-ledger text-[17px] tracking-[-0.03em] break-all">{BRAND.email}</p>
              <p className="text-[15px] text-white/80">{BRAND.hours}</p>
            </Rise>
          </div>
          <Rise delay={0.5} className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-7 text-[14px] text-white/80 md:mt-12 md:flex-row">
            <p>
              Concept demo by{" "}
              <a href={host.homeUrl} className="text-lh-lime hover:underline">{host.label}</a>. Made-up firm, sample figures. Layout after{" "}
              <a href="https://ledgerhouse-wbs.framer.website/" target="_blank" rel="noopener noreferrer" className="text-lh-lime hover:underline">Ledgerhouse by Webestica</a>.
            </p>
            <p className="flex shrink-0 gap-5">
              <Link href="/legal/privacy" className="hover:text-lh-lime">Privacy</Link>
              <Link href="/legal/terms" className="hover:text-lh-lime">Terms</Link>
            </p>
          </Rise>
        </div>
      </div>
    </footer>
  );
}
