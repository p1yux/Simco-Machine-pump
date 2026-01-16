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
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const testimonials = [
    {
      id: 1,
      quote:
        "Simco's volumetric vane pumps have been instrumental in our production line. The reliability and precision of their mechanical seal units ensure consistent quality in every cycle.",
      author: "Michael Chen",
      position: "Principal Engineer",
      company: "Fluid Dynamics Ltd",
      industry: "System_Integration",
      code: "REF_SC_01",
    },
    {
      id: 2,
      quote:
        "We've integrated Simco components into our purification infrastructure for over a decade. Their magnetic drive architecture is the industry benchmark for zero-leak performance.",
      author: "Sarah Johnson",
      position: "Director of Operations",
      company: "Global Water Systems",
      industry: "Purification",
      code: "REF_SC_02",
    },
  ];

  const current = testimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-white overflow-hidden border-t border-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-24 items-end mb-20">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-px bg-gray-900" />
              <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[.4em]">
                Validation_Reports
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-heading font-bold text-gray-900 leading-[0.9] tracking-tighter">
              Performance <br />
              <span className="font-serif italic font-normal text-gray-400">
                Validated.
              </span>
            </h2>
          </div>

          <div className="flex justify-between items-end">
            <div className="flex gap-4">
              <button
                onClick={() =>
                  setCurrentIndex(
                    (prev) =>
                      (prev - 1 + testimonials.length) % testimonials.length
                  )
                }
                className="w-16 h-16 border border-gray-100 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-500 group"
              >
                <svg
                  className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={() =>
                  setCurrentIndex((prev) => (prev + 1) % testimonials.length)
                }
                className="w-16 h-16 border border-gray-100 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-500 group"
              >
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
            <div className="hidden md:block text-right">
              <span className="text-[10px] font-mono text-gray-300 uppercase tracking-widest block mb-2">
                Record_Count
              </span>
              <span className="text-2xl font-heading font-bold text-gray-900">
                {currentIndex + 1} / {testimonials.length}
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div
            className={`grid lg:grid-cols-1 border border-gray-50 bg-white p-12 md:p-20 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.03)] transition-all duration-700 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute top-10 right-10 text-[10px] font-mono text-gray-200">
              {current.code}
            </div>

            <div className="max-w-4xl">
              <blockquote className="mb-16">
                <p className="text-3xl md:text-5xl font-serif italic text-gray-900 leading-[1.1] tracking-tight">
                  "{current.quote}"
                </p>
              </blockquote>

              <div className="flex flex-col md:flex-row md:items-center gap-10 pt-10 border-t border-gray-50">
                <div>
                  <h4 className="text-xl font-heading font-bold text-gray-900 mb-1">
                    {current.author}
                  </h4>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      {current.position}
                    </span>
                    <div className="w-1 h-1 rounded-full bg-gray-200" />
                    <span className="text-[10px] font-bold text-gray-900 uppercase tracking-widest">
                      {current.company}
                    </span>
                  </div>
                </div>
                <div className="md:ml-auto">
                  <div className="px-4 py-2 border border-gray-100 inline-block">
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">
                      {current.industry}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex gap-1">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={`h-0.5 transition-all duration-700 ${
                  i === currentIndex ? "w-24 bg-gray-900" : "w-12 bg-gray-100"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
