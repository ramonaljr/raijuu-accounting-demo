import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-lh-green";

export const wrap = "mx-auto w-full max-w-[1640px] px-4 md:px-[30px]";

export const h2 =
  "font-ledger text-[clamp(36px,4.05vw,60px)] leading-[1.1] font-medium tracking-[-0.05em] text-balance";

export function Pill({
  children,
  tone = "lime",
}: {
  children: ReactNode;
  tone?: "lime" | "green" | "glass";
}) {
  const tones = {
    lime: "bg-lh-lime text-lh-ink",
    green: "bg-lh-green text-white",
    glass: "bg-white/15 text-white backdrop-blur-md",
  };
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-[12px] leading-4 font-medium tracking-[0.13em] uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

const BUTTON = {
  white: "bg-white text-lh-ink",
  green: "bg-lh-green text-white",
  lime: "bg-lh-lime text-lh-ink",
};

/** A pill touching a round arrow. On hover the circle crosses to the other end. */
export function PillButton({
  href,
  children,
  tone = "green",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof BUTTON;
}) {
  const move = "transition-[left,right,translate,rotate] duration-450 ease-lh";
  const cls = `group/btn relative inline-flex h-11 items-center rounded-full pr-[68px] pl-6 text-[15px] font-medium whitespace-nowrap ${focusRing}`;
  const inner = (
    <>
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 right-11 rounded-full ${move} group-hover/btn:right-0 group-hover/btn:left-11 ${BUTTON[tone]}`} />
      <span aria-hidden="true" className={`absolute inset-y-0 left-[calc(100%-44px)] grid w-11 place-items-center rounded-full ${move} group-hover/btn:left-0 ${BUTTON[tone]}`}>
        <ArrowRight className={`size-5 -rotate-12 ${move} group-hover/btn:rotate-0`} strokeWidth={1.75} />
      </span>
      <span className={`relative ${move} group-hover/btn:translate-x-11 ${tone === "green" ? "text-white" : "text-lh-ink"}`}>{children}</span>
    </>
  );
  return href.startsWith("#") ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

/** Lime tick used in the "what is included" lists. */
export function Tick({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden="true" className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full bg-lh-lime text-lh-ink">
        <Check className="size-3" strokeWidth={2.5} />
      </span>
      {children}
    </li>
  );
}

/** Round mark with three rising bars, plus the name. */
export function LedgerLogo({ mark = "text-lh-green" }: { mark?: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-ledger text-[23px] leading-none font-medium tracking-[-0.045em]">
      <svg viewBox="0 0 28 28" className={`size-7 ${mark}`} fill="currentColor" aria-hidden="true">
        <path d="M14 0a14 14 0 0 1 14 14c0 4.6-2.2 8.7-5.7 11.2V7.5h-4.200v19.900a14 14 0 0 1-2.5.5V12.500h-4.200v15.200a14 14 0 0 1-2.5-.9V17.500H4.700v5.800A14 14 0 0 1 14 0Z" />
      </svg>
      Aldergate
    </span>
  );
}
