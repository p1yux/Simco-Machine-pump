'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Image from 'next/image';
import Link from 'next/link';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function AccessoryDetailPage() {
  const params = useParams();
  const [accessory, setAccessory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    loadAccessory();
  }, [params.accessory]);

  const loadAccessory = async () => {
    try {
      const snap = await getDocs(collection(db, 'accessories'));
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() } as any));
      const found = items.find(
        (i) =>
          i.id === params.accessory ||
          (i.name && i.name.toLowerCase().replace(/\s+/g, '-') === params.accessory) ||
          (i.title && i.title.toLowerCase().replace(/\s+/g, '-') === params.accessory)
      );
      setAccessory(found || null);
      setCurrentImageIndex(0);
    } catch (err) {
      console.error('Failed to load accessory:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-600">Loading accessory...</p>
      </div>
    );
  }

  if (!accessory) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6 text-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Accessory not found</h1>
          <p className="text-gray-600 mb-6">Please check the link or go back.</p>
          <Link
            href="/accessories"
            className="inline-block px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium"
          >
            Back to Accessories
          </Link>
        </div>
      </div>
    );
  }

  const images =
    Array.isArray(accessory.images) && accessory.images.length > 0
      ? accessory.images
      : accessory.image
      ? [accessory.image]
      : [];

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
            {/* Left - Carousel */}
            {images.length > 0 && (
              <div
                className={`relative w-full aspect-square bg-gray-100 border-2 border-gray-900 overflow-hidden transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: '150ms' }}
              >
                <Image
                  src={images[currentImageIndex]}
                  alt={accessory.name || accessory.title}
                  fill
                  className="object-contain object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-gray-900 bg-white/90 text-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-200"
                      aria-label="Previous image"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-gray-900 bg-white/90 text-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-200"
                      aria-label="Next image"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
                      {images.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-all duration-200 ${
                            idx === currentImageIndex ? 'bg-gray-900 w-4' : 'bg-gray-400 hover:bg-gray-600'
                          }`}
                          aria-label={`Go to image ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Right - Content */}
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-block px-4 py-2 border-2 border-gray-900 bg-white mb-6">
                <span className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                  Accessory
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-[1.1] tracking-tight">
                {accessory.name || accessory.title}
              </h1>

              {accessory.title && accessory.title !== accessory.name && (
                <h2 className="text-xl md:text-2xl text-gray-600 mb-4">{accessory.title}</h2>
              )}

              {accessory.about && (
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                  {accessory.about}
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

      <ContactSection />
    </div>
  );
}


