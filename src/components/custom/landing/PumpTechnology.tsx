"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { pumpTechnologies } from "@/data/pumpData";
import PumpCard from "@/components/ui/PumpCard";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PumpTechnology() {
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
    <section ref={sectionRef} className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          title="Technological Matrix"
          subtitle="Rotary vane architectures optimized for mechanical sealing and magnetic drive reliability."
          isVisible={isVisible}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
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

        <div className="mt-24 pt-12 border-t border-gray-50 flex flex-col items-center">
          <p className="text-[10px] font-mono text-gray-300 uppercase tracking-[.4em] mb-8">
            Technical_Support_Inbound
          </p>
          <Link
            href="/#contact-section"
            className="group relative flex flex-col items-center gap-4"
          >
            <span className="text-sm font-bold text-gray-900 uppercase tracking-[.3em]">
              Request Technical Data Sheet
            </span>
            <div className="w-12 h-px bg-gray-900 group-hover:w-32 transition-all duration-700" />
            <span className="text-[9px] font-serif italic text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-700">
              Direct Consultation Process
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
