import type { ReactNode } from "react";
import { EstimatorDialog } from "@/components/ledger/estimator-dialog";
import { LedgerFooter } from "@/components/ledger/ledger-close";
import { LedgerNav } from "@/components/ledger/ledger-nav";
import { LedgerShell } from "@/components/ledger/ledger-shell";

export default function LedgerLayout({ children }: { children: ReactNode }) {
  return (
    <LedgerShell>
      <LedgerNav />
      <main>{children}</main>
      <LedgerFooter />
      <EstimatorDialog />
    </LedgerShell>
  );
}
