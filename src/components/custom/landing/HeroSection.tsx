'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [pumps, setPumps] = useState([]);
  const [currentPumpIndex, setCurrentPumpIndex] = useState(0);
  const [loadingPumps, setLoadingPumps] = useState(true);
  const flowRateLabel = (rates) => {
    if (!Array.isArray(rates) || rates.length === 0) return 'Flow rate not specified';

    const numbers = rates
      .flatMap((rate) => {
        if (typeof rate === 'number') return [rate];
        if (typeof rate === 'string') {
          const matches = rate.match(/[\d.]+/g);
          return matches ? matches.map(Number) : [];
        }
        return [];
      })
      .filter((n) => Number.isFinite(n));

    if (numbers.length === 0) {
      return rates[0];
    }

    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    return min === max ? `${min}` : `${min} - ${max}`;
  };

  const pumpSlug = (pump) => {
    if (pump?.id) return pump.id; // keep Firestore doc IDs exact (case-sensitive)

    const base = pump?.slug || pump?.name || pump?.title;
    if (!base) return 'pump';
    return base
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'pump';
  };

  const images = [
    '/hero1.jpg',
    '/hero2.jpg',
    '/hero3.jpg',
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

  // Load featured pumps (latest 3)
  useEffect(() => {
    const loadPumps = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'pumps'));
        const pumpsData = snapshot.docs
          .map((doc) => ({
            id: doc.id,
            ...doc.data() as any,
          }))
          .sort((a, b) => {
            const aTime = a.createdAt?.toMillis?.() || 0;
            const bTime = b.createdAt?.toMillis?.() || 0;
            return bTime - aTime;
          })
          .slice(0, 3);

        setPumps(pumpsData);
      } catch (error) {
        console.error('Failed to load pumps', error);
      } finally {
        setLoadingPumps(false);
      }
    };

    loadPumps();
  }, []);

  // Cycle through pumps
  useEffect(() => {
    if (pumps.length === 0) return;

    const interval = setInterval(() => {
      setCurrentPumpIndex((prev) => (prev + 1) % pumps.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [pumps.length]);

  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden">
      <div className="absolute inset-0">
        {/* Background Image - Replace with actual pump image */}
        <div className="absolute inset-0 bg-gray-100">
          {/* Auto-scrolling image carousel */}
          <div
            className="absolute inset-0 overflow-hidden z-0 will-change-transform"
            // data-parallax="0.06"
          >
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
                    sizes="100vw"
                    quality={90}
                  />
                  <div className="absolute inset-0 bg-gradient-to-l" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Gradient overlay for text readability - only on left side */}
          <div className="absolute left-0 top-0 bottom-0 w-full bg-gradient-to-r from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 lg:py-32">
        <div className="grid gap-10 lg:gap-12 lg:grid-cols-[1.15fr_0.85fr] items-center">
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
                    Trusted by Industries
                  </span>
                </div>
              </div>
            </div>

            <h1
              className={`text-5xl md:text-6xl lg:text-7xl font-medium text-white mb-6 leading-[1.1] tracking-tight transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              High-Performance
              <br />
              Rotary Pumps
            </h1>

            <div
              className={`space-y-4 text-lg md:text-xl text-white leading-relaxed max-w-xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <p>
                We collaborate with companies to deliver innovative, customized technological solutions that prioritize both people and the environment.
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

          <div className="relative w-full max-w-xl lg:max-w-none mx-auto">
            <div className="absolute -inset-3 bg-white/10 blur-2xl rounded-3xl" aria-hidden />
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/85 backdrop-blur shadow-2xl">
              <div className="relative h-[260px] sm:h-[300px] md:h-[320px]">
                {loadingPumps && (
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-700">
                    Loading pumps...
                  </div>
                )}

                {pumps.length === 0 && !loadingPumps && (
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-700 px-6 text-center">
                    No pumps available right now.
                  </div>
                )}

                {pumps.map((pump, index) => {
                  const imageUrl = pump.image || pump.images?.[0] || '/hero1.jpg';
                  const flowRateDisplay = flowRateLabel(pump.flowRates);

                  return (
                    <div
                      key={pump.id || index}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        index === currentPumpIndex
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-0 translate-x-8'
                      }`}
                    >
                      <Link
                        href={`/pumps-by-technology/${pumpSlug(pump)}`}
                        className="block h-full"
                      >
                        <div className="grid h-full sm:grid-cols-[1.1fr_0.9fr]">
                          <div className="relative">
                            <Image
                              src={imageUrl}
                              alt={pump.name || 'Pump'}
                              fill
                              className="object-cover"
                              sizes="50vw"
                              priority={index === 0}
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />
                          </div>
                          <div className="p-5 sm:p-6 flex flex-col justify-center space-y-3 bg-white">
                            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                              Featured Pump
                            </div>
                            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 leading-tight">
                              {pump.name || 'Pump Name'}
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700 line-clamp-2">
                              {pump.title || 'High-efficiency rotary pump'}
                            </p>
                            <div className="pt-1.5">
                              <div className="text-xs sm:text-sm font-medium text-gray-500">Flow rate</div>
                              <div className="text-base sm:text-lg font-semibold text-gray-900">
                                {flowRateDisplay}
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
