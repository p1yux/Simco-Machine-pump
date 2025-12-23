import HeroSection from "@/components/custom/landing/HeroSection";
import AboutUs from "@/components/custom/landing/AboutUs";
import ApplicationSector from "@/components/custom/landing/ApplicationSector";
import PumpTechnology from "@/components/custom/landing/PumpTechnology";
import QualityFeatures from "@/components/custom/landing/QualityFeatures";
import Testimonials from "@/components/custom/landing/Testimonials";
import ContactSection from "@/components/custom/landing/ContactSection";
import Cta from "@/components/custom/landing/Cta";

export default function Home(){
    return (
        <div>
            <HeroSection />
            <ApplicationSector />
            <AboutUs />
            <PumpTechnology />
            {/* <QualityFeatures /> */}
            <Testimonials />
            <ContactSection />
            {/* <Cta /> */}
            
        </div>
    )
}
