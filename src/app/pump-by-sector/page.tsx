'use client';

import { useEffect, useState, useRef } from 'react';
import { pumpTypes } from '@/data/pumpData';
import PumpCard from '@/components/ui/PumpCard';
import SectionHeader from '@/components/ui/SectionHeader';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function PumpsBySectorPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Unique Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-white">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{ backgroundImage: "url('/sector/1.webp')" }}
        />
        {/* Soft overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div className="max-w-4xl">
            {/* Animated Title */}
            <div className="mb-8">
              <div
                className={`inline-block transition-all duration-1000 ${
                  isMounted && isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="px-4 py-2 border-2 border-gray-900 bg-white mb-6 inline-block">
                  <span className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                    Explore Our Solutions
                  </span>
                </div>
              </div>
            </div>

            <h1
              className={`text-5xl md:text-6xl lg:text-7xl font-medium text-white mb-2 leading-[0.9] tracking-tight transition-all duration-1000 ${
                isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              PUMPS
              <br />
              <span className="relative inline-block">
                BY SECTOR
                {/* <span
                  className={`absolute bottom-0 left-0 h-2 bg-gray-900 transition-all duration-1000 ${
                    isVisible ? 'w-full' : 'w-0'
                  }`}
                  style={{ transitionDelay: '800ms' }}
                /> */}
              </span>
            </h1>

            {/* Animated Description */}
            <div
              className={`max-w-2xl transition-all duration-1000 ${
                isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <p className="text-lg md:text-xl text-white leading-relaxed mb-4">
                Explore our full portfolio of volumetric vane pumps, precisely engineered to serve diverse industrial applications. Each solution is tailored to meet the specific requirements of your industry.
              </p>
            </div>

            {/* Animated Stats */}
            <div
              className={`grid grid-cols-3 gap-6 mt-10 transition-all duration-1000 ${
                isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              
            </div>
          </div>
        </div>
      </section>

      {/* Pumps Grid Section */}
      <section ref={sectionRef} className="relative py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            title="Select Your Sector"
            variant="minimal"
            isVisible={isMounted && isVisible}
            textClass="text-gray-900 text-center font-medium mx-auto"
            subtitleClass="text-center mx-auto"
            accentClass="bg-gray-900 mx-auto"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pumpTypes.map((pump, index) => (
              <PumpCard
                key={pump.id}
                pump={pump}
                href={`/pump-by-sector/${pump.slug}`}
                variant="grid"
                index={index}
                isVisible={isMounted && isVisible}
              />
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scrollDown {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(100%);
            opacity: 0;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        <ContactSection/>
    </div>
  );
}

