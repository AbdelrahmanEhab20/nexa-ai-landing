import React from "react";
import LandingNav from "@/components/landing/LandingNav";
import AINetworkHero from "@/components/landing/AINetworkHero";
import ProblemSection from "@/components/landing/ProblemSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorks from "@/components/landing/HowItWorks";
import EmotionalSection from "@/components/landing/EmotionalSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import PrivacySection from "@/components/landing/PrivacySection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

const FAMILY_IMG = "https://media.base44.com/images/public/69d37687f3424d35eb0631c9/156a8d129_generated_57eb869f.png";

export default function Landing() {
  return (
    <div className="w-full h-full overflow-y-auto" style={{ WebkitOverflowScrolling: "touch" }}>
      <LandingNav />
      <AINetworkHero />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorks />
      <EmotionalSection familyImage={FAMILY_IMG} />
      <TestimonialsSection />
      <PrivacySection />
      <CTASection />
      <Footer />
    </div>
  );
}
