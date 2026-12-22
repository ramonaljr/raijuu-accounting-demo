import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LedgerTicket } from "@/components/ledger/ledger-close";
import { NoteCard } from "@/components/ledger/page-parts";
import { Rise } from "@/components/ledger/rise";
import { Pill, h2, wrap } from "@/components/ledger/ui";
import { NOTES, minutesFor } from "@/lib/ledger-notes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => NOTES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${NOTES.find((n) => n.slug === slug)?.title} | Aldergate` };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const at = NOTES.findIndex((n) => n.slug === slug);
  if (at < 0) notFound();
  const note = NOTES[at];
  const related = [1, 2, 3].map((n) => NOTES[(at + n) % NOTES.length]);

  return (
    <>
      <article>
        <header className="bg-lh-green pt-[128px] pb-10 text-white md:pt-[200px] md:pb-[100px]">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-[30px]`}>
            <div>
              <Rise now className="flex items-center gap-5 text-[14px] text-white/80">
                <Pill>{note.tag}</Pill><span>{note.date}</span><span>{minutesFor(note)} min read</span>
              </Rise>
              <Rise now delay={0.2}><h1 className={`${h2} mt-4 max-w-[10em]`}>{note.title}</h1></Rise>
              <Rise now as="p" delay={0.3} className="mt-5 max-w-[28em] text-[16px] leading-[1.5] text-white/80">{note.intro}</Rise>
            </div>
            <Rise now delay={0.4}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={note.image} alt={note.alt} className="aspect-[1.34] w-full rounded-[10px] object-cover" />
            </Rise>
          </div>
        </header>
        <Rise now delay={0.4} className="mx-auto max-w-[760px] space-y-12 px-4 pt-14 md:pt-[100px]">
          {note.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-ledger text-[clamp(28px,2.5vw,36px)] leading-[1.2] font-medium tracking-[-0.05em]">{s.title}</h2>
              {s.text.map((p) => <p key={p} className="mt-3 text-[17px] leading-[1.6] text-lh-muted">{p}</p>)}
              {s.list ? (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[17px] leading-[1.5] text-lh-muted marker:text-lh-green">
                  {s.list.map((t) => <li key={t}>{t}</li>)}
                </ul>
              ) : null}
              {s.quote ? (
                <p className="mt-7 rounded-[8px] bg-lh-ink px-6 py-6 text-center font-ledger text-[20px] leading-[1.35] tracking-[-0.03em] text-balance text-white">{s.quote}</p>
              ) : null}
            </section>
          ))}
          <p className="border-t border-lh-line pt-6 text-[14px] text-lh-muted">General information written for a demo site, not advice for your situation.</p>
        </Rise>
      </article>

      <section className="py-24 md:py-[150px]">
        <div className={wrap}>
          <Rise><h2 className={h2}>Related notes</h2></Rise>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-[50px] lg:grid-cols-3 lg:gap-5">
            {related.map((n, i) => <Rise as="li" key={n.slug} delay={0.2 + i * 0.1}><NoteCard note={n} /></Rise>)}
          </ul>
        </div>
      </section>
      <LedgerTicket />
    </>
  );
}
