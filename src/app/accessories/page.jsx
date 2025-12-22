'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { accessoryCategories, featuredAccessories } from '@/data/accessoriesData';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function AccessoriesPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const heroRef = useRef(null);
  const categoriesRef = useRef(null);
  const featuredRef = useRef(null);
  const [dynamicAccessories, setDynamicAccessories] = useState([]);

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
    loadAccessories();
  }, []);

  const loadAccessories = async () => {
    try {
      const snap = await getDocs(collection(db, 'accessories'));
      const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      // newest first if timestamp exists
      data.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0;
        const bTime = b.createdAt?.toMillis?.() || 0;
        return bTime - aTime;
      });
      setDynamicAccessories(data);
    } catch (err) {
      console.error('Failed to load accessories:', err);
    }
  };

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
        className="relative min-h-[75vh] flex items-center overflow-hidden border-b border-gray-200 bg-white"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{ backgroundImage: "url('/accessori/1.webp')" }}
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/50 to-white/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-block transition-all duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gray-900 bg-white">
                <div className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
                <span className="text-xs font-medium text-gray-900 uppercase tracking-widest">
                  Accessories
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight">
              Accessories
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
              Accessories for volumetric vane pumps
            </h2>

            <div className="w-16 h-px bg-gray-900 mb-8" />

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
              Discover the accessories we produce for our pumps. In addition to providing a wide range of complete electric pumps, we have developed a series of accessories to complete and improve the performance of our products.
            </p>
          </div>
        </div>
      </section>

      {/* Accessories from Firestore */}
      <section 
        ref={featuredRef}
        className="relative py-24 md:py-32 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <div
              className={`transition-all duration-700 ${
                isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
                Accessories
              </h2>
              <div className="w-16 h-px bg-gray-900 mt-4" />
            </div>
          </div>

          {dynamicAccessories.length === 0 ? (
            <p className="text-gray-600">No accessories available yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dynamicAccessories.map((item, index) => {
                const mainImage =
                  Array.isArray(item.images) && item.images.length > 0
                    ? item.images[0]
                    : item.image;
                return (
                  <Link
                    key={item.id}
                    href={`/accessories/${item.id}`}
                    className={`group relative bg-white border-2 border-gray-200 overflow-hidden transition-all duration-500 hover:border-gray-900 hover:shadow-2xl ${
                      isMounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: `${200 + index * 100}ms` }}
                  >
                    {mainImage && (
                      <div className="relative h-56 bg-gray-100 overflow-hidden flex items-center justify-center">
                        <Image
                          src={mainImage}
                          alt={item.name || item.title}
                          fill
                          className="object-contain object-center"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="p-8 space-y-3">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
                        {item.name || item.title}
                      </h3>
                      {item.title && item.title !== item.name && (
                        <p className="text-sm text-gray-600">{item.title}</p>
                      )}
                      {item.about && (
                        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                          {item.about}
                        </p>
                      )}
                    </div>
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      

      <ContactSection />
    </div>
  );
}


