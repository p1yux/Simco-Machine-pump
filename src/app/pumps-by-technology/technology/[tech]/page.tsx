'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';
import Image from 'next/image';
import ContactSection from '@/components/custom/landing/ContactSection';

const techContent = {
  'mechanical-seal-pumps': {
    title: 'Mechanical seal vane pumps',
    subtitle: 'Positive displacement reliability',
    intro: [
      'A long-proven solution that delivers simplicity and reliability in demanding applications.',
      'The vane technology pressurizes liquid with differential pressures up to 18 bar, or simply transfers and circulates various fluids.',
      'These pumps keep flow constant even as pressure rises, giving you control over your machine’s performance.',
    ],
    advantages: [
      'Self-lubricating materials',
      'Constant flow',
      'Self-priming',
      'Outlet pressure up to 18 bar',
      'Flow rate up to 2,400 liters/hour',
      'Wide range of materials available',
      'Compact size',
    ],
  },
  'magnetic-drive-pumps': {
    title: 'Magnetic drive vane pumps',
    subtitle: 'Fully hermetic, friction-reducing drive',
    intro: [
      'A special magnetic coupling transmits rotation between motor and pump, making the unit fully hermetic—what isn’t there can’t fail.',
      'The design reduces internal friction, lowering energy consumption and boosting system efficiency.',
      'Ideal for recirculation in soda, glycol cooling systems, or refrigerants where leak-free performance is critical.',
    ],
    advantages: [
      'Excellent seal with low-viscosity, low-density liquids',
      'High resistance to chemical liquids',
      'Fully hermetic pump',
      'Low noise and vibration',
      'Long service life',
      'High energy efficiency',
    ],
  },
};

// Static hero images for each technology (from public/)
const techHeroImage = {
  'mechanical-seal-pumps': '/pompe-rotazione-meccanica_v3.webp',
  'magnetic-drive-pumps': '/pompa-trascinamento-magnetico_v3.webp',
};

export default function TechnologyPage() {
  const params = useParams();
  const slug = (Array.isArray(params?.tech) ? params.tech[0] : params?.tech) as string;
  const content = techContent[slug as keyof typeof techContent];
  const heroImage = techHeroImage[slug as keyof typeof techHeroImage];

  const [pumps, setPumps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    if (slug) {
      loadPumps(slug);
    }
  }, [slug]);

  const loadPumps = async (slugValue) => {
    try {
      const pumpsSnapshot = await getDocs(
        query(collection(db, 'pumps'), where('technologySlug', '==', slugValue))
      );
      const pumpsData = pumpsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data() as any,
      }));
      setPumps(pumpsData);
    } catch (err) {
      console.error('Failed to load pumps for technology:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!content) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6 text-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Technology not found</h1>
          <p className="text-gray-600 mb-6">Please select a valid pump technology.</p>
          <Link
            href="/pumps-by-technology"
            className="inline-block px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium"
          >
            Back to Pumps by Technology
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-white overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left static hero image */}
            {heroImage && (
              <div className="relative aspect-square overflow-hidden flex items-center justify-center">
                <Image
                  src={heroImage}
                  alt={content.title}
                  fill
                  className="object-contain object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            )}

            <div className="max-w-4xl">
              <div className="inline-block px-4 py-2 border-2 border-gray-900 bg-white mb-6">
                <span className="text-sm font-medium text-gray-900 uppercase tracking-wider">
                  Pump Technology
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight tracking-tight">
                {content.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                {content.subtitle}
              </p>

              <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
                {content.intro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      {content.advantages && content.advantages.length > 0 && (
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Advantages of this technology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.advantages.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 border-2 border-gray-200 bg-white text-gray-900"
                >
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pumps List */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                Pumps for this technology
              </h3>
              <div className="w-16 h-px bg-gray-900" />
            </div>
            <Link
              href="/pumps-by-technology"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Back to all technologies
            </Link>
          </div>

          {loading ? (
            <p className="text-gray-600">Loading pumps...</p>
          ) : pumps.length === 0 ? (
            <p className="text-gray-600">No pumps found for this technology.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pumps.map((pump, idx) => {
                const mainImage =
                  Array.isArray(pump.images) && pump.images.length > 0
                    ? pump.images[0]
                    : pump.image;
                return (
                  <Link
                    key={pump.id}
                    href={`/pumps-by-technology/${pump.id}`}
                    className={`group relative bg-white border-2 border-gray-200 transition-all duration-300 hover:border-gray-900 hover:shadow-xl hover:-translate-y-1 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: `${150 + idx * 75}ms` }}
                  >
                    {mainImage && (
                      <div className="relative aspect-video bg-gray-100 overflow-hidden flex items-center justify-center">
                        <Image
                          src={mainImage}
                          alt={pump.name || pump.title}
                          fill
                          className="object-contain object-center"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="p-6 space-y-3">
                      <h4 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                        {pump.name || pump.title}
                      </h4>
                      {pump.about && (
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {pump.about}
                        </p>
                      )}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}


