'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const testimonials = [
    {
      id: 1,
      quote: "SIMCO's volumetric vane pumps have been instrumental in our coffee production line. The reliability and precision of their mechanical seal pumps ensure consistent quality in every batch.",
      author: "Michael Chen",
      position: "Production Manager",
      company: "Premium Coffee Solutions",
      industry: "Food & Beverage",
      // Image paths - replace with actual images
      authorImage: null, // "/images/testimonials/michael-chen.jpg"
      companyLogo: null, // "/images/logos/premium-coffee.png"
      companyImage: null // "/images/companies/coffee-production.jpg"
    },
    {
      id: 2,
      quote: "We've been using SIMCO pumps in our water purification systems for over 5 years. The magnetic drive technology eliminates leakage concerns completely.",
      author: "Sarah Johnson",
      position: "Engineering Director",
      company: "AquaPure Technologies",
      industry: "Water Treatment",
      authorImage: null,
      companyLogo: null,
      companyImage: null
    },
    {
      id: 3,
      quote: "The chemical mixture pumps from SIMCO have exceeded our expectations. Their robust design handles our demanding industrial applications perfectly.",
      author: "David Rodriguez",
      position: "Operations Lead",
      company: "Advanced Chemical Processing",
      industry: "Industrial",
      authorImage: null,
      companyLogo: null,
      companyImage: null
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
              Trusted by industry
              <br />
              <span className="text-gray-600">leaders worldwide</span>
            </h2>
            <div className="mt-6 w-16 h-px bg-gray-900" />
          </div>
        </div>

        {/* Main Testimonial Content */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white border border-gray-200 overflow-hidden">
            {/* Left Side - Company/Application Image */}
            <div className="relative min-h-[400px] lg:min-h-[600px] bg-gray-900 order-2 lg:order-1">
              <div className="absolute inset-0 bg-gray-800">
                {currentTestimonial.companyImage ? (
                  <Image
                    src={currentTestimonial.companyImage}
                    alt={`${currentTestimonial.company} facility`}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-700">
                    <div className="text-center p-12">
                      <div className="w-24 h-24 mx-auto mb-4 border-2 border-white/20 flex items-center justify-center">
                        <svg className="w-12 h-12 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-sm text-white/60">Company Image</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Industry Badge Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-900/90 to-transparent">
                <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20">
                  <span className="text-xs font-medium text-white uppercase tracking-wider">
                    {currentTestimonial.industry}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side - Testimonial Content */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center order-1 lg:order-2">
              <div
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Quote Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 border-2 border-gray-900 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-gray-900"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l1.017 2.193c-3.312.906-5.701 3.926-5.701 7.609v5h7v7h-12zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l1.017 2.193c-3.312.906-5.701 3.926-5.701 7.609v5h7v7h-7z" />
                    </svg>
                  </div>
                </div>

                {/* Quote Text */}
                <blockquote className="mb-10">
                  <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-900 leading-relaxed">
                    {currentTestimonial.quote}
                  </p>
                </blockquote>

                {/* Author Section */}
                <div className="pt-8 border-t-2 border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    {/* Author Image */}
                    <div className="w-16 h-16 rounded-full border-2 border-gray-900 overflow-hidden bg-gray-100 shrink-0">
                      {currentTestimonial.authorImage ? (
                        <Image
                          src={currentTestimonial.authorImage}
                          alt={currentTestimonial.author}
                          width={64}
                          height={64}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-200">
                          <span className="text-lg font-bold text-gray-400">
                            {currentTestimonial.author.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-lg font-bold text-gray-900 mb-1">
                        {currentTestimonial.author}
                      </div>
                      <div className="text-sm text-gray-600">
                        {currentTestimonial.position}
                      </div>
                    </div>
                  </div>

                  {/* Company Logo/Name */}
                  <div className="flex items-center gap-3">
                    {currentTestimonial.companyLogo ? (
                      <div className="w-24 h-12 relative">
                        <Image
                          src={currentTestimonial.companyLogo}
                          alt={currentTestimonial.company}
                          fill
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="text-base font-semibold text-gray-900">
                        {currentTestimonial.company}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Previous Button */}
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 border-2 border-gray-900 flex items-center justify-center hover:bg-gray-900 transition-all duration-200 group"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-5 h-5 text-gray-900 group-hover:text-white transition-colors duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Testimonial Indicators */}
            <div className="flex items-center gap-3">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`group transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-12 h-1 bg-gray-900'
                      : 'w-8 h-1 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 border-2 border-gray-900 flex items-center justify-center hover:bg-gray-900 transition-all duration-200 group"
              aria-label="Next testimonial"
            >
              <svg
                className="w-5 h-5 text-gray-900 group-hover:text-white transition-colors duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Company Logos Strip (Optional) */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wider text-center mb-8">
              Trusted by leading companies
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex items-center justify-center h-12"
                >
                  {testimonial.companyLogo ? (
                    <div className="relative w-32 h-12">
                      <Image
                        src={testimonial.companyLogo}
                        alt={testimonial.company}
                        fill
                        className="object-contain grayscale"
                      />
                    </div>
                  ) : (
                    <div className="text-sm font-semibold text-gray-400 text-center">
                      {testimonial.company}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
