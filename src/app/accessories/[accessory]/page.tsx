"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/custom/landing/ContactSection";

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
      const snap = await getDocs(collection(db, "accessories"));
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() } as any));
      const found = items.find(
        (i) =>
          i.id === params.accessory ||
          (i.name &&
            i.name.toLowerCase().replace(/\s+/g, "-") === params.accessory) ||
          (i.title &&
            i.title.toLowerCase().replace(/\s+/g, "-") === params.accessory)
      );
      setAccessory(found || null);
      setCurrentImageIndex(0);
    } catch (err) {
      console.error("Failed to load accessory:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-white" />;

  if (!accessory) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center pt-32 px-6">
        <div className="text-center max-w-xl">
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[.5em] block mb-8">
            Error_Unit_Null
          </span>
          <h1 className="text-4xl font-heading font-bold text-gray-900 mb-8 tracking-tighter">
            Component Not Indexed.
          </h1>
          <Link
            href="/accessories"
            className="inline-flex items-center gap-4 group"
          >
            <span className="text-xs font-bold text-gray-900 uppercase tracking-widest">
              Return to Catalog
            </span>
            <div className="w-8 h-px bg-gray-900 group-hover:w-16 transition-all duration-500" />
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

  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="relative min-h-[80vh] flex items-center bg-white overflow-hidden border-b border-gray-50">
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full py-20">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-24 items-center">
            {/* Carousel Segment */}
            <div
              className={`relative transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-12"
              }`}
            >
              <div className="relative aspect-square bg-gray-50 border border-gray-100 p-12 overflow-hidden flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700">
                {images.length > 0 && (
                  <Image
                    src={images[currentImageIndex]}
                    alt={accessory.name || accessory.title}
                    fill
                    className="object-contain p-8 transform hover:scale-105 transition-transform duration-1000"
                    priority
                  />
                )}

                {/* ID Label */}
                <span className="absolute top-6 left-6 text-[10px] font-mono text-gray-300 uppercase tracking-widest">
                  UNIT_REF: {accessory.id?.slice(0, 8).toUpperCase()}
                </span>
                <span className="absolute bottom-6 right-6 text-[10px] font-mono text-gray-300">
                  MODUL_SYS_v4.2
                </span>
              </div>

              {images.length > 1 && (
                <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-8">
                  <div className="flex gap-4">
                    <button
                      onClick={() =>
                        setCurrentImageIndex(
                          (prev) => (prev - 1 + images.length) % images.length
                        )
                      }
                      className="w-12 h-12 border border-gray-100 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all"
                    >
                      <svg
                        className="w-4 h-4"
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
                        setCurrentImageIndex(
                          (prev) => (prev + 1) % images.length
                        )
                      }
                      className="w-12 h-12 border border-gray-100 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all"
                    >
                      <svg
                        className="w-4 h-4"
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
                  <div className="flex gap-1.5">
                    {images.map((_, i) => (
                      <div
                        key={i}
                        className={`h-0.5 transition-all duration-500 ${
                          i === currentImageIndex
                            ? "w-12 bg-gray-900"
                            : "w-6 bg-gray-100"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Spec Segment */}
            <div
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-px bg-gray-900" />
                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[.4em]">
                  Integrated_Auxiliary
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-heading font-bold text-gray-900 mb-8 leading-[0.9] tracking-tighter">
                {accessory.name || accessory.title} <br />
                <span className="font-serif italic font-normal text-gray-400 font-accent">
                  Component.
                </span>
              </h1>

              {accessory.about && (
                <p className="text-lg text-gray-500 font-light leading-relaxed mb-12 max-w-lg">
                  {accessory.about}
                </p>
              )}

              <div className="space-y-12 mb-16">
                <div className="group">
                  <span className="text-[10px] font-mono text-gray-300 uppercase tracking-widest block mb-4">
                    Functional_Status
                  </span>
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm font-bold text-gray-900 uppercase tracking-widest leading-none">
                      Qualified_for_Integration
                    </span>
                  </div>
                </div>
              </div>

              <a
                href="#contact-section"
                className="group relative inline-flex flex-col items-start gap-4"
              >
                <span className="text-sm font-bold text-gray-900 uppercase tracking-[.3em]">
                  Configure Integration
                </span>
                <div className="w-12 h-px bg-gray-900 group-hover:w-32 transition-all duration-700" />
                <span className="text-[9px] font-serif italic text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  Request Technical Installation Guide
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
