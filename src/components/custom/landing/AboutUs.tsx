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
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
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

  const specs = [
    {
      label: "Founded",
      value: "1988",
      desc: "Over 30 years of specialized pump engineering.",
    },
    {
      label: "Accuracy",
      value: "±0.02%",
      desc: "Extreme precision in volumetric discharge.",
    },
    {
      label: "Standards",
      value: "ISO 9001",
      desc: "Full compliance with international quality norms.",
    },
    {
      label: "Support",
      value: "24/7",
      desc: "Direct technical consultation with engineers.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50/50 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          title="Engineering Reliability into Every Rotation"
          subtitle="Specialized in high-performance rotary vane pumps for mission-critical industrial applications."
          isVisible={isVisible}
        />

        <div className="grid lg:grid-cols-[1fr_0.8fr] gap-16 items-start">
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="prose prose-lg text-industrial-grey max-w-none">
              <p className="text-xl font-medium text-gray-900 leading-relaxed mb-6">
                Since 1988, Simco Machine has been at the forefront of
                volumetric pump technology, delivering customized solutions that
                prioritize technical precision and durability.
              </p>
              <p className="mb-8">
                Our rotary vane pumps are engineered with mechanical seals and
                magnetic drive options, serving high-precision sectors including
                espresso equipment, water purification, and industrial cooling.
                We don't just supply pumps; we co-design fluid systems that
                integrate seamlessly into your OEM processes.
              </p>

              <div className="grid sm:grid-cols-2 gap-8 mt-12">
                <div className="p-6 border-l-2 border-steel-blue bg-gray-50">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-2">
                    Technical Customization
                  </h4>
                  <p className="text-sm">
                    We adapt every technical specification—from flow rates to
                    materials—to match your unique operating constraints.
                  </p>
                </div>
                <div className="p-6 border-l-2 border-steel-blue bg-gray-50">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-2">
                    Industrial Longevity
                  </h4>
                  <p className="text-sm">
                    Built with premium steel and advanced polymers to ensure
                    zero-defect performance in continuous cycles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {specs.map((spec, index) => (
              <div
                key={spec.label}
                className={`p-8 bg-white border border-gray-100 shadow-sm transition-all duration-700 hover:border-steel-blue group ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] group-hover:text-steel-blue transition-colors">
                    {spec.label}
                  </span>
                  <span className="text-3xl font-heading font-bold text-gray-900">
                    {spec.value}
                  </span>
                </div>
                <p className="text-xs text-industrial-grey">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
