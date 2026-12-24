import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { AldergateLogo } from "@/components/aldergate-logo";
import { FunnelWorkspace } from "@/components/funnel/funnel-workspace";
import { SiteFooter } from "@/components/site-footer";
import { BRAND } from "@/lib/aldergate-data";

export const metadata: Metadata = {
  title: `${BRAND.name} | Client Intake Funnel & Accounting CRM Demo`,
  description: `Experience both sides of a modern CPA client acquisition engine: the front-end 4-step tax qualifier funnel and the back-end Accounting CRM command center.`,
};

function WorkspaceSkeleton() {
  return (
    <div className="mx-auto max-w-5xl rounded-xl border border-white/12 bg-obsidian-elevated p-8">
      <div className="h-2 w-40 rounded-full bg-white/10" />
      <div className="mt-4 h-1.5 w-full rounded-full bg-white/10" />
      <div className="mt-8 h-9 w-3/4 rounded-md bg-white/10" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="h-28 rounded-lg bg-white/5" />
        <div className="h-28 rounded-lg bg-white/5" />
      </div>
    </div>
  );
}

export default function FunnelPage() {
  return (
    <div className="min-h-screen bg-obsidian text-alabaster">
      {/* Focused Header */}
      <header data-funnel-chrome className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="shrink-0"
            aria-label="Aldergate Advisory Home"
          >
            <AldergateLogo tone="light" />
          </Link>

          <span className="hidden items-center gap-2 rounded-full border border-sage/30 bg-forest/60 px-3.5 py-1 font-mono text-[12px] uppercase tracking-[0.16em] text-sage md:inline-flex">
            <span
              className="h-2 w-2 rounded-[2px] bg-sage"
              aria-hidden="true"
            />
            Funnel + Accounting CRM Demo
          </span>

          <a
            href={`tel:${BRAND.phone.replace(/\D/g, "")}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-white/15 bg-obsidian-elevated px-3.5 py-1.5 font-mono text-xs tabular-nums text-alabaster transition-colors hover:border-sage/60 hover:text-sage"
          >
            <Phone className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            <span>{BRAND.phone}</span>
          </a>
        </div>
      </header>

      <main className="relative overflow-hidden">
        {/* Subtle Bridgeway pine-emerald atmospheric top glow + grid */}
        <div
          aria-hidden="true"
          className="aldergate-grid-dark pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
          style={{
            background:
              "radial-gradient(52% 68% at 50% 0%, rgba(74,90,53,0.5) 0%, rgba(14,18,9,0) 76%)",
          }}
        />

        <section data-funnel-embed-shell className="relative mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
          {/* Focused Hero */}
          <div data-funnel-chrome data-hide-in-crm className="mx-auto max-w-3xl text-center">
            <h1 className="mt-4 font-ledger text-[clamp(2.4rem,4.8vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.045em] text-alabaster">
              A client intake form, and the CRM behind it.
            </h1>

            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-muted-inverse sm:text-base">
              Answer a few questions as a business owner. Then open the CRM to
              see your request arrive.
            </p>
          </div>

          {/* Interactive Workspace */}
          <div className="mt-10">
            <Suspense fallback={<WorkspaceSkeleton />}>
              <FunnelWorkspace />
            </Suspense>
          </div>
        </section>
      </main>

      <div data-funnel-chrome>
        <SiteFooter tone="dark" />
      </div>
    </div>
  );
}
