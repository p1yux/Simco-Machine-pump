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
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          title="Engineered Pump Technologies"
          subtitle="Precision-built solutions across mechanical seal and magnetic drive architectures."
          isVisible={isVisible}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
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

        <div className="mt-20 text-center">
          <p className="text-sm text-industrial-grey mb-6">
            Need a custom technical configuration?
          </p>
          <Link
            href="/#contact-section"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-900 uppercase tracking-widest hover:text-steel-blue transition-colors group"
          >
            Consult with an Engineer
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
