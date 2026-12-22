import { Rise } from "@/components/ledger/rise";
import { wrap } from "@/components/ledger/ui";
import { OFFICE } from "@/lib/ledger-media";
import { STATEMENT, STATS } from "@/lib/ledger-data";

export function LedgerAbout() {
  return (
    <section aria-label="About the practice" className="pb-24 md:pb-[150px]">
      <div className={`${wrap} text-center`}>
        <Rise>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={OFFICE.SMALL_TEAM}
            alt="The four people at Aldergate"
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
