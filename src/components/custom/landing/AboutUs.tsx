"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AboutUs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const specs = [
    {
      label: "ESTABLISHED",
      value: "1988",
      detail: "Three decades of precision.",
    },
    {
      label: "RELIABILITY",
      value: "99.9%",
      detail: "Mission-critical uptime.",
    },
    {
      label: "TOLERANCE",
      value: "±0.02mm",
      detail: "Manufacturing precision.",
    },
    {
      label: "COMPLIANCE",
      value: "ISO 9001",
      detail: "Global quality standards.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-white overflow-hidden"
    >
      {/* Structural Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gray-50" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gray-50" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          <div
            className={`lg:w-[60%] transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-px bg-gray-900" />
              <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[.4em]">
                Corporate_Legacy
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-heading font-bold text-gray-900 mb-10 leading-[0.9] tracking-tighter">
              Engineering <br />
              <span className="font-serif italic font-normal text-gray-400">
                Excellence.
              </span>
            </h2>

            <div className="space-y-8 text-lg text-gray-500 font-light leading-relaxed max-w-2xl">
              <p>
                Since 1988, Simco Soda Fountains Pvt Ltd has defined the
                standard for volumetric pump technology in India as the
                exclusive distributor for NUERT. We integrate advanced fluid
                dynamics with artisanal manufacturing precision.
              </p>
              <p>
                Our systems are engineered for the most demanding OEM
                environments, from high-pressure espresso extraction to critical
                laboratory water purification. We specialize in the intersection
                of high-tolerance engineering and long-cycle reliability.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mt-20">
              <div className="group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[9px] font-mono text-gray-300">
                    SEC_01
                  </span>
                  <div className="h-px flex-1 bg-gray-50 group-hover:bg-gray-200 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">
                  Material_Integrity
                </h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Utilizing aerospace-grade alloys and proprietary polymers to
                  ensure zero-defect operation in high-viscosity applications.
                </p>
              </div>
              <div className="group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[9px] font-mono text-gray-300">
                    SEC_02
                  </span>
                  <div className="h-px flex-1 bg-gray-50 group-hover:bg-gray-200 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">
                  System_Integration
                </h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  Bespoke configuration of flow rates and pressure profiles to
                  meet the exact thermal and fluidic constraints of your
                  equipment.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:w-[40%] w-full grid gap-1 border-gray-50 bg-gray-50 p-px">
            {specs.map((spec, i) => (
              <div
                key={i}
                className={`bg-white p-12 transition-all duration-1000 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[9px] font-bold text-gray-300 uppercase tracking-[.3em]">
                    {spec.label}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-900" />
                </div>
                <div className="text-4xl font-heading font-bold text-gray-900 mb-2 tracking-tighter">
                  {spec.value}
                </div>
                <p className="text-xs text-gray-400 font-light">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
