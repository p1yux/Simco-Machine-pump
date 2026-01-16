"use client";

import { useEffect, useState, useRef } from "react";
import { pumpTypes } from "@/data/pumpData";
import PumpCard from "@/components/ui/PumpCard";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactSection from "@/components/custom/landing/ContactSection";

export default function PumpsBySectorPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Refined Sector Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-white border-b border-gray-50">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
              backgroundSize: "100px 100px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full py-20">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-end">
            <div>
              <div className="inline-flex items-center gap-4 mb-8 group">
                <div className="w-12 h-px bg-gray-900" />
                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.4em]">
                  Industrial_Taxonomy
                </span>
              </div>

              <h1 className="text-6xl md:text-8xl font-heading font-bold text-gray-900 mb-8 leading-[0.9] tracking-tighter">
                Sector <br />
                <span className="font-serif italic font-normal text-gray-400">
                  Analysis.
                </span>
              </h1>

              <p className="text-lg text-gray-500 font-light leading-relaxed max-w-xl">
                Strategic fluid management solutions categorized by operational
                environment. From chemical processing to culinary systems,
                engineered for specific industry tolerances.
              </p>
            </div>

            <div className="text-right hidden lg:block">
              <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest block mb-4">
                MAP_ID: SIMCO_SEC_v4
              </span>
              <div className="inline-flex flex-col gap-2">
                <div className="w-40 h-px bg-gray-100" />
                <div className="w-40 h-px bg-gray-100" />
                <div className="w-40 h-px bg-gray-100" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section ref={sectionRef} className="relative py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-24">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[.4em] block mb-4">
              Industrial Verticals
            </span>
            <h2 className="text-4xl font-heading font-bold text-gray-900 tracking-tight">
              Applications Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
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

      <ContactSection />
    </div>
  );
}
