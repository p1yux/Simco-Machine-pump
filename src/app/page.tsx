import HeroSection from "@/components/custom/landing/HeroSection";
import AboutUs from "@/components/custom/landing/AboutUs";
import ApplicationSector from "@/components/custom/landing/ApplicationSector";
import PumpTechnology from "@/components/custom/landing/PumpTechnology";
import WhySimco from "@/components/custom/landing/WhySimco";
import Testimonials from "@/components/custom/landing/Testimonials";
import ContactSection from "@/components/custom/landing/ContactSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ApplicationSector />
      <AboutUs />
      <PumpTechnology />
      <WhySimco />
      <Testimonials />
      <ContactSection />
    </div>
  );
}
