import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ShieldCheck, Star, Zap } from "lucide-react";
import { AldergateLogo } from "@/components/aldergate-logo";
import { FunnelWorkspace } from "@/components/funnel/funnel-workspace";
import { SiteFooter } from "@/components/site-footer";
import { BRAND } from "@/lib/aldergate-data";

export const metadata: Metadata = {
  title: `${BRAND.name} — Client Intake Funnel & Accounting GHL CRM Demo`,
  description: `Experience both sides of a modern CPA client acquisition engine: the front-end 4-step tax qualifier funnel and the back-end Accounting GHL CRM command center.`,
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
      <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="shrink-0" aria-label="Aldergate Advisory Home">
            <AldergateLogo tone="light" showSubtitle />
          </Link>

          <span className="hidden items-center gap-2 rounded-full border border-sage/30 bg-forest/60 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sage md:inline-flex">
            <span className="h-2 w-2 rounded-[2px] bg-sage" aria-hidden="true" />
            Funnel + Accounting GHL CRM Demo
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
              "radial-gradient(52% 68% at 50% 0%, rgba(31,99,77,0.42) 0%, rgba(6,17,13,0) 76%)",
          }}
        />

        <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
          {/* Focused Hero */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sage">
              <span className="h-2 w-2 rounded-[2px] bg-sage" aria-hidden="true" />
              Website + Intake Funnel + CRM Automation
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,3.9rem)] font-normal leading-[1.06] tracking-[-0.02em] text-alabaster">
              One system:{" "}
              <span className="italic text-sage">Client Intake Funnel</span> to
              Accounting GHL CRM.
            </h1>

            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-muted-inverse sm:text-base">
              Complete the 4-step tax qualifier as a prospective client—then
              switch to the partner CRM view to inspect the live retainer deal,
              2-way SMS concierge, and automated workflow graph.
            </p>

            {/* Trust Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-alabaster/80">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-sage text-sage" aria-hidden="true" />
                <span className="font-mono tabular-nums">240+</span> active entities
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                34 sec simulated speed-to-lead
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                Simulated GHL + n8n pipeline
              </span>
            </div>
          </div>

          {/* Interactive Workspace */}
          <div className="mt-10">
            <Suspense fallback={<WorkspaceSkeleton />}>
              <FunnelWorkspace />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter tone="dark" />
    </div>
  );
}
