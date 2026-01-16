"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  accessoryCategories,
  featuredAccessories,
} from "@/data/accessoriesData";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import ContactSection from "@/components/custom/landing/ContactSection";

export default function AccessoriesPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const heroRef = useRef(null);
  const featuredRef = useRef(null);
  const [dynamicAccessories, setDynamicAccessories] = useState([]);

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
    loadAccessories();
  }, []);

  const loadAccessories = async () => {
    try {
      const snap = await getDocs(collection(db, "accessories"));
      const data = snap.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as any)
      );
      data.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0;
        const bTime = b.createdAt?.toMillis?.() || 0;
        return bTime - aTime;
      });
      setDynamicAccessories(data);
    } catch (err) {
      console.error("Failed to load accessories:", err);
    }
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Refined Components Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[50vh] flex items-center overflow-hidden bg-white border-b border-gray-50"
      >
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
              backgroundSize: "100px 100px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full py-20">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-end">
            <div>
              <div className="inline-flex items-center gap-4 mb-8 group">
                <div className="w-12 h-px bg-gray-900" />
                <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.4em]">
                  Modular_Components
                </span>
              </div>

              <h1 className="text-6xl md:text-8xl font-heading font-bold text-gray-900 mb-8 leading-[0.9] tracking-tighter">
                System <br />
                <span className="font-serif italic font-normal text-gray-400">
                  Add-ons.
                </span>
              </h1>

              <p className="text-lg text-gray-500 font-light leading-relaxed max-w-xl">
                Precision-engineered auxiliary components designed to enhance
                volumetric performance and system longevity. Optimized for
                seamless integration with Nuert pump architectures.
              </p>
            </div>

            <div className="text-right hidden lg:block">
              <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest block mb-4">
                KIT_REF: SIMCO_ACC_v2
              </span>
              <div className="inline-flex flex-col gap-2">
                <div className="w-40 h-px bg-gray-100" />
                <div className="w-40 h-px bg-gray-100" />
                <div className="w-40 h-px bg-gray-100" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessories Grid */}
      <section ref={featuredRef} className="relative py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[.4em] block mb-4">
                Hardware Catalog
              </span>
              <h2 className="text-4xl font-heading font-bold text-gray-900 tracking-tight">
                Available Components
              </h2>
            </div>
            <div className="text-[10px] font-mono text-gray-300 uppercase tracking-widest pb-2 border-b border-gray-50">
              Total_Units: {dynamicAccessories.length}
            </div>
          </div>

          {dynamicAccessories.length === 0 ? (
            <div className="py-20 border border-dashed border-gray-100 text-center">
              <p className="text-sm font-mono text-gray-300 uppercase tracking-widest">
                Scanning Catalog... No units found
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1px bg-gray-50 border border-gray-100">
              {dynamicAccessories.map((item, index) => {
                const mainImage =
                  Array.isArray(item.images) && item.images.length > 0
                    ? item.images[0]
                    : item.image;
                return (
                  <Link
                    key={item.id}
                    href={`/accessories/${item.id}`}
                    className="group bg-white p-10 transition-all duration-700 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] relative z-0 hover:z-10"
                  >
                    <div className="flex justify-between items-start mb-12">
                      <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest">
                        REF_{index.toString().padStart(2, "0")}
                      </span>
                      <div className="w-2 h-2 rounded-full border border-gray-200 group-hover:bg-gray-900 group-hover:border-gray-900 transition-all duration-500" />
                    </div>

                    <div className="relative h-64 mb-10 overflow-hidden flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-700">
                      {mainImage && (
                        <Image
                          src={mainImage}
                          alt={item.name || item.title}
                          fill
                          className="object-contain transform group-hover:scale-110 transition-transform duration-1000"
                        />
                      )}
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xl font-heading font-bold text-gray-900 tracking-tight">
                        {item.name || item.title}
                      </h3>
                      <p className="text-gray-400 font-light text-sm leading-relaxed line-clamp-2">
                        {item.about || item.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[.3em] group-hover:translate-x-2 transition-transform duration-500">
                        View Details
                      </span>
                      <svg
                        className="w-4 h-4 text-gray-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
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
