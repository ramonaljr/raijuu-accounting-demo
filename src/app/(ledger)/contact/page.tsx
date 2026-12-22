import type { Metadata } from "next";
import { CalendarCheck, MailOpen, ReceiptText } from "lucide-react";
import { ContactForm } from "@/components/ledger/contact-form";
import { FaqSplit, WordHero } from "@/components/ledger/page-parts";
import { Rise } from "@/components/ledger/rise";
import { Pill, PillButton, h2, wrap } from "@/components/ledger/ui";
import { BRAND, MEDIA } from "@/lib/aldergate-data";
import { OFFICE } from "@/lib/ledger-media";
import { FAQ_CONTACT, TEAM } from "@/lib/ledger-data";

export const metadata: Metadata = { title: "Contact us | Aldergate" };

const WAYS = [
  ["Email", BRAND.email, "Replies within one business day"],
  ["Phone", BRAND.phone, BRAND.hours],
  ["Office", BRAND.offices[0].address, "Visits by appointment"],
] as const;

const NEXT = [
  [MailOpen, "We read it properly", "Tom replies within one business day with a time that suits you, or a straight answer if that is all it needs."],
  [CalendarCheck, "Thirty-minute call", "Bring last month's bank statement. We look at it together and tell you plainly what it needs."],
  [ReceiptText, "A fixed price", "In writing within two days, held for twelve months. No obligation and no chasing."],
] as const;

export default function ContactPage() {
  const tom = TEAM[3];
  return (
    <>
      <WordHero
        pill="Contact us"
        title={<>Tell us where <span className="text-lh-lime">things currently</span> stand.</>}
        text="Email, phone or the form below. Everything reaches the same four people, and you will hear back within one business day."
        word="Contact Us"
        image={OFFICE.CALM_IN_A_CROWD}
      />

      <section className="pt-24 md:pt-[150px]">
        <div className={wrap}>
          <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
            {WAYS.map(([label, value, note], i) => (
              <Rise as="li" key={label} delay={0.1 + i * 0.1} className="rounded-[10px] bg-white p-6 md:p-[30px]">
                <p className="text-[12px] font-medium tracking-[0.13em] text-lh-muted uppercase">{label}</p>
                <p className="mt-4 font-ledger text-[20px] leading-[1.25] tracking-[-0.03em] break-words">{value}</p>
                <p className="mt-2 text-[15px] text-lh-muted">{note}</p>
              </Rise>
            ))}
          </ul>

          <div id="form" className="mt-14 grid scroll-mt-28 gap-10 lg:mt-[50px] lg:grid-cols-[1fr_1.72fr] lg:gap-[75px]">
            <Rise className="flex flex-col justify-between gap-10">
              <div>
                <h2 className="max-w-[7em] font-ledger text-[clamp(34px,2.9vw,42px)] leading-[1.2] font-medium tracking-[-0.05em]">A few details, then we talk</h2>
                <p className="mt-4 max-w-[21em] text-[16px] leading-[1.5] text-lh-muted">Tell us what you need, where things stand and what has been keeping you up at night.</p>
              </div>
              <figure className="relative isolate flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[10px] p-6 text-white md:p-[30px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={OFFICE.THROUGH_GLASS} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(14_18_9/.8),rgb(14_18_9/.35)_55%,rgb(14_18_9/.85))]" />
                <blockquote className="font-ledger text-[24px] leading-[1.25] tracking-[-0.03em]">
                  &ldquo;Send it messy. Sorting it out is our job, not yours.&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3 text-[15px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tom.image} alt="" className="size-12 rounded-[8px] object-cover" />
                  <span>{tom.name}<span className="block text-white/80">Reads every new message</span></span>
                </figcaption>
              </figure>
            </Rise>
            <Rise delay={0.2}><ContactForm /></Rise>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-[150px]">
        <div className={wrap}>
          <Rise className="text-center">
            <Pill>Next steps</Pill>
            <h2 className={`${h2} mt-3`}>What happens next</h2>
          </Rise>
          <ol className="mt-10 grid gap-4 md:mt-[60px] md:grid-cols-3 md:gap-5">
            {NEXT.map(([Icon, title, text], i) => (
              <Rise as="li" key={title} delay={0.2 + i * 0.1} className="rounded-[10px] bg-white p-6 md:p-[30px]">
                <div className="flex items-start justify-between text-[14px] text-lh-muted">
                  <Icon aria-hidden="true" className="size-9 text-lh-green" strokeWidth={1.2} />
                  <span aria-hidden="true">0{i + 1}</span>
                </div>
                <h3 className="mt-[90px] font-ledger text-[24px] tracking-[-0.04em]">{title}</h3>
                <p className="mt-2 max-w-[27em] text-[15px] leading-[1.45] text-lh-muted">{text}</p>
              </Rise>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate flex min-h-[620px] overflow-hidden bg-lh-night text-white md:min-h-[min(58vw,860px)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MEDIA.HERO_ARCHITECTURE} alt="Office towers seen from the street" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgb(14_18_9/.75),rgb(14_18_9/.3)_45%,rgb(14_18_9/.88)_90%)]" />
        <div className={`${wrap} flex flex-col justify-between gap-16 py-16 md:py-[95px]`}>
          <Rise><h2 className={h2}>Visit us at <span className="block text-lh-lime">Madison Avenue</span></h2></Rise>
          <Rise delay={0.3} className="max-w-[440px] md:self-end">
            <h3 className="font-ledger text-[clamp(32px,2.9vw,42px)] font-medium tracking-[-0.05em]">Come and see us</h3>
            <p className="mt-3 mb-8 text-[16px] leading-[1.5] text-white/85">
              A few minutes on foot from Grand Central. {BRAND.offices[0].address}. This is a made-up office for the demo, so please call ahead.
            </p>
            <PillButton href="#form" tone="lime">Ask for a visit</PillButton>
          </Rise>
        </div>
      </section>

      <FaqSplit title="Before you book a call" text="Anything not covered here? Email us and you will hear back within one business day." items={FAQ_CONTACT} />
    </>
  );
}
