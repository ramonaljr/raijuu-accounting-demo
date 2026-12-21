import { SiteFooter } from "@/components/site-footer";
import { AdvisoryProcess } from "@/components/premium/advisory-process";
import { AuthorityLens } from "@/components/premium/authority-lens";
import { HeroAdvisory } from "@/components/premium/hero-advisory";
import { InsightsFinale } from "@/components/premium/insights-finale";
import { PremiumNav } from "@/components/premium/premium-nav";
import { PremiumShell } from "@/components/premium/premium-shell";
import { ServicesDirectory } from "@/components/premium/services-directory";
import { TestimonialsCarousel } from "@/components/premium/testimonials-carousel";
import { WhoWeHelp } from "@/components/premium/who-we-help";

export default function HomePage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroAdvisory />
        <ServicesDirectory />
        <AuthorityLens />
        <WhoWeHelp />
        <AdvisoryProcess />
        <TestimonialsCarousel />
        <InsightsFinale />
      </main>
      <SiteFooter tone="light" />
    </PremiumShell>
  );
}
