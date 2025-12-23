'use client';

import { useEffect, useState, useRef } from 'react';
import { pumpTechnologies } from '@/data/pumpData';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import PumpCard from '@/components/ui/PumpCard';
import SectionHeader from '@/components/ui/SectionHeader';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function PumpsByTechnologyPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [dynamicPumps, setDynamicPumps] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
    loadDynamicPumps();
  }, []);

  const loadDynamicPumps = async () => {
    try {
      const pumpsSnapshot = await getDocs(collection(db, 'pumps'));
      const pumps = pumpsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDynamicPumps(pumps);
    } catch (err) {
      console.error('Failed to load pumps:', err);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Unique Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-white">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{ backgroundImage: "url('/tech/1.webp')" }}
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
                    Technology Solutions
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
                BY TECHNOLOGY
              </span>
            </h1>

            {/* Subtitle */}
            <div
                className={`transition-all duration-1000 ${
                isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              <p className="text-lg md:text-xl text-white leading-relaxed mb-6">
                Volumetric vane pumps operate through a rotating shaft and eccentrically positioned vanes, producing continuous volume changes that ensure a smooth, constant thrust of the fluid. This process delivers stable, pressurized flow designed to satisfy a wide range of industrial demands
              </p>
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 ${
            isMounted && isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '1000ms' }}
        >
          <div className="flex flex-col items-center gap-2">
          </div>
        </div>
      </section>

      {/* Technology Grid Section */}
      <section ref={sectionRef} className="relative py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            title="Select Your Technology"
            variant="minimal"
            isVisible={isMounted && isVisible}
            textClass="text-gray-900 text-center font-medium mx-auto"
            subtitleClass="text-center mx-auto"
            accentClass="bg-gray-900 mx-auto"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Static Technology Pumps */}
            {pumpTechnologies.map((technology, index) => (
              <PumpCard
                key={technology.id}
                pump={technology}
                href={`/pumps-by-technology/technology/${technology.slug}`}
                variant="large"
                index={index}
                isVisible={isMounted && isVisible}
              />
            ))}
            
            {/* Dynamic Pumps from Firestore */}
            {/* {dynamicPumps.map((pump, index) => (
              <PumpCard
                key={pump.id}
                pump={{
                  ...pump,
                  name: pump.name || pump.title,
                  description: pump.about,
                }}
                href={`/pumps-by-technology/${pump.id}`}
                variant="large"
                index={pumpTechnologies.length + index}
                isVisible={isMounted && isVisible}
              />
            ))} */}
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
      <ContactSection />
    </div>
  );
}

