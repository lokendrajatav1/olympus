import { AboutAndOfferingsSection } from "@/components/sections/AboutAndOfferingsSection";
import { BentoShowcaseSection } from "@/components/sections/BentoShowcaseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocationAndFooterSection } from "@/components/sections/LocationAndFooterSection";
import { MembershipAndFaqSection } from "@/components/sections/MembershipAndFaqSection";
import {
  StartTodayCtaSection,
  WhyChooseSection,
} from "@/components/sections/WhyChooseAndCtaSection";
import { GymJsonLd } from "@/components/seo/GymJsonLd";
import { FloatingWhatsAppCTA } from "@/components/ui/FloatingWhatsAppCTA";
import { Navbar } from "@/components/ui/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <GymJsonLd />
      <Navbar />
      <main className="flex-1 bg-black">
        <HeroSection />
        <AboutAndOfferingsSection />
        <WhyChooseSection />
        <BentoShowcaseSection />
        <MembershipAndFaqSection />
        <StartTodayCtaSection />
        <LocationAndFooterSection />
      </main>
      <FloatingWhatsAppCTA />
    </div>
  );
}
