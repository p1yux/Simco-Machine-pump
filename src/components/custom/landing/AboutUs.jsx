'use client';

import { useEffect, useRef, useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';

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

  const pillars = [
    {
      title: 'Vision',
      copy:
        'Design pumping and pressurization systems that mirror each customer’s needs, using inventive technologies and bio/eco-friendly materials to meet every expectation.',
    },
    {
      title: 'Mission',
      copy:
        'Pursue daily excellence by listening closely, responding with agility, and delivering advanced products that respect people and the planet.',
    },
    {
      title: 'Customization',
      copy:
        'Catalog pumps are just the start — we co-design tailored solutions around your specifications so the pump fits your process perfectly.',
    },
    {
      title: 'Founded in 1988',
      copy:
        'Over 30 years focused on self-priming vane pumps for espresso coffee equipment, reverse osmosis, cooling circuits, and misting systems.',
    },
  ];

  const sectors = [
    'Food & beverage',
    'Industrial processes',
    'Pharmaceutical',
    // 'Chemical',
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          title="About NUERT"
          subtitle="Three decades refining rotary vane pumps"
          isVisible={isVisible}
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div
              className={`p-8 rounded-3xl bg-gray-900 text-white transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '120ms' }}
            >
              <p className="text-lg md:text-xl leading-relaxed">
                For more than thirty years, NUERT has poured energy into rotary vane
                pumps, pairing passion with deep engineering know-how to keep flows
                reliable, precise, and durable.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {sectors.map((sector) => (
                  <span
                    key={sector}
                    className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`p-8 rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Custom design on demand
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Beyond the catalog range, one of our key strengths is developing pumps
                to match unique requirements. Share your operating conditions and
                constraints — we will evaluate them together and craft the right fit.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {pillars.map((item, index) => (
              <div
                key={item.title}
                className={`p-6 rounded-2xl bg-gray-50 border border-gray-200 transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${160 + index * 60}ms` }}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">
                  {item.title}
                </p>
                <p className="text-gray-800 leading-relaxed">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

