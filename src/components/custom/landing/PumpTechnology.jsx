'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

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

  const pumpTechnologies = [
    {
      id: 1,
      title: 'Positive displacement vane pumps',
      feature: 'mechanical seal',
      slug: 'mechanical-seal-pumps',
      description: 'Reliable positive displacement technology with mechanical sealing for demanding industrial applications.'
    },
    {
      id: 2,
      title: 'Vane pumps',
      feature: 'magnetic drive',
      slug: 'magnetic-drive-pumps',
      description: 'Advanced magnetic drive technology eliminating mechanical seals for leak-free operation.'
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12 md:mb-16">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
              Find your ideal rotary pump
              <br />
              <span className="text-gray-600">Based on technology</span>
            </h2>
            <div className="mt-6 w-16 h-px bg-gray-900" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pumpTechnologies.map((pump, index) => (
            <Link
              key={pump.id}
              href={`/pumps-by-technology/${pump.slug}`}
              className={`group relative bg-white border border-gray-200 p-8 md:p-10 transition-all duration-300 hover:border-gray-900 hover:shadow-xl ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {pump.title}
                  </h3>
                  <div className="inline-block px-4 py-2 border-2 border-gray-900 bg-white group-hover:bg-gray-900 transition-colors duration-300">
                    <span className="text-sm font-bold text-gray-900 uppercase tracking-wide group-hover:text-white transition-colors duration-300">
                      with {pump.feature}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed">
                  {pump.description}
                </p>

                <div className="pt-4 flex items-center justify-between border-t border-gray-200">
                  <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                    Learn More
                  </span>
                  <svg
                    className="w-5 h-5 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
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
                </div>
              </div>

              <div className="absolute top-0 left-0 right-0 h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
