import { SiteFooter } from "@/components/site-footer";
import { AdvisoryProcess } from "@/components/premium/advisory-process";
import { AuthorityLens } from "@/components/premium/authority-lens";
import { ClientSegments } from "@/components/premium/client-segments";
import { HeroAdvisory } from "@/components/premium/hero-advisory";
import { InsightsFinale } from "@/components/premium/insights-finale";
import { PremiumNav } from "@/components/premium/premium-nav";
import { PremiumShell } from "@/components/premium/premium-shell";
import { TaxCalculator } from "@/components/premium/tax-calculator";
import { TrustBento } from "@/components/premium/trust-bento";

export default function HomePage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroAdvisory />
        <AuthorityLens />
        <ClientSegments />
        <TaxCalculator />
        <AdvisoryProcess />
        <TrustBento />
        <InsightsFinale />
      </main>
      <SiteFooter tone="dark" />
    </PremiumShell>
  );
}
