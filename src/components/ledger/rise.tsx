"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

export const LH_EASE = [0.44, 0, 0.56, 1] as const;

const TAGS = { div: motion.div, h1: motion.h1, li: motion.li, ul: motion.ul, p: motion.p } as const;

/** The template's one entrance: fade and rise 20px on a slow spring. */
export function Rise({
  children,
  as = "div",
  delay = 0.1,
  now = false,
  className,
}: {
  children: ReactNode;
  as?: keyof typeof TAGS;
  /** Seconds. Neighbours step up by 0.1 */
  delay?: number;
  /** Play on load instead of on scroll */
  now?: boolean;
  className?: string;
}) {
  const Tag = TAGS[as];
  const seen = { opacity: 1, y: 0 };
  return (
    <Tag
      initial={{ opacity: 0, y: 20 }}
      {...(now ? { animate: seen } : { whileInView: seen, viewport: { once: true } })}
      transition={{ type: "spring", duration: 1.5, bounce: 0, delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}
