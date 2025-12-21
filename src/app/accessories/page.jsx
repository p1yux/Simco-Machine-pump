'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { accessoryCategories, featuredAccessories } from '@/data/accessoriesData';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function AccessoriesPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const heroRef = useRef(null);
  const categoriesRef = useRef(null);
  const featuredRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const observers = [
      { ref: heroRef, threshold: 0.1 },
      { ref: categoriesRef, threshold: 0.1 },
      { ref: featuredRef, threshold: 0.1 },
    ].map(({ ref, threshold }) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsVisible(true);
            }
          });
        },
        { threshold }
      );
      if (ref.current) {
        observer.observe(ref.current);
      }
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-[75vh] flex items-center bg-white overflow-hidden border-b border-gray-200"
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-white" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="lg:col-span-7">
              {/* Badge */}
              <div className="mb-6">
                <div
                  className={`inline-block transition-all duration-700 ${
                    isMounted && isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: '100ms' }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gray-900 bg-white">
                    <div className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
                    <span className="text-xs font-medium text-gray-900 uppercase tracking-widest">
                      Pump Accessories
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Title */}
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight transition-all duration-700 ${
                  isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                Accessories
              </h1>

              {/* Divider */}
              <div
                className={`w-16 h-px bg-gray-900 mb-8 transition-all duration-700 ${
                  isMounted && isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}
                style={{ transitionDelay: '300ms' }}
              />

              {/* Description */}
              <div
                className={`max-w-xl transition-all duration-700 ${
                  isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
                  Enhance your pump system with precision-engineered accessories designed for optimal performance and reliability.
                </p>
              </div>

              {/* Key Points */}
              <div
                className={`space-y-4 transition-all duration-700 ${
                  isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: '500ms' }}
              >
                {[
                  'Universal compatibility',
                  'Precision engineering',
                  'Long-lasting quality'
                ].map((point, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-gray-900 rounded-full flex-shrink-0" />
                    <span className="text-base text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div className="lg:col-span-5 hidden lg:block">
              <div
                className={`relative transition-all duration-700 ${
                  isMounted && isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                {/* Decorative Grid */}
                <div className="relative aspect-square border-2 border-gray-900 p-8 bg-white">
                  <div className="absolute inset-0 border border-gray-200 m-4" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-3 gap-4 w-full h-full p-6">
                      {[...Array(9)].map((_, i) => (
                        <div
                          key={i}
                          className="border border-gray-200 bg-gray-50 transition-all duration-500 hover:bg-gray-900 hover:border-gray-900"
                          style={{
                            animationDelay: `${700 + i * 50}ms`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section 
        ref={categoriesRef}
        className="relative py-20 md:py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-16">
            <div
              className={`transition-all duration-700 ${
                isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight tracking-tight">
                Accessory Categories
              </h2>
              <div className="w-20 h-px bg-gray-900 mt-6" />
            </div>
          </div>

          {/* Modern Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {accessoryCategories.map((category, index) => (
              <Link
                key={category.id}
                href={`/accessories/${category.slug}`}
                onMouseEnter={() => setHoveredCard(category.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative bg-white border-2 border-gray-200 overflow-hidden transition-all duration-500 hover:border-gray-900 hover:shadow-2xl ${
                  isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: `${200 + index * 100}ms`,
                  transform: hoveredCard === category.id ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)'
                }}
              >
                {/* Image/Icon Section */}
                <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent" />
                  <div className="relative z-10 text-6xl transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    {category.icon}
                  </div>
                  <div className="absolute inset-0 bg-gray-900 opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Arrow Indicator */}
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-900 uppercase tracking-wider">
                    <span>Explore</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300"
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

                {/* Hover Border Effect */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Accessories Section */}
      <section 
        ref={featuredRef}
        className="relative py-24 md:py-32 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-12">
            <div
              className={`transition-all duration-700 ${
                isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
                Featured Accessories
              </h2>
              <div className="w-16 h-px bg-gray-900 mt-4" />
            </div>
          </div>

          {/* Featured Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredAccessories.map((accessory, index) => (
              <div
                key={accessory.id}
                className={`group relative bg-white border-2 border-gray-200 overflow-hidden transition-all duration-500 hover:border-gray-900 hover:shadow-2xl ${
                  isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                {/* Image */}
                <div className="relative h-64 bg-gray-100 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 border-2 border-gray-300 flex items-center justify-center group-hover:border-gray-900 transition-colors">
                        <svg className="w-12 h-12 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-xs text-gray-500">Accessory Image</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {accessory.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                    {accessory.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                    {accessory.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {accessory.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="pt-6 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                        Learn More
                      </span>
                      <svg
                        className="w-5 h-5 text-gray-900 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2"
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
                </div>

                {/* Hover Indicator */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      

      <ContactSection />
    </div>
  );
}


