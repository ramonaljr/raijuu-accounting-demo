import type { ReactNode } from "react";
import { Host_Grotesk } from "next/font/google";
import { EstimatorDialog } from "@/components/ledger/estimator-dialog";
import { LedgerFooter } from "@/components/ledger/ledger-close";
import { LedgerNav } from "@/components/ledger/ledger-nav";
import { LedgerShell } from "@/components/ledger/ledger-shell";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host", display: "swap" });

export default function LedgerLayout({ children }: { children: ReactNode }) {
  return (
    <LedgerShell className={host.variable}>
      <LedgerNav />
      <main>{children}</main>
      <LedgerFooter />
      <EstimatorDialog />
    </LedgerShell>
  );
}
