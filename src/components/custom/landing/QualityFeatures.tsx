"use client";

import { useEffect, useState, useRef } from "react";

export default function QualityFeatures() {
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

  const features = [
    {
      title: "HYDRAULIC_TESTED",
      desc: "100% verification of pressure and flow tolerance profiles.",
      code: "QA_01",
    },
    {
      title: "PRECISION_ASSEMBLY",
      desc: "Expert calibration by specialized engineering personnel.",
      code: "QA_02",
    },
    {
      title: "MODULAR_DRIVE",
      desc: "Configurable with specialized electric motor systems.",
      code: "QA_03",
    },
    {
      title: "OEM_BESPOKE",
      desc: "Engineered specifically to client application constraints.",
      code: "QA_04",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-white border-y border-gray-50 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side - Visual Spec */}
        <div className="bg-gray-50 flex items-center justify-center p-20 relative">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="w-80 h-80 border border-gray-200 border-dashed flex items-center justify-center p-8 bg-white/50 backdrop-blur-sm shadow-2xl shadow-gray-200">
              <div className="text-center">
                <div className="text-[10px] font-mono text-gray-300 uppercase tracking-widest mb-4">
                  Quality_Assurance_Unit
                </div>
                <div className="text-4xl font-heading font-bold text-gray-900 tracking-tighter">
                  SIMCO_v2
                </div>
                <div className="mt-8 flex justify-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-900" />
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                </div>
              </div>
            </div>
            {/* Coordinate Labels */}
            <span className="absolute -top-6 -left-6 text-[8px] font-mono text-gray-300">
              X: 102.93
            </span>
            <span className="absolute -bottom-6 -right-6 text-[8px] font-mono text-gray-300">
              Y: 840.11
            </span>
          </div>
        </div>

        {/* Right Side - Features Content */}
        <div className="p-16 md:p-24 lg:p-32 flex flex-col justify-center">
          <div
            className={`max-w-xl transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-px bg-gray-900" />
              <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[.4em]">
                Validation_Methods
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-16 leading-[0.9] tracking-tighter">
              Technical <br />
              <span className="font-serif italic font-normal text-gray-400">
                Benchmarks.
              </span>
            </h2>

            <div className="space-y-16">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`group transition-all duration-1000 ${
                    isVisible
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-12"
                  }`}
                  style={{ transitionDelay: `${200 + index * 150}ms` }}
                >
                  <div className="flex items-start gap-10">
                    <span className="text-[10px] font-mono text-gray-300 mt-1 uppercase tracking-widest">
                      {feature.code}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-xl font-heading font-bold text-gray-900 mb-2 uppercase tracking-tight">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 font-light text-sm leading-relaxed max-w-sm">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
