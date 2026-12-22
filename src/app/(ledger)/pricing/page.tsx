import type { Metadata } from "next";
import { FaqList } from "@/components/ledger/faq-list";
import { LedgerTicket } from "@/components/ledger/ledger-close";
import { PlanTable } from "@/components/ledger/ledger-pricing";
import { NumberCards, h1 } from "@/components/ledger/page-parts";
import { QuietFilm } from "@/components/ledger/quiet-film";
import { Rise } from "@/components/ledger/rise";
import { Pill, h2, wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";
import { EXTRAS, FAQ_PRICING } from "@/lib/ledger-data";

export const metadata: Metadata = { title: "Pricing | Aldergate" };

export default function PricingPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-[128px] md:pt-[200px]">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden md:h-[600px]">
          <QuietFilm src={MEDIA.PROCESS_VIDEO} poster={MEDIA.PROCESS_POSTER} className="size-full scale-110 object-cover blur-[6px]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_18_9/.72),rgb(14_18_9/.6)_62%,var(--color-lh-page))]" />
        </div>
        <div className={wrap}>
          <Rise now className="text-white">
            <Pill>Pricing</Pill>
            <h1 className={`${h1} mt-3 `}>Fixed monthly fee. <br />No hourly billing</h1>
          </Rise>
          <div className="mt-[150px] md:mt-[190px]"><PlanTable /></div>
        </div>
      </section>

      <section className="py-24 md:py-[150px]">
        <div className={wrap}>
          <Rise>
            <Pill>Add on anytime</Pill>
            <h2 className={`${h2} mt-3`}>Extras, priced on their own</h2>
          </Rise>
          <NumberCards items={EXTRAS} />
        </div>
      </section>

      <section className="pb-24 md:pb-[150px]">
        <div className="mx-auto max-w-[760px] px-4">
          <Rise className="mb-8 text-center md:mb-[50px]">
            <Pill>Questions</Pill>
            <h2 className={`${h2} mt-3`}>About the pricing</h2>
          </Rise>
          <FaqList items={FAQ_PRICING} />
        </div>
      </section>
      <LedgerTicket />
    </>
  );
}
