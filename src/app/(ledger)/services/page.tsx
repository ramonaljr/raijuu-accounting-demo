import type { Metadata } from "next";
import Link from "next/link";
import { LedgerTicket } from "@/components/ledger/ledger-close";
import { NumberCards } from "@/components/ledger/page-parts";
import { Rise } from "@/components/ledger/rise";
import { Pill, PillButton, Tick, focusRing, h2, wrap } from "@/components/ledger/ui";
import { PROMISES, SERVICES } from "@/lib/ledger-data";

export const metadata: Metadata = { title: "Services | Aldergate" };

const [first, ...rest] = SERVICES;

export default function ServicesPage() {
  return (
    <>
      <section className="pt-[150px] md:pt-[200px]">
        <div className={wrap}>
          <Rise now className="text-center">
            <Pill>What we do</Pill>
            <h1 className={`${h2} mx-auto mt-3 md:text-[clamp(48px,5.6vw,84px)]`}>Five services, <br />one clear price each</h1>
          </Rise>

          <Rise now delay={0.2} className="mt-12 grid gap-8 rounded-[10px] bg-lh-green p-4 text-white md:mt-[90px] md:p-[50px] lg:grid-cols-[1fr_1.55fr] lg:gap-[50px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={first.image} alt={first.alt} className="h-[260px] w-full rounded-[8px] object-cover lg:h-[360px]" />
            <div className="flex flex-col max-md:p-2">
              <h2 className="font-ledger text-[clamp(32px,2.9vw,42px)] leading-[1.2] font-medium tracking-[-0.05em]">{first.title}</h2>
              <p className="mt-3 max-w-[34em] text-[16px] leading-[1.5] text-white/80">{first.text}</p>
              <ul className="mt-7 grid gap-x-8 gap-y-3.5 text-[15px] md:grid-cols-2">
                {first.included.map((t) => <Tick key={t}>{t}</Tick>)}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-5 pt-10">
                <p className="text-[15px] text-white/80">
                  <span className="font-ledger text-[32px] font-medium tracking-[-0.04em] text-lh-lime">{first.price}</span> {first.unit}
                </p>
                <PillButton href={`/services/${first.slug}`} tone="white">View details</PillButton>
              </div>
            </div>
          </Rise>

          <ul className="mt-4 grid gap-4 md:mt-5 md:gap-5 lg:grid-cols-2">
            {rest.map((s, i) => (
              <Rise now as="li" key={s.slug} delay={0.3 + i * 0.1}>
                <Link
                  href={`/services/${s.slug}`}
                  className={`group grid h-full gap-6 rounded-[10px] bg-white p-4 transition-colors duration-450 ease-lh hover:bg-lh-lime md:grid-cols-[1fr_1.05fr] md:p-[30px] ${focusRing}`}
                >
                  <span className="flex flex-col items-start max-md:order-2 max-md:p-2">
                    <span className="font-ledger text-[clamp(26px,2.2vw,32px)] leading-[1.2] font-medium tracking-[-0.04em]">{s.title}</span>
                    <span className="mt-3 text-[15px] leading-[1.45] text-lh-muted group-hover:text-lh-ink">{s.text}</span>
                    <span className="mt-5 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => <span key={t} className="rounded-full bg-lh-page px-3 py-1 text-[14px]">{t}</span>)}
                    </span>
                    <span className="mt-auto pt-6 text-[15px] text-lh-muted group-hover:text-lh-ink">
                      <span className="font-ledger text-[24px] font-medium tracking-[-0.04em] text-lh-ink">{s.price}</span> {s.unit}
                    </span>
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.alt} className="aspect-[1.25] w-full rounded-[8px] object-cover" />
                </Link>
              </Rise>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 md:py-[150px]">
        <div className={wrap}>
          <Rise className="text-center">
            <Pill>Whatever you pick</Pill>
            <h2 className="mt-3 font-ledger text-[clamp(30px,2.9vw,42px)] leading-[1.2] font-medium tracking-[-0.05em]">Four things you get either way</h2>
          </Rise>
          <NumberCards items={PROMISES} />
        </div>
      </section>
      <LedgerTicket />
    </>
  );
}
