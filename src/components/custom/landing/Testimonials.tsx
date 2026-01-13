"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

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
      quote:
        "Nuert's volumetric vane pumps have been instrumental in our coffee production line. The reliability and precision of their mechanical seal pumps ensure consistent quality in every batch.",
      author: "Michael Chen",
      position: "Production Manager",
      company: "Premium Coffee Solutions",
      industry: "Food & Beverage",
      companyImage: "/macchine-caffe.webp",
    },
    {
      id: 2,
      quote:
        "We've been using Nuert pumps in our water purification systems for over 5 years. The magnetic drive technology eliminates leakage concerns completely.",
      author: "Sarah Johnson",
      position: "Engineering Director",
      company: "AquaPure Technologies",
      industry: "Water Treatment",
      companyImage: "/pompe-depurazione-acqua.webp",
    },
    {
      id: 3,
      quote:
        "The chemical mixture pumps from Nuert have exceeded our expectations. Their robust design handles our demanding industrial applications perfectly.",
      author: "David Rodriguez",
      position: "Operations Lead",
      company: "Advanced Chemical Processing",
      industry: "Industrial",
      companyImage: "/pompe-miscele-chimiche.webp",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-steel-blue" />
              <span className="text-xs font-bold text-steel-blue uppercase tracking-[0.3em]">
                Case Studies
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight tracking-tight">
              Operational
              <br />
              <span className="text-gray-400">Excellence.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={prevTestimonial}
              className="w-14 h-14 border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all group"
            >
              <svg
                className="w-6 h-6 text-gray-400 group-hover:text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextTestimonial}
              className="w-14 h-14 border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all group"
            >
              <svg
                className="w-6 h-6 text-gray-400 group-hover:text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] bg-white border border-gray-100 shadow-2xl shadow-gray-200/50 min-h-[500px]">
            {/* Content Side */}
            <div className="p-8 md:p-16 flex flex-col justify-center">
              <div className="mb-8">
                <svg
                  className="w-10 h-10 text-steel-blue/20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l1.017 2.193c-3.312.906-5.701 3.926-5.701 7.609v5h7v7h-12zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l1.017 2.193c-3.312.906-5.701 3.926-5.701 7.609v5h7v7h-7z" />
                </svg>
              </div>

              <blockquote className="mb-12">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-900 leading-relaxed">
                  "{currentTestimonial.quote}"
                </p>
              </blockquote>

              <div className="flex items-center gap-6 pt-10 border-t border-gray-50">
                <div>
                  <h4 className="text-lg font-heading font-bold text-gray-900">
                    {currentTestimonial.author}
                  </h4>
                  <p className="text-xs text-industrial-grey uppercase tracking-widest">
                    {currentTestimonial.position} — {currentTestimonial.company}
                  </p>
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative min-h-[300px] lg:min-h-full bg-gray-50">
              {currentTestimonial.companyImage && (
                <Image
                  src={currentTestimonial.companyImage}
                  alt={currentTestimonial.company}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              )}
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 border border-white/20">
                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-widest">
                  {currentTestimonial.industry}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-12 justify-center lg:justify-start">
            {testimonials.map((_, index) => (
              <div
                key={index}
                className={`h-1 transition-all duration-500 ${
                  index === currentIndex
                    ? "w-12 bg-steel-blue"
                    : "w-4 bg-gray-100"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
