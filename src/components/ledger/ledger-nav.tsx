"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { LH_EASE } from "@/components/ledger/rise";
import { QuietFilm } from "@/components/ledger/quiet-film";
import { LedgerLogo, focusRing } from "@/components/ledger/ui";
import { BRAND, MEDIA } from "@/lib/aldergate-data";

const LINKS = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/about", "About us"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
  ["/contact", "Contact us"],
] as const;

const part = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring" as const, duration: 0.6, bounce: 0, delay },
});

export function LedgerNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const small = `text-[15px] text-lh-muted underline-offset-4 hover:text-lh-ink hover:underline ${focusRing}`;

  return (
    <>
    <AnimatePresence>
      {open ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: LH_EASE }}
          className="fixed inset-0 z-40 bg-lh-night/60"
        />
      ) : null}
    </AnimatePresence>
    <header
      ref={box}
      className="fixed top-4 left-4 z-[60] w-[calc(100%-32px)] rounded-[10px] border border-lh-line bg-white text-lh-ink md:top-[30px] md:left-[30px] md:w-[540px]"
    >
      <div className="flex h-[52px] items-center justify-between pr-2 pl-4 md:pl-5">
        <Link href="/" aria-label="Aldergate home" className={focusRing}>
          <LedgerLogo />
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={`rounded-full bg-lh-green px-3.5 py-1.5 text-[14px] font-medium text-white transition-colors duration-450 ease-lh hover:bg-lh-lime hover:text-lh-ink ${focusRing}`}
          >
            Contact us
          </Link>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="ledger-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid size-10 place-items-center rounded-full ${focusRing}`}
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              {[
                open ? "top-1.5 w-5 rotate-45" : "top-0 w-5",
                open ? "top-1.5 w-3.5 opacity-0" : "top-1.5 w-3.5",
                open ? "top-1.5 w-5 -rotate-45" : "top-3 w-5",
              ].map((c, i) => (
                <span key={i} className={`absolute left-0 h-[1.5px] bg-lh-ink transition-all duration-300 ${c}`} />
              ))}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="ledger-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: LH_EASE }}
            className="absolute inset-x-[-1px] top-[62px] grid max-h-[calc(100svh-150px)] gap-6 overflow-y-auto rounded-[10px] bg-white p-3 md:grid-cols-2"
          >
            <motion.div {...part(0.2)} className="flex flex-col justify-between gap-8 p-3">
              <nav aria-label="Main" className="flex flex-col items-start">
                {LINKS.map(([href, label]) => {
                  const here = href === "/" ? path === "/" : path.startsWith(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={here ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`py-0.5 font-ledger text-[30px] leading-[1.25] font-medium tracking-[-0.04em] transition-[color,translate] duration-450 ease-lh hover:translate-x-1.5 hover:text-lh-ink ${here ? "text-lh-ink" : "text-lh-muted"} ${focusRing}`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    window.dispatchEvent(new CustomEvent("aldergate:open-calculator"));
                  }}
                  className={small}
                >
                  Tax estimator
                </button>
                <Link href="/basic" className={small}>Basic site</Link>
                <Link href="/funnel?view=crm" className={small}>Funnel and CRM</Link>
              </div>
            </motion.div>
            <motion.div {...part(0.12)} className="relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[8px] p-5 text-white md:min-h-[380px]">
              <QuietFilm src={MEDIA.PROCESS_VIDEO} poster={MEDIA.PROCESS_POSTER} className="absolute inset-0 -z-10 size-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-lh-night/90 to-lh-night/20" />
              <p className="font-ledger text-[20px]">{BRAND.phone}</p>
              <p className="font-ledger text-[17px] whitespace-nowrap md:text-[15px]">{BRAND.email}</p>
              <p className="mt-2 text-[14px] text-white/80">{BRAND.hours}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
    </>
  );
}
