import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import SafetySection from "@/components/safety-section";
import ServicesSection from "@/components/services-section";
import CoreValuesSection from "@/components/core-values-section";
import Footer from "@/components/footer";

export default function Page() {
  return (
    <main className="bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <CoreValuesSection />
      <SafetySection />
      <Footer />
    </main>
  );
}
