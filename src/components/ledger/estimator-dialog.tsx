"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { TaxEstimator } from "@/components/ledger/tax-estimator";

/** Opens the tax estimator from the menu or any "aldergate:open-calculator" event. */
export function EstimatorDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    if (window.location.hash === "#calculator") show();
    window.addEventListener("aldergate:open-calculator", show);
    return () => window.removeEventListener("aldergate:open-calculator", show);
  }, []);

  useEffect(() => {
    if (!open) return;
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={ref}
      aria-label="Tax estimator"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="lh-dialog m-auto max-h-[92svh] w-[min(1080px,calc(100vw-24px))] overflow-y-auto rounded-[10px] bg-lh-page p-3 text-lh-ink backdrop:bg-lh-night/70 md:p-6"
    >
      <button
        type="button"
        onClick={() => ref.current?.close()}
        aria-label="Close the tax estimator"
        className="sticky top-0 z-10 mb-3 ml-auto grid size-10 place-items-center rounded-full bg-lh-green text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lh-green"
      >
        <X className="size-5" />
      </button>
      <TaxEstimator />
    </dialog>
  );
}
