"use client";

import { useEffect, useState, useRef } from "react";
import { pumpTypes } from "@/data/pumpData";
import PumpCard from "@/components/ui/PumpCard";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ApplicationSector() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-white overflow-hidden"
    >
      {/* Technical Background Marker */}
      <div className="absolute top-0 left-12 h-full w-px bg-gray-50 hidden lg:block" />
      <div className="absolute top-32 left-8 transform -rotate-90 hidden lg:block">
        <span className="text-[10px] font-mono text-gray-200 uppercase tracking-[0.5em]">
          Sector_Matrix_v4.0
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          title="Sector-Specific Solutions"
          subtitle="Precision fluid systems engineered for mission-critical industrial applications and OEM integration."
          isVisible={isVisible}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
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
