import { LedgerAbout } from "@/components/ledger/ledger-about";
import { LedgerSteps } from "@/components/ledger/ledger-steps";
import { LedgerCallback } from "@/components/ledger/ledger-callback";
import { LedgerTicket } from "@/components/ledger/ledger-close";
import { LedgerDeadlines } from "@/components/ledger/ledger-deadlines";
import { LedgerHero } from "@/components/ledger/ledger-hero";
import { LedgerPricing } from "@/components/ledger/ledger-pricing";
import { LedgerReport } from "@/components/ledger/ledger-report";
import { LedgerReviews } from "@/components/ledger/ledger-reviews";
import { LedgerServices } from "@/components/ledger/ledger-services";
import { LedgerTeam } from "@/components/ledger/ledger-team";

export default function HomePage() {
  return (
    <>
      <LedgerHero />
      <LedgerServices />
      <LedgerReport />
      <LedgerAbout />
      <LedgerSteps />
      <LedgerReviews />
      <LedgerPricing />
      <LedgerDeadlines />
      <LedgerTeam />
      <LedgerCallback />
      <LedgerTicket />
    </>
  );
}
