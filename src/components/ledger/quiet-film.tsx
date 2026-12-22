"use client";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

/** A silent background film that only plays while it is on screen. */
export function QuietFilm({ src, poster, className }: { src: string; poster: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const near = useInView(ref, { margin: "200px" });
  const reduced = useSafeReducedMotion();

  useEffect(() => {
    const film = ref.current;
    if (!film) return;
    if (near && !reduced) film.play().catch(() => {});
    else film.pause();
  }, [near, reduced]);

  return (
    <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className={className}>
      {/* Phones get a smaller copy of the same film */}
      <source src={src.replace(".mp4", "-phone.mp4")} type="video/mp4" media="(max-width: 767px)" />
      <source src={src} type="video/mp4" />
    </video>
  );
}
