import type { Metadata } from "next";
import { LedgerTicket } from "@/components/ledger/ledger-close";
import { NoteGrid } from "@/components/ledger/note-grid";
import { Rise } from "@/components/ledger/rise";
import { Pill, h2, wrap } from "@/components/ledger/ui";

export const metadata: Metadata = { title: "Notes | Aldergate" };

export default function BlogPage() {
  return (
    <>
      <section className="bg-lh-green pt-[150px] pb-20 text-center text-white md:pt-[200px] md:pb-[100px]">
        <div className={wrap}>
          <Rise now><Pill>Notes</Pill></Rise>
          <Rise now delay={0.2}><h1 className={`${h2} mx-auto mt-3 max-w-[10em]`}>Short reads on tax and running a business</h1></Rise>
        </div>
      </section>
      <section className="py-14 md:pt-[100px] md:pb-[150px]">
        <div className={wrap}><NoteGrid /></div>
      </section>
      <LedgerTicket />
    </>
  );
}
