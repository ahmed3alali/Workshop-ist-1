import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ListingsSection from "@/components/ListingsSection";
import PropertyTypesSection from "@/components/PropertyTypesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-white)]">
      <Navbar />
      <Hero />
      <ListingsSection />
      <PropertyTypesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
