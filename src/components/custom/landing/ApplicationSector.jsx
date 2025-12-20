'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

export default function ApplicationSector() {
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

  const pumpTypes = [
    { 
      id: 1, 
      name: 'Coffee Machine Pumps', 
      slug: 'coffee-machine-pumps',
      category: 'Beverage'
    },
    { 
      id: 2, 
      name: 'Food Liquids Pumps', 
      slug: 'food-liquids-pumps',
      category: 'Food Processing'
    },
    { 
      id: 3, 
      name: 'Nebulizer Pumps', 
      slug: 'nebulizer-pumps',
      category: 'Medical'
    },
    { 
      id: 4, 
      name: 'Water Purification Pumps', 
      slug: 'water-purification-pumps',
      category: 'Water Treatment'
    },
    { 
      id: 5, 
      name: 'Chemical Mixture Pumps', 
      slug: 'chemical-mixture-pumps',
      category: 'Industrial'
    },
    { 
      id: 6, 
      name: 'Steam Generators Pumps', 
      slug: 'steam-generators-pumps',
      category: 'Energy'
    },
    { 
      id: 7, 
      name: 'Cooling Circuits Pumps', 
      slug: 'cooling-circuits-pumps',
      category: 'HVAC'
    },
    { 
      id: 8, 
      name: 'Car Wash Systems Pumps', 
      slug: 'car-wash-systems-pumps',
      category: 'Automotive'
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12 md:mb-16">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
              Find the ideal rotary pump for your
              <br />
              <span className="text-gray-600">Application sector</span>
            </h2>
            <div className="mt-6 w-16 h-px bg-gray-900" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pumpTypes.map((pump, index) => (
            <Link
              key={pump.id}
              href={`/pump-by-sector/${pump.slug}`}
              className={`group relative bg-white border border-gray-200 p-6 transition-all duration-300 hover:border-gray-900 hover:shadow-lg ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 50}ms` }}
            >
              {/* Image Placeholder */}
              <div className="mb-4 aspect-square bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-2 border border-gray-300 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
