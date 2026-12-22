import type { Metadata } from "next";
import { LedgerTicket } from "@/components/ledger/ledger-close";
import { Portrait } from "@/components/ledger/ledger-team";
import { StatRow } from "@/components/ledger/ledger-about";
import { WordHero } from "@/components/ledger/page-parts";
import { Rise } from "@/components/ledger/rise";
import { Pill, h2, wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";
import { BELIEFS, QUOTES, TEAM, mailFor } from "@/lib/ledger-data";

export const metadata: Metadata = { title: "About us | Aldergate" };

export default function AboutPage() {
  return (
    <>
      <WordHero
        pill="About us"
        title={<>Four people who <span className="text-lh-lime">answer the phone</span></>}
        text="Aldergate has looked after small businesses in New York and Austin since 2016. We stay small on purpose, so you keep the same person."
        word="About Us"
        size="26vw"
        image={MEDIA.FOUNDERS_TABLE}
      />

      <section className="py-24 md:py-[150px]">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-[30px]`}>
          <Rise>
            <Pill>Why we started</Pill>
            <h2 className={`${h2} mt-3 max-w-[7.5em]`}>Accounting stopped feeling like a service</h2>
          </Rise>
          <Rise delay={0.2} className="max-w-[40em] space-y-7 text-[16px] leading-[1.55] text-lh-muted">
            <p>
              Elena spent years in larger firms watching small clients get passed to whoever was free that week. Nobody knew the business, so nobody spotted a problem until the year was over.
            </p>
            <p className="border-l-2 border-lh-green pl-5 font-ledger text-[22px] leading-[1.3] tracking-[-0.03em] text-lh-ink">
              The whole point of a small practice is that someone remembers your name and your numbers without opening a file.
            </p>
            <p>
              Aldergate opened in 2016 with one rule: never take on more work than the team can do properly. That rule has not changed. We quote a fixed fee so nobody thinks twice before calling, and every client has a named person plus a second who knows the file.
            </p>
            <p>
              Many new clients arrive behind on something. That is normal, and we are not going to make you feel bad about it.
            </p>
          </Rise>
        </div>
      </section>

      <section>
        <div className={`${wrap} grid gap-4 lg:grid-cols-2 lg:gap-[30px]`}>
          <Rise>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEDIA.NEW_US_OFFICE} alt="Three people talking in a bright brick office" className="h-[420px] w-full rounded-[10px] object-cover lg:h-full lg:min-h-[850px]" />
          </Rise>
          <Rise delay={0.2} className="flex flex-col rounded-[10px] bg-lh-green p-6 text-white md:p-[80px_80px_70px]">
            <p><Pill>How we work</Pill></p>
            <h2 className={`${h2} mt-3 max-w-[6em]`}>Four things we hold to</h2>
            <p className="mt-4 max-w-[30em] text-[16px] leading-[1.5] text-white/80">Good books should be accurate, clear and useful to you.</p>
            <ul className="mt-auto space-y-4 pt-14">
              {BELIEFS.map(([title, text], i) => (
                <Rise as="li" key={title} delay={0.2 + i * 0.1} className={`rounded-[10px] bg-white/12 px-6 py-5 md:w-[88%] ${i % 2 ? "md:ml-[12%]" : ""}`}>
                  <h3 className="font-ledger text-[24px] tracking-[-0.04em]">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.4] text-white/80">{text}</p>
                </Rise>
              ))}
            </ul>
          </Rise>
        </div>
        <div className={`${wrap} pt-6 text-center md:pt-[50px]`}><StatRow wide /></div>
      </section>

      <section aria-label="Sample client words" className="py-24 md:py-[150px]">
        <div className={`${wrap} grid gap-14 md:grid-cols-2 md:gap-[30px]`}>
          {QUOTES.slice(1).map((q, i) => (
            <Rise key={q.name} delay={0.1 + i * 0.1}>
              <figure>
                <blockquote className="max-w-[17em] font-ledger text-[clamp(24px,2.2vw,32px)] leading-[1.2] font-medium tracking-[-0.04em]">&ldquo;{q.quote}&rdquo;</blockquote>
                <figcaption className="mt-9">
                  <span className="font-ledger text-[20px] tracking-[-0.03em]">{q.name}</span>
                  <span className="mt-1 block text-[15px] text-lh-muted">{q.role}. Sample review.</span>
                </figcaption>
              </figure>
            </Rise>
          ))}
        </div>
      </section>

      <section id="team" className="pb-24 md:pb-[150px]">
        <div className={wrap}>
          <Rise className="relative isolate flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[10px] p-6 text-white md:p-[50px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEDIA.PARTNER_TABLE} alt="The team around a meeting table" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgb(14_18_9/.8),rgb(14_18_9/.3)_55%,rgb(14_18_9/.75))]" />
            <div>
              <Pill>The practice</Pill>
              <h2 className={`${h2} mt-3 max-w-[8.5em]`}>Four people. You will know all of them</h2>
            </div>
            <p className="mt-10 max-w-[25em] text-[16px] leading-[1.5] text-white/90 md:self-end md:text-right">
              Every client gets one named contact and a second person who knows the file, so vacations are never a problem.
            </p>
          </Rise>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:mt-[30px] lg:grid-cols-4 lg:gap-5">
            {TEAM.map((person, i) => (
              <Rise as="li" key={person.name} delay={0.1 + i * 0.1} className="flex flex-col items-center rounded-[10px] bg-white p-6 text-center md:py-[45px]">
                <Portrait person={person} className="size-[170px]" />
                <h3 className="mt-6 font-ledger text-[24px] tracking-[-0.04em]">{person.name}</h3>
                <p className="mt-1 text-[15px] text-lh-muted">{person.role}</p>
                <p className="mt-8 text-[14px] break-all">{mailFor(person)}</p>
              </Rise>
            ))}
          </ul>
        </div>
      </section>
      <LedgerTicket />
    </>
  );
}
