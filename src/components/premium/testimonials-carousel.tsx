"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { REVIEWS } from "@/lib/aldergate-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const SECONDS = 9;
const EASE = [0.22, 1, 0.36, 1] as const;

// One story per portrait, so no face appears under two names.
const STORIES = REVIEWS.filter((r) => r.id !== "rev-3").map((r) =>
  r.id === "rev-4" ? { ...r, avatar: REVIEWS[2].avatar } : r
);

/**
 * Client stories as a slow reel: quote, large portrait, and small portraits
 * that show how long is left.
 * Structure after "Testimonial Reel" on 21st.dev
 * (https://21st.dev/@sajad/components/testimonial-reel), written here.
 */
export function TestimonialsCarousel() {
  const reduced = useSafeReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const story = STORIES[index];
  const playing = !reduced && !paused && inView;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % STORIES.length),
      SECONDS * 1000
    );
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  return (
    <section
      id="testimonials"
      className="bg-canvas py-24 text-ink sm:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="testimonials-heading"
            className="max-w-xl text-[clamp(2.2rem,4vw,3.35rem)] font-light leading-[1.08] tracking-[-0.025em]"
          >
            What clients tell their friends.
          </h2>
          <p className="text-sm text-muted-ink">Sample client stories</p>
        </div>

        <div
          ref={stageRef}
          className="mt-12 grid overflow-hidden rounded-[6px] bg-forest text-pure lg:mt-16 lg:grid-cols-12"
        >
          <div className="order-2 flex flex-col justify-between gap-10 p-7 sm:p-10 lg:order-1 lg:col-span-7 lg:min-h-[600px] lg:p-14">
            {/* All quotes share one grid cell, so the height never jumps */}
            <div className="grid" aria-live={playing ? "off" : "polite"}>
              {STORIES.map((item, i) => (
                <motion.blockquote
                  key={item.id}
                  aria-hidden={i !== index}
                  initial={false}
                  animate={{
                    opacity: i === index ? 1 : 0,
                    y: i === index || reduced ? 0 : 18,
                  }}
                  transition={{
                    duration: reduced ? 0 : i === index ? 0.7 : 0.25,
                    delay: reduced || i !== index ? 0 : 0.2,
                    ease: EASE,
                  }}
                  className="col-start-1 row-start-1 m-0 text-pretty text-[clamp(1.35rem,2.5vw,2.2rem)] font-light leading-[1.3] tracking-[-0.02em]"
                >
                  {item.quote}
                </motion.blockquote>
              ))}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="text-sm">
                <p className="font-medium">{story.author}</p>
                <p className="mt-0.5 text-pure/80">
                  {story.role}, {story.company}
                </p>
              </div>
              <div className="flex items-end gap-3">
                {STORIES.map((item, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Read the story from ${item.author}`}
                      aria-current={active}
                      onClick={() => {
                        setIndex(i);
                        setPaused(true);
                      }}
                      className="group w-14 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pure"
                    >
                      <img
                        src={item.avatar}
                        alt=""
                        className={`aspect-square w-full rounded-[4px] object-cover transition-opacity duration-300 ${active ? "opacity-100" : "opacity-50 group-hover:opacity-85"}`}
                      />
                      <span className="mt-2 block h-0.5 overflow-hidden bg-pure/25">
                        {active && (
                          <motion.span
                            key={`${index}-${playing}`}
                            initial={{ scaleX: playing ? 0 : 1 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: playing ? SECONDS : 0, ease: "linear" }}
                            className="block h-full origin-left bg-pure"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
                {!reduced && (
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Play the stories" : "Pause the stories"}
                    className="mb-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-pure/35 transition-colors hover:bg-pure hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure"
                  >
                    {paused ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="relative order-1 aspect-[5/4] overflow-hidden lg:order-2 lg:col-span-5 lg:aspect-auto">
            <AnimatePresence initial={false}>
              <motion.img
                key={story.id}
                src={story.avatar}
                alt={`Portrait of ${story.author}`}
                initial={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 100%)", scale: 1.1 }}
                animate={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                exit={{ opacity: reduced ? 0 : 0.99 }}
                transition={{ duration: reduced ? 0 : 0.9, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
