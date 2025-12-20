'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden">
      <div className="absolute inset-0">
        {/* Background Image - Replace with actual pump image */}
        <div className="absolute inset-0 bg-gray-100">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/80" />
          {/* Placeholder for hero image - replace with Next.js Image component */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
            <div className="h-full w-full bg-gray-200 flex items-center justify-center">
              <div className="text-center p-12">
                <div className="w-32 h-32 mx-auto mb-4 border-2 border-gray-300 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-500">Hero Image Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 lg:py-32">
        <div className="max-w-2xl">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="inline-block mb-8">
              <div className="px-4 py-2 border border-gray-900 bg-white">
                <span className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                  Since 1988
                </span>
              </div>
            </div>
          </div>

          <h1
            className={`text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Volumetric
            <br />
            Vane Pumps
          </h1>

          <div
            className={`space-y-4 text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <p>
              We strive to excel on a daily basis by listening to and understanding our customers' needs.
            </p>
            <p>
              We support companies as partners and suppliers of cutting-edge products, designed with innovative, customized technological solutions that respect both humans and the environment.
            </p>
          </div>

          <div
            className={`mt-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="w-20 h-px bg-gray-900" />
          </div>
        </div>
      </div>
    </section>
  );
}
