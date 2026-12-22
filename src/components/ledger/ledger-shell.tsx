"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

export function LedgerShell({ className, children }: { className: string; children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={`${className} lh-root min-h-screen bg-lh-page text-lh-ink selection:bg-lh-lime selection:text-lh-ink`}>
        {children}
      </div>
    </MotionConfig>
  );
}
