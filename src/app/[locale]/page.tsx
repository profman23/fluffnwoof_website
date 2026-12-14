import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { FloatingPhone } from "@/components/layout/FloatingPhone";
import { IntroExperience } from "@/components/ui/IntroExperience";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <DoctorsSection />
        <ServicesSection />
        <AboutSection />
        <TestimonialsSection />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <FloatingPhone />
      <IntroExperience />
    </>
  );
}
