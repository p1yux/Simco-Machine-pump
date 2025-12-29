'use client';

import { useEffect, useState, useRef } from 'react';
import { pumpTypes } from '@/data/pumpData';
import PumpCard from '@/components/ui/PumpCard';
import SectionHeader from '@/components/ui/SectionHeader';

export default function ApplicationSector() {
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
      className="relative py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          title="Identify the right rotary pump for your"
          subtitle="Application sector"
          isVisible={isVisible}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pumpTypes.map((pump, index) => (
            <PumpCard
              key={pump.id}
              pump={pump}
              href={`/pump-by-sector/${pump.slug}`}
              variant="grid"
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
