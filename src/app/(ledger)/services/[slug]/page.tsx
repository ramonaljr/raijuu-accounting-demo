import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LedgerTicket } from "@/components/ledger/ledger-close";
import { LedgerPricing } from "@/components/ledger/ledger-pricing";
import { LedgerReviews } from "@/components/ledger/ledger-reviews";
import { FaqSplit, h1 } from "@/components/ledger/page-parts";
import { Rise } from "@/components/ledger/rise";
import { Pill, PillButton, Tick, h2, wrap } from "@/components/ledger/ui";
import { BRAND } from "@/lib/aldergate-data";
import { SERVICES } from "@/lib/ledger-data";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return SERVICES.find((s) => s.slug === slug);
};

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));
export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: `${(await find(props))?.title} | Aldergate` };
}

export default async function ServicePage(props: Props) {
  const s = await find(props);
  if (!s) notFound();

  return (
    <>
      <section className="relative isolate flex min-h-[620px] items-end overflow-hidden text-white md:min-h-[min(45vw,720px)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.image} alt="" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgb(14_18_9/.88),rgb(14_18_9/.55)_45%,rgb(14_18_9/.12)_80%)] max-md:bg-lh-night/65" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-t from-lh-page to-transparent" />
        <div className={`${wrap} flex flex-col pt-[150px] pb-[130px] md:items-end md:text-right`}>
          <Rise now><h1 className={`${h1} max-w-[8em]`}>{s.title}</h1></Rise>
          <Rise now as="p" delay={0.2} className="mt-5 max-w-[24em] text-[17px] leading-[1.45] text-white/90">{s.text}</Rise>
          <Rise now as="p" delay={0.2} className="mt-7 text-[15px]">
            <span className="font-ledger text-[42px] leading-none font-medium tracking-[-0.05em] text-lh-lime">{s.price}</span> {s.unit}
          </Rise>
          <Rise now delay={0.3} className="mt-8"><PillButton href="/funnel" tone="white">Book a free 30 min call</PillButton></Rise>
        </div>
      </section>

      <section className="pt-8 pb-24 md:pt-[60px] md:pb-[150px]">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-[30px]`}>
          <Rise now delay={0.3}>
            <h2 className="max-w-[13em] font-ledger text-[clamp(30px,2.9vw,42px)] leading-[1.15] font-medium tracking-[-0.05em]">{s.headline}</h2>
            <div className="mt-6 max-w-[38em] space-y-4 text-[16px] leading-[1.5] text-lh-muted">
              {s.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="mt-9 flex flex-wrap gap-2">
              {s.tags.map((t) => <li key={t} className="rounded-full bg-white px-4 py-1.5 text-[14px]">{t}</li>)}
            </ul>
          </Rise>
          <Rise now delay={0.4} className="rounded-[10px] bg-white p-6 md:p-[30px]">
            <h2 className="font-ledger text-[24px] tracking-[-0.04em]">What is included</h2>
            <ul className="mt-5 text-[15px] [&>li]:border-b [&>li]:border-lh-line [&>li]:py-3.5">
              {s.included.map((t) => <Tick key={t}>{t}</Tick>)}
            </ul>
            <p className="mt-6 text-[14px] leading-[1.5] text-lh-muted">Not included: {s.leftOut}</p>
          </Rise>
        </div>
      </section>

      <section>
        <div className={wrap}>
          <Rise className="text-center">
            <Pill>How it runs</Pill>
            <h2 className={`${h2} mt-3`}>{s.slug === "business-tax-returns" ? "What a year looks like" : "What a month looks like"}</h2>
          </Rise>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-[60px] lg:grid-cols-4 lg:gap-5">
            {s.month.map(([when, title, text], i) => (
              <Rise as="li" key={title} delay={0.2 + i * 0.1} className="rounded-[10px] bg-white p-6 md:p-[30px]">
                <p className="flex justify-between text-[14px] text-lh-muted">
                  {when}<span aria-hidden="true">0{i + 1}</span>
                </p>
                <h3 className="mt-9 font-ledger text-[24px] leading-[1.2] tracking-[-0.04em]">{title}</h3>
                <p className="mt-2 text-[15px] leading-[1.45] text-lh-muted">{text}</p>
              </Rise>
            ))}
          </ol>
          <Rise delay={0.6} className="mt-10 flex flex-col items-center justify-center gap-x-6 gap-y-4 text-center md:flex-row">
            <PillButton href="/funnel">Book a free 30 min call</PillButton>
            <p className="text-[15px] text-lh-muted">No commitment. Tell us about your business and we will tell you what it would cost.</p>
          </Rise>
        </div>
      </section>

      <LedgerPricing />
      <LedgerReviews />
      <FaqSplit title="About this service" text={`Anything else, call us on ${BRAND.phone} and you will get a straight answer.`} items={s.faqs} />
      <LedgerTicket />
    </>
  );
}
