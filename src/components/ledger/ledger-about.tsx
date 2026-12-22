import { Rise } from "@/components/ledger/rise";
import { PillButton, h2, wrap } from "@/components/ledger/ui";
import { MEDIA } from "@/lib/aldergate-data";
import { STATEMENT, STATS, STEPS } from "@/lib/ledger-data";

export function LedgerAbout() {
  return (
    <section aria-label="About the practice" className="pb-24 md:pb-[150px]">
      <div className={`${wrap} text-center`}>
        <Rise>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MEDIA.NEW_US_OFFICE}
            alt="Three people talking in a bright brick office"
            loading="lazy"
            className="mx-auto aspect-[1.47] w-[300px] rounded-[8px] object-cover"
          />
        </Rise>
        <Rise as="p" delay={0.2} className="mx-auto mt-10 max-w-[19.5em] font-ledger text-[clamp(28px,2.95vw,42px)] leading-[1.2] font-medium tracking-[-0.05em] text-balance text-lh-muted">
          {STATEMENT.map(([text, dark]) => (
            <span key={text} className={dark ? "text-lh-ink" : ""}>{text} </span>
          ))}
        </Rise>
        <StatRow />
      </div>
    </section>
  );
}

export function StatRow({ wide = false }: { wide?: boolean }) {
  return (
    <dl className={`${wide ? "" : "max-w-[1120px]"} mx-auto mt-14 grid grid-cols-2 gap-x-5 gap-y-9 md:mt-20 md:grid-cols-4 md:gap-[60px]`}>
      {STATS.map(([value, label], i) => (
        <Rise key={label} delay={0.1 + i * 0.1} className="flex flex-col-reverse">
          <dt className="mt-4 border-t border-lh-line pt-3 text-[15px] text-lh-muted">{label}</dt>
          <dd className="font-ledger font-medium text-[clamp(36px,4vw,58px)] leading-none tracking-[-0.05em]">{value}</dd>
        </Rise>
      ))}
    </dl>
  );
}

export function LedgerSteps() {
  return (
    <section id="approach" className="scroll-mt-20 pb-24 md:pb-[150px]">
      <div className={wrap}>
        <Rise><h2 className={`${h2} text-center`}>From call to clean books</h2></Rise>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-[60px] lg:grid-cols-4 lg:gap-5">
          {STEPS.map((s, i) => (
            <Rise as="li" key={s.title} delay={0.2 + i * 0.1} className="flex min-h-[290px] flex-col justify-between rounded-[10px] bg-white p-6 md:min-h-[480px] md:p-[30px]"
            >
              <p className="flex items-center gap-2 text-[15px] text-lh-muted">
                <span aria-hidden="true" className="size-2 rounded-[2px] bg-lh-lime" />
                {s.when}
              </p>
              <p aria-hidden="true" className="text-center font-ledger text-[88px] leading-none tracking-[-0.06em] text-[#dadada] lg:text-[108px]">
                0{i + 1}
              </p>
              <div>
                <h3 className="font-ledger text-[clamp(26px,2.2vw,32px)] leading-[1.15] font-medium tracking-[-0.04em]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.45] text-lh-muted">{s.text}</p>
              </div>
            </Rise>
          ))}
        </ol>
        <div className="mt-10 flex flex-col items-center justify-center gap-x-8 gap-y-5 text-center md:mt-[55px] md:flex-row">
          <PillButton href="/funnel">Book a free 30 min call</PillButton>
          <p className="text-[15px] text-lh-muted">
            No commitment. Bring last month&apos;s bank statement and we will tell you what it would cost.
          </p>
        </div>
      </div>
    </section>
  );
}
