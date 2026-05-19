import { AnimatedBackground } from "@/components/animated-background";
import { Benefits } from "@/components/benefits";
import { FeatureGrid } from "@/components/feature-grid";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { LeadFormSection } from "@/components/lead-form-section";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <AnimatedBackground />
      <Navbar />
      <HeroSection />
      <FeatureGrid />
      <HowItWorks />
      <Benefits />
      <LeadFormSection />
      <Footer />
    </main>
  );
}
