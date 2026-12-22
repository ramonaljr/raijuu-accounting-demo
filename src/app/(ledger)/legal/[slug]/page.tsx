import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Rise } from "@/components/ledger/rise";
import { h2 } from "@/components/ledger/ui";

const PAGES: Record<string, { title: string; parts: [string, string][] }> = {
  privacy: {
    title: "Privacy",
    parts: [
      ["This is a demo", "Aldergate is a made-up firm. This site exists to show what a website for an accounting practice could look like."],
      ["What the forms do", "Nothing you type into the contact form or the tax estimator is sent anywhere or saved. Even so, please don't enter real financial details."],
      ["Other sites", "Some links lead to other websites, which have their own privacy rules."],
    ],
  },
  terms: {
    title: "Terms",
    parts: [
      ["Not a real practice", "The people, prices, reviews and figures here are samples. No accounting or tax service is being offered."],
      ["Not advice", "The notes and the tax estimator are general information. Speak to a licensed professional about your own situation."],
      ["Design credit", "The layout follows Ledgerhouse, a free Framer template by Webestica."],
    ],
  },
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${PAGES[(await params).slug]?.title} | Aldergate` };
}

export default async function LegalPage({ params }: Props) {
  const page = PAGES[(await params).slug];
  if (!page) notFound();
  return (
    <section className="mx-auto max-w-[760px] px-4 pt-[150px] pb-24 md:pt-[200px] md:pb-[150px]">
      <Rise now><h1 className={h2}>{page.title}</h1></Rise>
      <Rise now as="p" delay={0.2} className="mt-4 text-[15px] text-lh-muted">Updated December 2026</Rise>
      <Rise now delay={0.3} className="mt-12 space-y-10">
        {page.parts.map(([title, text]) => (
          <div key={title}>
            <h2 className="font-ledger text-[30px] font-medium tracking-[-0.05em]">{title}</h2>
            <p className="mt-2 text-[17px] leading-[1.6] text-lh-muted">{text}</p>
          </div>
        ))}
      </Rise>
    </section>
  );
}
