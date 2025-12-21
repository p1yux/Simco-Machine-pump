'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

export default function ContactSection() {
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

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-gray-900 bg-white overflow-hidden">
          {/* Left Side - Content */}
          <div className="p-12 md:p-16 lg:p-20 flex flex-col justify-center">
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
                You did not find
                <br />
                <span className="text-gray-600">what you were looking for?</span>
              </h2>
              
              <div className="w-16 h-px bg-gray-900 mb-8" />
              
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10 max-w-xl">
                In addition to the pumps available in the catalog, we create customized solutions designed to meet your needs. Contact us for more information.
              </p>

              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-4 px-8 py-4 border-2 border-gray-900 bg-white text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <span>Contact Us</span>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200"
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
              </Link>
            </div>
          </div>

          {/* Right Side - Visual Element */}
          <div className="relative bg-gray-50 border-l-2 border-gray-900 min-h-[400px] lg:min-h-[600px]">
            <div
              className={`absolute inset-0 transition-all duration-700 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              {/* Decorative Elements */}
              <div className="absolute top-12 right-12 w-32 h-32 border-2 border-gray-900" />
              <div className="absolute bottom-12 left-12 w-24 h-24 border-2 border-gray-900" />
              
              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 border-2 border-gray-900 flex items-center justify-center mx-auto mb-6">
                    <svg
                      className="w-10 h-10 text-gray-900"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  
                  <div className="space-y-4 max-w-xs mx-auto">
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-2 h-2 bg-gray-900" />
                      <span className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                        Custom Solutions
                      </span>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-2 h-2 bg-gray-900" />
                      <span className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                        Expert Consultation
                      </span>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-2 h-2 bg-gray-900" />
                      <span className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                        Quick Response
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
