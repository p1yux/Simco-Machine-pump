'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Image from 'next/image';
import Link from 'next/link';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function PumpDetailPage() {
  const params = useParams();
  const [pump, setPump] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    loadPump();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.pump]);

  const loadPump = async () => {
    try {
      // Try to find pump by ID (if it's a Firestore document ID)
      const pumpsSnapshot = await getDocs(collection(db, 'pumps'));
      const pumps = pumpsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data() as any,
      }));

      // Try to find by ID first, then by slug/name
      const foundPump = pumps.find(
        p => p.id === params.pump || 
        p.name?.toLowerCase().replace(/\s+/g, '-') === params.pump ||
        p.title?.toLowerCase().replace(/\s+/g, '-') === params.pump
      );

      const pumpData = foundPump || null;
      setPump(pumpData);
      setCurrentImageIndex(0);
    } catch (err) {
      console.error('Failed to load pump:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading pump details...</p>
        </div>
      </div>
    );
  }

  if (!pump) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Pump Not Found</h1>
          <p className="text-gray-600 mb-6">The pump you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/pumps-by-technology"
            className="inline-block px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium"
          >
            Back to Pumps
          </Link>
        </div>
      </div>
    );
  }

  const images = Array.isArray(pump.images) && pump.images.length > 0
    ? pump.images
    : (pump.image ? [pump.image] : []);

  const handleNextImage = () => {
    if (!images.length) return;
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    if (!images.length) return;
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-white overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image Carousel */}
            {images.length > 0 && (
              <div
                className={`relative w-full aspect-square bg-gray-100 border-2 border-gray-900 overflow-hidden transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: '150ms' }}
              >
                {/* Current image */}
                <Image
                  src={images[currentImageIndex]}
                  alt={pump.name || pump.title}
                  fill
                  className="object-cover object-center transition-opacity duration-500"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />

                {/* Gradient overlay for subtle depth */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10" />

                {/* Navigation arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-gray-900 bg-white/90 text-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-200"
                      aria-label="Previous image"
                    >
                      <svg
                        className="w-5 h-5"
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
                    <button
                      type="button"
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-gray-900 bg-white/90 text-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-200"
                      aria-label="Next image"
                    >
                      <svg
                        className="w-5 h-5"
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
                  </>
                )}

                {/* Dots indicator */}
                {images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          idx === currentImageIndex
                            ? 'bg-gray-900 w-4'
                            : 'bg-gray-400 hover:bg-gray-600'
                        }`}
                        aria-label={`Go to image ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Right Column - Content */}
            <div className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="mb-6">
                <div className="inline-block px-4 py-2 border-2 border-gray-900 bg-white mb-6">
                  <span className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                    Pump Details
                  </span>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight">
                {pump.name || pump.title}
              </h1>

              {pump.title && pump.title !== pump.name && (
                <h2 className="text-xl md:text-2xl text-gray-600 mb-6">
                  {pump.title}
                </h2>
              )}

              <div className="w-16 h-px bg-gray-900 mb-8" />

              {pump.about && (
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
                  {pump.about}
                </p>
              )}
              <a
                href="#contact-section"
                className="inline-flex items-center gap-3 px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-semibold"
              >
                Get a Quote
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20 md:py-32 bg-gray-600">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Sectors */}
            {pump.sectors && pump.sectors.length > 0 && (
              <div className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '300ms' }}>
                <h3 className="text-2xl font-medium text-white mb-6 uppercase tracking-tight">
                  Application Sectors
                </h3>
                <div className="space-y-3">
                  {pump.sectors.map((sector, index) => (
                    <div
                      key={index}
                      className="px-6 py-4 border-2 border-gray-200 hover:border-gray-900 transition-colors"
                    >
                      <span className="text-base font-medium text-white">
                        {sector.charAt(0).toUpperCase() + sector.slice(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Flow Rates */}
            {pump.flowRates && pump.flowRates.length > 0 && (
              <div className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '400ms' }}>
                <h3 className="text-2xl font-medium text-white mb-6 uppercase tracking-tight">
                  Flow Rates
                </h3>
                <div className="space-y-3">
                  {pump.flowRates.map((rate, index) => (
                    <div
                      key={index}
                      className="px-6 py-4 border-2 border-gray-200 hover:border-gray-900 transition-colors"
                    >
                      <span className="text-base font-medium text-white">
                        {rate}L/h
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

