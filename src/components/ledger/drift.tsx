"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

/** Background photo that drifts a little slower than the page. Parent needs `relative isolate overflow-hidden`. */
export function Drift({ src, alt, focus = "50% 50%" }: { src: string; alt: string; focus?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <span ref={ref} className="absolute inset-0 -z-10 block overflow-hidden rounded-[inherit]">
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, objectPosition: focus }}
        className="absolute inset-x-0 -top-[7%] h-[114%] w-full max-w-none object-cover"
      />
    </span>
  );
}
