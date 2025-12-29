'use client';

import { useEffect, useState, useRef } from 'react';
import { pumpTechnologies } from '@/data/pumpData';
import PumpCard from '@/components/ui/PumpCard';
import SectionHeader from '@/components/ui/SectionHeader';

export default function PumpTechnology() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 bg-gray-600"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          title="Choose the perfect rotary pump"
          subtitle="Based on technology"
          isVisible={isVisible}
          textClass="text-white"
          subtitleClass="text-white/80"
          accentClass="bg-white"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pumpTechnologies.map((pump, index) => (
            <PumpCard
              key={pump.id}
              pump={pump}
              href={`/pumps-by-technology/technology/${pump.slug}`}
              variant="large"
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
