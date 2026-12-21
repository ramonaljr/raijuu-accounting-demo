"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { AldergateLogo } from "@/components/aldergate-logo";
import { BRAND } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const DRAWER_NAV_ITEMS = [
  { href: "#services", label: "Our Services", index: "01" },
  { href: "#who-we-help", label: "Who We Help", index: "02" },
  { href: "#approach", label: "Approach", index: "03" },
  { href: "#insights", label: "Insights", index: "04" },
  { href: "#calculator", label: "Tax Estimator", index: "05" },
] as const;

export function PremiumNav() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-obsidian/88 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Left: Bracketed [ALDERGATE] wordmark */}
          <Link
            href="/"
            aria-label="Aldergate Advisory Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
          >
            <AldergateLogo tone="light" size="sm" />
          </Link>

          {/* Center: Bridgeway minimalist single-line thesis note */}
          <p className="hidden max-w-xl truncate text-center text-[11.5px] leading-snug tracking-[0.01em] text-alabaster/78 md:block">
            We help businesses navigate taxes, accounting, and compliance with confidence
          </p>

          {/* Right: Minimalist 2-line architectural menu trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="group inline-flex h-10 w-10 shrink-0 flex-col items-end justify-center gap-[6px] text-alabaster transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
          >
            <span
              aria-hidden="true"
              className="block h-[1.5px] w-7 bg-alabaster transition-transform duration-200 group-hover:translate-x-[-2px]"
            />
            <span
              aria-hidden="true"
              className="block h-[1.5px] w-5 bg-alabaster transition-all duration-200 group-hover:w-7"
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen ? (
          <div
            className="fixed inset-0 z-[70] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-obsidian/70 backdrop-blur-xs"
            />

            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-white/12 bg-obsidian px-8 py-8 text-alabaster sm:px-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <AldergateLogo tone="light" size="sm" showSubtitle />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-alabaster transition-colors hover:border-sage hover:text-sage"
                  >
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-sage/80">
                  Index
                </p>

                <nav className="mt-4 flex flex-col" aria-label="Drawer navigation">
                  {DRAWER_NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        if (item.href === "#calculator") {
                          window.dispatchEvent(new CustomEvent("aldergate:open-calculator"));
                        }
                        setDrawerOpen(false);
                      }}
                      className="flex items-baseline justify-between border-b border-white/10 py-3.5 font-serif text-[28px] leading-tight text-alabaster transition-colors hover:text-sage"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-white/40">
                        {item.index}
                      </span>
                    </a>
                  ))}

                  <Link
                    href="/funnel"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-6 inline-flex items-center justify-between border border-alabaster/65 px-5 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-alabaster transition-colors hover:border-alabaster hover:bg-alabaster hover:text-obsidian"
                  >
                    <span>Schedule a Call</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </nav>

                <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-xs">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Demo Editions
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href="/basic"
                      onClick={() => setDrawerOpen(false)}
                      className="text-white/75 underline underline-offset-4 transition-colors hover:text-sage"
                    >
                      Basic Site
                    </Link>
                    <Link
                      href="/funnel?view=crm"
                      onClick={() => setDrawerOpen(false)}
                      className="text-white/75 underline underline-offset-4 transition-colors hover:text-sage"
                    >
                      Funnel + CRM
                    </Link>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 text-xs">
                <p className="font-mono tabular-nums text-alabaster">{BRAND.phone}</p>
                <p className="mt-1 text-muted-inverse">{BRAND.email}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                  {BRAND.serviceArea} · Concept Demo
                </p>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
