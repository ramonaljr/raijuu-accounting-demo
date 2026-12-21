"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AldergateLogo } from "@/components/aldergate-logo";
import { BRAND } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const NAV_ITEMS = [
  { id: "who-we-serve", label: "Clients" },
  { id: "services", label: "Services" },
  { id: "calculator", label: "Estimator" },
  { id: "process", label: "Process" },
  { id: "briefings", label: "Briefings" },
  { id: "faq", label: "FAQ" },
] as const;

export function PremiumNav() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-obsidian/92 backdrop-blur-md"
            : "border-b border-white/6 bg-obsidian/35 backdrop-blur-[3px]"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            aria-label="Aldergate Advisory Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
          >
            <AldergateLogo tone="light" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                    isActive
                      ? "text-alabaster"
                      : "text-white/70 hover:text-alabaster"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="premium-nav-active"
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-sage"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 34 }
                      }
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/funnel"
              className="hidden items-center gap-1.5 border border-alabaster/45 px-4 py-2 text-[12px] font-medium uppercase tracking-[0.12em] text-alabaster transition-colors hover:border-alabaster hover:bg-alabaster hover:text-obsidian sm:inline-flex"
            >
              Schedule a Call
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-alabaster transition-colors hover:border-sage hover:text-sage"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 2px sage scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-sage"
          style={{
            scaleX: prefersReducedMotion ? 0 : progressScaleX,
            opacity: scrolled ? 1 : 0.45,
          }}
        />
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
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-obsidian/75 backdrop-blur-xs"
            />

            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between border-l border-white/12 bg-obsidian px-7 py-7 text-alabaster"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <AldergateLogo tone="light" showSubtitle />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-alabaster transition-colors hover:border-sage hover:text-sage"
                  >
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-sage/80">
                  Navigation
                </p>
                <nav className="mt-4 flex flex-col">
                  {NAV_ITEMS.map((item, idx) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-baseline justify-between border-b border-white/8 py-3.5 font-serif text-[26px] leading-tight text-alabaster transition-colors hover:text-sage"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-white/40">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>

                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-sage/80">
                  Concept Demo Routes
                </p>
                <div className="mt-3 flex flex-col gap-2 text-sm">
                  <Link
                    href="/basic"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between border border-white/10 px-4 py-2.5 text-white/80 transition-colors hover:border-sage/50 hover:text-alabaster"
                  >
                    <span>Basic Practice Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/funnel"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between border border-sage/35 bg-forest/35 px-4 py-2.5 text-alabaster transition-colors hover:border-sage hover:bg-forest/65"
                  >
                    <span>Tax Intake Funnel + CRM</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <p className="font-mono text-[12px] tabular-nums text-alabaster">
                  {BRAND.phone}
                </p>
                <p className="mt-1 text-xs text-muted-inverse">{BRAND.email}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                  {BRAND.serviceArea} · Fictional Demo
                </p>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
