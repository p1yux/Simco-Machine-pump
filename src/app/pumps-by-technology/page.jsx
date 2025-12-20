'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function PumpsByTechnologyPage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const pumpTechnologies = [
    {
      id: 1,
      name: 'Positive displacement vane pumps',
      feature: 'mechanical seal',
      slug: 'mechanical-seal-pumps',
      description: 'Reliable positive displacement technology with mechanical sealing for demanding industrial applications requiring consistent flow rates and pressure control.'
    },
    {
      id: 2,
      name: 'Vane pumps',
      feature: 'magnetic drive',
      slug: 'magnetic-drive-pumps',
      description: 'Advanced magnetic drive technology eliminating mechanical seals for leak-free operation, ideal for sensitive applications and harsh environments.'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Unique Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-white overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div className="max-w-4xl">
            {/* Animated Title */}
            <div className="mb-8">
              <div
                className={`inline-block transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="px-4 py-2 border-2 border-gray-900 bg-white mb-6 inline-block">
                  <span className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                    Technology Solutions
                  </span>
                </div>
              </div>
            </div>

            <h1
              className={`text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 mb-2 leading-[0.9] tracking-tight transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              PUMPS
              <br />
              <span className="relative inline-block">
                BY TECHNOLOGY
              </span>
            </h1>

            {/* Subtitle */}
            <div
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              <p className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 leading-relaxed">
                Pumps with magnetic drive or mechanical seal
              </p>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                High performance and reliability that live up to expectations.
              </p>
            </div>

            {/* Animated Description */}
            <div
              className={`max-w-2xl transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              
            </div>

            {/* Selection Text */}
            <div
              className={`mt-6 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
             
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '1000ms' }}
        >
          <div className="flex flex-col items-center gap-2">
          </div>
        </div>
      </section>

      {/* Technology Grid Section */}
      <section ref={sectionRef} className="relative py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12 md:mb-16">
            <div className="w-16 h-px bg-gray-900 mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Select Your Technology
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pumpTechnologies.map((technology, index) => (
              <Link
                key={technology.id}
                href={`/pumps-by-technology/${technology.slug}`}
                className="group relative bg-white border-2 border-gray-200 p-8 md:p-10 transition-all duration-300 hover:border-gray-900 hover:shadow-xl"
                style={{
                  animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 0.2}s both` : 'none'
                }}
              >
                {/* Image Placeholder */}
                <div className="mb-6 aspect-video bg-gray-100 flex items-center justify-center group-hover:bg-gray-50 transition-colors">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-2 border-2 border-gray-300 flex items-center justify-center group-hover:border-gray-900 transition-colors">
                      <svg className="w-10 h-10 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-xs text-gray-400">Image</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                      {technology.name}
                    </h3>
                    <div className="inline-block px-4 py-2 border-2 border-gray-900 bg-white group-hover:bg-gray-900 transition-colors duration-300">
                      <span className="text-sm font-bold text-gray-900 uppercase tracking-wide group-hover:text-white transition-colors duration-300">
                        with {technology.feature}
                      </span>
                    </div>
                  </div>

                  <p className="text-base text-gray-600 leading-relaxed">
                    {technology.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scrollDown {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(100%);
            opacity: 0;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <ContactSection />
    </div>
  );
}

