'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function PumpsBySectorPage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const pumpTypes = [
    { 
      id: 1, 
      name: 'Coffee Machine Pumps', 
      slug: 'coffee-machine-pumps',
      category: 'Beverage',
      description: 'Precision pumps for commercial and industrial coffee systems'
    },
    { 
      id: 2, 
      name: 'Food Liquids Pumps', 
      slug: 'food-liquids-pumps',
      category: 'Food Processing',
      description: 'Hygienic solutions for food-grade liquid handling'
    },
    { 
      id: 3, 
      name: 'Nebulizer Pumps', 
      slug: 'nebulizer-pumps',
      category: 'Medical',
      description: 'Reliable pumps for medical nebulization systems'
    },
    { 
      id: 4, 
      name: 'Water Purification Pumps', 
      slug: 'water-purification-pumps',
      category: 'Water Treatment',
      description: 'Efficient pumps for water filtration and purification'
    },
    { 
      id: 5, 
      name: 'Chemical Mixture Pumps', 
      slug: 'chemical-mixture-pumps',
      category: 'Industrial',
      description: 'Robust pumps for chemical processing applications'
    },
    { 
      id: 6, 
      name: 'Steam Generators Pumps', 
      slug: 'steam-generators-pumps',
      category: 'Energy',
      description: 'High-performance pumps for steam generation systems'
    },
    { 
      id: 7, 
      name: 'Cooling Circuits Pumps', 
      slug: 'cooling-circuits-pumps',
      category: 'HVAC',
      description: 'Efficient circulation pumps for cooling systems'
    },
    { 
      id: 8, 
      name: 'Car Wash Systems Pumps', 
      slug: 'car-wash-systems-pumps',
      category: 'Automotive',
      description: 'Durable pumps for commercial car wash operations'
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
                    Explore Our Solutions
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
                BY SECTOR
                {/* <span
                  className={`absolute bottom-0 left-0 h-2 bg-gray-900 transition-all duration-1000 ${
                    isVisible ? 'w-full' : 'w-0'
                  }`}
                  style={{ transitionDelay: '800ms' }}
                /> */}
              </span>
            </h1>

            {/* Animated Description */}
            <div
              className={`max-w-2xl transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-4">
                Discover our comprehensive range of volumetric vane pumps designed for specific industrial applications. Each solution is engineered to meet the unique demands of your sector.
              </p>
            </div>

            {/* Animated Stats */}
            <div
              className={`grid grid-cols-3 gap-6 mt-10 transition-all duration-1000 ${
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
            {/* <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll</span> */}
            
          </div>
        </div>
      </section>

      {/* Pumps Grid Section */}
      <section ref={sectionRef} className="relative py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12 md:mb-16">
            <div className="w-16 h-px bg-gray-900 mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Select Your Sector
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pumpTypes.map((pump, index) => (
              <Link
                key={pump.id}
                href={`/pump-by-sector/${pump.slug}`}
                className="group relative bg-white border-2 border-gray-200 p-6 transition-all duration-300 hover:border-gray-900 hover:shadow-xl"
                style={{
                  animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 0.1}s both` : 'none'
                }}
              >
                {/* Image Placeholder */}
                <div className="mb-4 aspect-square bg-gray-100 flex items-center justify-center group-hover:bg-gray-50 transition-colors">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 border border-gray-300 flex items-center justify-center group-hover:border-gray-900 transition-colors">
                      <svg className="w-8 h-8 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-xs text-gray-400">Image</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {pump.category}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                    {pump.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {pump.description}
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
        <ContactSection/>
    </div>
  );
}

