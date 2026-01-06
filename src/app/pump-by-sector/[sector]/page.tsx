'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import SectionHeader from '@/components/ui/SectionHeader';
import ContactSection from '@/components/custom/landing/ContactSection';

export default function SectorDetailPage() {
  const params = useParams();
  const [sector, setSector] = useState(null);
  const [pumps, setPumps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    if (params?.sector) {
      loadSectorAndPumps(params.sector);
    }
  }, [params?.sector]);

  const loadSectorAndPumps = async (sectorSlug) => {
    try {
      // Load sector info from Firestore
      const sectorsSnapshot = await getDocs(
        query(collection(db, 'sectors'), where('slug', '==', sectorSlug))
      );

      if (!sectorsSnapshot.empty) {
        const sectorDoc = sectorsSnapshot.docs[0];
        setSector({ id: sectorDoc.id, ...sectorDoc.data() } as any);
      } else {
        setSector(null);
      }

      // Load pumps assigned to this sector
      const pumpsSnapshot = await getDocs(collection(db, 'pumps'));
      const pumpsData = pumpsSnapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() } as any))
        .filter(
          (pump) =>
            Array.isArray(pump.sectors) && pump.sectors.includes(sectorSlug)
        );

      setPumps(pumpsData);
    } catch (error) {
      console.error('Failed to load sector or pumps:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderFlowRange = (flowRates) => {
    if (!flowRates || flowRates.length === 0) return null;
    if (flowRates.length === 1) {
      return flowRates[0];
    }
    const first = flowRates[0];
    const last = flowRates[flowRates.length - 1];
    return `${first} – ${last}`;
  };

  const renderUsecases = (usecases) => {
    if (!usecases) return null;
    const lines = usecases
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) return null;

    return (
      <ul className="space-y-2">
        {lines.map((line, index) => (
          <li key={index} className="flex items-start gap-3 text-base text-gray-700">
            <span className="mt-2 block w-1.5 h-1.5 bg-gray-900 rounded-full" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-600">Loading sector information...</p>
      </div>
    );
  }

  if (!sector) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Sector not found
          </h1>
          <p className="text-gray-600 mb-6">
            We couldn&apos;t find information for this sector.
          </p>
          <Link
            href="/pump-by-sector"
            className="inline-block px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium"
          >
            Back to Pumps by Sector
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero / Sector Intro */}
      <section className="relative min-h-[60vh] flex items-center bg-gray-600 overflow-hidden">
        <div className="relative text-center mx-auto z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div
            className={`max-w-4xl text-center mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="mb-6">
              <div className="inline-block px-4 py-2 border-2 border-gray-900 bg-white mb-4">
                <span className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                  Application Sector
                </span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-4 leading-tight tracking-tight">
              {sector.title || sector.slug}
            </h1>

            {sector.about && (
              <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-6">
                {sector.about}
              </p>
            )}

            <div className="w-16 h-px bg-white mx-auto" />
          </div>
        </div>
      </section>

      {/* Pumps Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            title="Pumps for this sector"
            variant="minimal"
            isVisible={isVisible}
            textClass="text-gray-900 text-center font-medium mx-auto"
            subtitleClass="text-center mx-auto"
            accentClass="bg-gray-900 mx-auto"
          />

          {pumps.length === 0 ? (
            <p className="text-gray-600">
              No pumps have been assigned to this sector yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pumps.map((pump, index) => {
                const mainImage = Array.isArray(pump.images) && pump.images.length > 0
                  ? pump.images[0]
                  : pump.image;

                return (
                <Link
                  key={pump.id}
                  href={`/pumps-by-technology/${pump.id}`}
                  className={`group relative bg-white border-2 border-gray-200 transition-all duration-300 hover:border-gray-900 hover:shadow-xl hover:-translate-y-1 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${150 + index * 75}ms` }}
                >
                  {/* Image */}
                  {mainImage && (
                    <div className="relative aspect-video overflow-hidden flex items-center justify-center">
                      <Image
                        src={mainImage}
                        alt={pump.name || pump.title}
                        fill
                        className="object-contain py-2 object-center"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                      {pump.name || pump.title}
                    </h3>

                    {pump.flowRates && pump.flowRates.length > 0 && (
                      <div className="text-sm text-gray-700">
                        <span className="font-medium uppercase tracking-wider text-xs text-gray-500">
                          Flow rates
                        </span>
                        <div className="mt-1">
                          <span className="font-semibold">
                            {renderFlowRange(pump.flowRates)}
                          </span>
                          <span className="text-gray-500 ml-1">in L/h</span>
                        </div>
                      </div>
                    )}

                    {pump.about && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {pump.about}
                      </p>
                    )}
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              )})}
            </div>
          )}
        </div>
      </section>

      {/* Use Cases */}
      {(sector.usecases && sector.usecases.trim().length > 0) && (
        <section className="py-20 md:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
                Applications
              </h2>
              <div className="w-16 h-px bg-gray-900 mb-6" />
              {renderUsecases(sector.usecases)}
            </div>
          </div>
        </section>
      )}

      <ContactSection />
    </div>
  );
}


