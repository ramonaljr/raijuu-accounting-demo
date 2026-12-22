import type { ReactNode } from "react";
import Link from "next/link";
import { FaqList } from "@/components/ledger/faq-list";
import { Rise } from "@/components/ledger/rise";
import { Pill, focusRing, h2, wrap } from "@/components/ledger/ui";
import { minutesFor, type Note } from "@/lib/ledger-notes";

export const h1 =
  "font-ledger text-[clamp(44px,5.6vw,84px)] leading-[1.1] font-medium tracking-[-0.05em]";

/** Dark photo opening with a giant word that melts into the page below. */
export function WordHero({
  pill, title, text, word, size = "21.5vw", image, focus = "50% 40%",
}: {
  pill: string; title: ReactNode; text: string; word: string; size?: string; image: string; focus?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-lh-night text-white md:min-h-[min(60vw,960px)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" fetchPriority="high" style={{ objectPosition: focus }} className="absolute inset-0 -z-10 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(14_18_9/.66),rgb(14_18_9/.5)_60%,rgb(14_18_9/.3))]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[30%] bg-linear-to-t from-lh-page to-transparent" />
      <div className={`${wrap} flex flex-1 flex-col pt-[128px] md:pt-[clamp(150px,14vw,215px)]`}>
        <Rise now>
          <Pill tone="glass">{pill}</Pill>
          <h1 className={`${h1} mt-3 max-w-[9.6em]`}>{title}</h1>
        </Rise>
        <Rise now as="p" delay={0.2} className="mt-8 max-w-[24em] self-start font-ledger text-[18px] leading-[1.3] tracking-[-0.02em] text-balance md:mt-6 md:max-w-[26em] md:self-end md:text-right md:text-[20px]">
          {text}
        </Rise>
        <Rise now delay={0.3} className="mt-auto pt-10">
          <p aria-hidden="true" style={{ fontSize: size }} className="-mx-4 -mb-[1vw] text-center md:mx-0 font-ledger leading-[0.95] font-medium tracking-[-0.055em] whitespace-nowrap">
            {word}
          </p>
        </Rise>
      </div>
    </section>
  );
}

/** Heading on the left, questions on the right. */
export function FaqSplit({ title, text, items }: { title: string; text: string; items: readonly (readonly [string, string])[] }) {
  return (
    <section className="py-24 md:py-[150px]">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.75fr] lg:gap-[30px]`}>
        <Rise>
          <Pill>Questions</Pill>
          <h2 className={`${h2} mt-3 max-w-[6.5em]`}>{title}</h2>
          <p className="mt-5 max-w-[19em] text-[16px] leading-[1.5] text-lh-muted">{text}</p>
        </Rise>
        <FaqList items={items} />
      </div>
    </section>
  );
}

export function NoteCard({ note }: { note: Note }) {
  return (
    <Link href={`/blog/${note.slug}`} className={`group flex h-full flex-col rounded-[10px] bg-white p-3 md:p-5 ${focusRing}`}>
      <span className="block overflow-hidden rounded-[8px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={note.image} alt={note.alt} loading="lazy" className="aspect-[1.34] w-full object-cover transition-[scale] duration-450 ease-lh group-hover:scale-[1.06]" />
      </span>
      <span className="mt-5 flex items-center justify-between">
        <Pill>{note.tag}</Pill>
        <span className="text-[14px] text-lh-muted">{minutesFor(note)} min read</span>
      </span>
      <span className="mt-4 mb-3 block font-ledger text-[24px] leading-[1.2] tracking-[-0.04em] text-balance">{note.title}</span>
    </Link>
  );
}

/** Four white cards with a dark number on each. */
export function NumberCards({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-[50px] lg:grid-cols-4 lg:gap-5">
      {items.map(([title, text, price], i) => (
        <Rise as="li" key={title} delay={0.2 + i * 0.1} className="flex flex-col rounded-[10px] bg-white p-6 md:p-[30px]">
          <span aria-hidden="true"><Pill tone="green">0{i + 1}</Pill></span>
          <h3 className="mt-9 font-ledger text-[24px] leading-[1.2] tracking-[-0.04em]">{title}</h3>
          <p className="mt-2 text-[15px] leading-[1.45] text-lh-muted">{text}</p>
          {price ? (
            <p className="mt-auto pt-6"><span className="block border-t border-lh-line pt-4 text-[14px] font-medium">{price}</span></p>
          ) : null}
        </Rise>
      ))}
    </ul>
  );
}
