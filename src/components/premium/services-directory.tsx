"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/aldergate-data";
import { HeadlineReveal } from "@/components/premium/headline-reveal";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

export function ServicesDirectory() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function toggleCategory(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="services"
      className="bg-canvas py-24 text-ink sm:py-32"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <h2
            id="services-heading"
            className="text-[clamp(2.4rem,4.6vw,3.85rem)] leading-[1.08] font-light tracking-[-0.025em] text-ink"
          >
            <HeadlineReveal text="What we" by="letter" y={10} blur={10} stagger={0.02} inView />{" "}
            <span className="font-serif text-[1.12em] font-normal italic text-ink">
              <HeadlineReveal text="take care of" by="letter" y={10} blur={10} stagger={0.02} delay={0.15} inView />
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-muted-ink">
            Hand over the paperwork. Keep the decisions.
          </p>
        </motion.div>

        {/* Three Bridgeway stacked centered minimal typographic categories */}
        <div className="mt-20 space-y-20 sm:mt-24 sm:space-y-24">
          {SERVICE_CATEGORIES.map((category, idx) => {
            const isOpen = expandedId === category.id;
            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.65,
                        delay: idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                className="flex flex-col items-center"
              >
                <p className="font-mono text-[12px] tracking-[0.2em] uppercase text-muted-ink/85">
                  {category.eyebrow}
                </p>

                <ul className="mt-5 w-full">
                  {category.items.map((item) => (
                    <li key={item} className="group/item relative">
                      <button
                        type="button"
                        onClick={() => toggleCategory(category.id)}
                        aria-expanded={isOpen}
                        aria-controls={`scope-${category.id}`}
                        className="relative flex w-full items-center justify-center gap-3 px-5 py-1.5 text-[clamp(1.6rem,3.1vw,2.6rem)] leading-[1.24] font-light tracking-[-0.035em] text-ink transition-colors duration-300 group-hover/item:bg-stone focus-visible:bg-stone focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest-accent"
                      >
                        <span>{item}</span>
                        <ArrowRight
                          className="hidden h-5 w-5 -translate-x-3 opacity-0 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-60 lg:block"
                          strokeWidth={1.4}
                          aria-hidden="true"
                        />
                      </button>
                      {/* Tilted print that swings in beside the hovered line */}
                      <img
                        src={category.image}
                        alt=""
                        loading="lazy"
                        className="pointer-events-none absolute top-1/2 right-[9%] z-10 hidden h-52 w-40 -translate-y-1/2 scale-90 rotate-0 object-cover opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover/item:scale-100 group-hover/item:-rotate-6 group-hover/item:opacity-100 xl:block"
                      />
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isOpen}
                  aria-controls={`scope-${category.id}`}
                  className="group mt-7 inline-flex items-center gap-2 text-[12.5px] font-medium tracking-[0.01em] text-ink transition-colors hover:text-forest-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-accent"
                >
                  <span>{category.ctaLabel}</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-90 text-forest-accent"
                        : "group-hover:translate-x-1"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`scope-${category.id}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="w-full overflow-hidden px-5 sm:px-8"
                    >
                      <div className="mx-auto mt-8 max-w-2xl border border-line bg-pure p-6 text-left sm:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle pb-4">
                          <span className="font-mono text-[12px] tracking-[0.18em] uppercase text-forest-accent">
                            {category.eyebrow} · Scope Preview
                          </span>
                          <span className="font-mono text-[12px] tracking-[0.1em] uppercase text-muted-ink">
                            {category.cadence}
                          </span>
                        </div>

                        <p className="mt-4 text-[14px] leading-relaxed text-muted-ink">
                          {category.summary}
                        </p>

                        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                          {category.deliverables.map((deliv) => (
                            <li
                              key={deliv}
                              className="flex items-start gap-2.5 text-[13px] leading-snug text-ink/90"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-accent"
                                aria-hidden="true"
                              />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex items-center justify-between border-t border-line-subtle pt-4">
                          <button
                            type="button"
                            onClick={() => setExpandedId(null)}
                            className="font-mono text-[12px] tracking-[0.14em] uppercase text-muted-ink transition-colors hover:text-ink"
                          >
                            Close preview
                          </button>
                          <Link
                            href="/funnel"
                            className="inline-flex items-center gap-1.5 border border-forest px-4 py-2 text-[12px] font-medium tracking-[0.06em] uppercase text-forest transition-colors hover:bg-forest hover:text-alabaster"
                          >
                            Request scope
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
