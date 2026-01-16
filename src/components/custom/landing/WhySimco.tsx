"use client";

import { useEffect, useState, useRef } from "react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WhySimco() {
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
      title: "Engineering Accuracy",
      desc: "±0.02% precision in volumetric discharge, ensuring perfect consistency for technical fluids and mission-critical applications.",
      technical: "TOLERANCE_CONTROL_v4",
    },
    {
      title: "Custom Engineering",
      desc: "We co-design pump systems tailored to your specific OEM requirements, integrating seamlessly into existing industrial workflows.",
      technical: "OEM_INTEGRATION_02",
    },
    {
      title: "Industrial Reliability",
      desc: "Built for continuous 24/7 operation in harsh environments, minimizing maintenance cycles and maximizing operational uptime.",
      technical: "DURABILITY_TESTED",
    },
    {
      title: "Global Compliance",
      desc: "Full alignment with international standards including ISO, CE, and industry-specific certifications for global distribution.",
      technical: "ISO_9001_CERTIFIED",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-white relative overflow-hidden border-t border-gray-50"
    >
      {/* Background Accent */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gray-50/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-[0.4fr_1fr] gap-20">
          <div>
            <div
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.5em] block mb-6">
                Foundational Principles
              </span>
              <h2 className="text-5xl font-heading font-bold text-gray-900 leading-tight mb-8">
                The Simco <br />
                <span className="font-serif italic font-normal text-gray-400 font-serif">
                  Standard.
                </span>
              </h2>
              <p className="text-gray-500 font-light leading-relaxed">
                Decades of engineering expertise condensed into four pillars of
                industrial excellence. We don't just build pumps; we engineer
                reliability.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group transition-all duration-1000 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex items-baseline gap-6 mb-8">
                  <span className="text-4xl font-serif text-gray-200 group-hover:text-gray-900 transition-colors duration-500 italic">
                    0{index + 1}
                  </span>
                  <div className="h-px flex-1 bg-gray-100 group-hover:bg-gray-300 transition-colors duration-500" />
                  <span className="text-[9px] font-mono text-gray-300 tracking-tighter uppercase">
                    {feature.technical}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-gray-900 mb-4 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed font-light">
                  {feature.desc}
                </p>

                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-1 h-1 bg-gray-900" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
