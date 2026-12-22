"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { NoteCard } from "@/components/ledger/page-parts";
import { Rise } from "@/components/ledger/rise";
import { NOTES } from "@/lib/ledger-notes";

const STEP = 6;

export function NoteGrid() {
  const [count, setCount] = useState(STEP);
  const [busy, setBusy] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  // Keyboard users continue from the first new card
  useEffect(() => {
    if (count > STEP) list.current?.children[count - STEP]?.querySelector("a")?.focus({ preventScroll: true });
  }, [count]);

  const more = () => {
    if (busy) return;
    setBusy(true);
    timer.current = window.setTimeout(() => {
      setBusy(false);
      setCount((n) => n + STEP);
    }, 500);
  };

  return (
    <>
      <ul ref={list} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {NOTES.slice(0, count).map((note, i) => (
          <Rise now as="li" key={note.slug} delay={(i < STEP ? 0.3 : 0) + (i % STEP) * 0.1}>
            <NoteCard note={note} />
          </Rise>
        ))}
      </ul>
      {count < NOTES.length ? (
        <button
          type="button"
          onClick={more}
          className="mx-auto mt-10 flex h-11 items-center gap-2 rounded-full bg-lh-green px-6 text-[15px] font-medium text-white transition-colors duration-450 ease-lh hover:bg-lh-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-lh-green"
        >
          {busy ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : null}
          {busy ? "Loading" : "Load more"}
        </button>
      ) : null}
    </>
  );
}
