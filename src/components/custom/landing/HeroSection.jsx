'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    '/_89x0009.webp',
    '/slider-01.webp',
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Auto-scroll images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden">
      <div className="absolute inset-0">
        {/* Background Image - Replace with actual pump image */}
        <div className="absolute inset-0 bg-gray-100">
          {/* Auto-scrolling image carousel */}
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 overflow-hidden z-0">
            <div className="relative h-full w-full">
              {images.map((image, index) => (
                <div
                  key={image}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentImageIndex 
                      ? 'opacity-100' 
                      : 'opacity-0'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Pump image ${index + 1}`}
                    fill
                    className="object-cover object-center"
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={90}
                  />
                  <div className="absolute inset-0 bg-gradient-to-l" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Gradient overlay for text readability - only on left side */}
          <div className="absolute left-0 top-0 bottom-0 w-full lg:w-1/2 bg-gradient-to-r from-white via-white/90 to-transparent z-10 pointer-events-none" />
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
