import { LandingNav } from "@/components/landing/LandingNav";
import { HeroSection } from "@/components/landing/HeroSection";
import { MetricsBand } from "@/components/landing/MetricsBand";
import { CapabilitiesSection } from "@/components/landing/CapabilitiesSection";
import { PrinciplesAccordion } from "@/components/landing/PrinciplesAccordion";
import { AssetCarousel } from "@/components/landing/AssetCarousel";
import { PreFooterCta } from "@/components/landing/PreFooterCta";
import { StrataFooter } from "@/components/landing/StrataFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-concrete text-carbon">
      <LandingNav />
      <main>
        <HeroSection />
        <MetricsBand />
        <CapabilitiesSection />
        <PrinciplesAccordion />
        <AssetCarousel />
        <PreFooterCta />
      </main>
      <StrataFooter />
    </div>
  );
}
