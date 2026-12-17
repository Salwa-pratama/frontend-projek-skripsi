import { CtaSection } from "@/components/landing/cta-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { RoadmapSection } from "@/components/landing/roadmap-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { StatsBanner } from "@/components/landing/stats-banner";
import { TestimonialsSection } from "@/components/landing/testimonials-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-20">
        <HeroSection />
        <StatsBanner />
        <FeaturesSection />
        <RoadmapSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
