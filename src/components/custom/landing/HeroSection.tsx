"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [pumps, setPumps] = useState([]);
  const [currentPumpIndex, setCurrentPumpIndex] = useState(0);
  const [loadingPumps, setLoadingPumps] = useState(true);

  const flowRateLabel = (rates) => {
    if (!Array.isArray(rates) || rates.length === 0) return "N/A";

    const numbers = rates
      .flatMap((rate) => {
        if (typeof rate === "number") return [rate];
        if (typeof rate === "string") {
          const matches = rate.match(/[\d.]+/g);
          return matches ? matches.map(Number) : [];
        }
        return [];
      })
      .filter((n) => Number.isFinite(n));

    if (numbers.length === 0) return rates[0];
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    return min === max ? `${min}` : `${min}-${max}`;
  };

  const pumpSlug = (pump) => {
    if (pump?.id) return pump.id;
    const base = pump?.slug || pump?.name || pump?.title;
    if (!base) return "pump";
    return (
      base
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "pump"
    );
  };

  useEffect(() => {
    setIsVisible(true);
    const loadPumps = async () => {
      try {
        const snapshot = await getDocs(collection(db, "pumps"));
        const pumpsData = snapshot.docs
          .map((doc) => ({
            id: doc.id,
            ...(doc.data() as any),
          }))
          .sort(
            (a, b) =>
              (b.createdAt?.toMillis?.() || 0) -
              (a.createdAt?.toMillis?.() || 0)
          )
          .slice(0, 4);
        setPumps(pumpsData);
      } catch (error) {
        console.error("Failed to load pumps", error);
      } finally {
        setLoadingPumps(false);
      }
    };
    loadPumps();
  }, []);

  useEffect(() => {
    if (pumps.length === 0) return;
    const interval = setInterval(() => {
      setCurrentPumpIndex((prev) => (prev + 1) % pumps.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [pumps.length]);

  return (
    <section className="relative min-h-[95vh] flex items-center bg-white overflow-hidden pt-24">
      {/* Technical Grid Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gray-100" />
          <div className="absolute top-2/4 left-0 w-full h-px bg-gray-100" />
          <div className="absolute top-3/4 left-0 w-full h-px bg-gray-100" />
          <div className="absolute left-1/4 top-0 w-px h-full bg-gray-100" />
          <div className="absolute left-2/4 top-0 w-px h-full bg-gray-100" />
          <div className="absolute left-3/4 top-0 w-px h-full bg-gray-100" />
        </div>

        {/* Decorative Technical Markers */}
        <div className="absolute bottom-8 right-8 text-[10px] font-mono text-gray-300 uppercase tracking-widest">
          EST. 1994 / PRECISION_TOLERANCE_±0.02
        </div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full py-16">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-center">
          <div className="relative">
            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-12"
              }`}
            >
              <div className="inline-flex items-center gap-4 mb-10 group">
                <div className="w-12 h-px bg-gray-900 group-hover:w-20 transition-all duration-500" />
                <span className="text-[11px] font-bold text-gray-900 uppercase tracking-[0.4em] overflow-hidden">
                  Engineering the Future of Flow
                </span>
              </div>

              <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold text-gray-900 mb-10 leading-[0.9] tracking-tighter">
                Industrial <br />
                <span className="font-serif italic font-normal text-gray-400">
                  Reliability.
                </span>
              </h1>

              <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
                <p className="text-lg text-gray-600 leading-relaxed font-light">
                  Simco Soda Fountains Pvt Ltd — Exclusive distributors of NUERT
                  pumps in India. Engineering mission-critical fluid solutions
                  with uncompromising precision for global industrial OEMs.
                </p>
                <div className="space-y-6">
                  <div className="flex flex-col gap-4">
                    <Link
                      href="/#contact-section"
                      className="group relative inline-flex items-center justify-center p-4 px-8 py-3 overflow-hidden font-bold text-white transition duration-300 ease-out bg-gray-900 shadow-xl"
                    >
                      <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-gray-800 group-hover:translate-x-0 ease">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          ></path>
                        </svg>
                      </span>
                      <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease uppercase text-xs tracking-widest">
                        Connect with Engineering
                      </span>
                      <span className="relative invisible uppercase text-xs tracking-widest">
                        Connect with Engineering
                      </span>
                    </Link>
                    <Link
                      href="/pumps-by-technology"
                      className="text-xs font-bold uppercase tracking-[0.2em] py-4 border-b border-gray-200 hover:border-gray-900 transition-all inline-block w-fit"
                    >
                      Explore Catalog <span className="ml-2">→</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Technical Specifications Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-gray-100">
                {[
                  { label: "Precision", value: "±0.02mm" },
                  { label: "Experience", value: "30+ Years" },
                  { label: "Standards", value: "ISO 9001" },
                  { label: "Support", value: "24/7 Global" },
                ].map((stat, i) => (
                  <div key={i} className="group">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-gray-900 transition-colors">
                      {stat.label}
                    </div>
                    <div className="text-xl font-heading font-bold text-gray-900">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative lg:block">
            <div
              className={`transition-all duration-1000 delay-300 ease-out ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-110"
              }`}
            >
              {/* Product Showcase - Sculptural Approach */}
              <div className="relative aspect-[4/5] bg-gray-50 rounded-[2px] overflow-hidden border border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)]">
                {pumps.length > 0 ? (
                  pumps.map((pump, index) => (
                    <div
                      key={pump.id || index}
                      className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        index === currentPumpIndex
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-110"
                      }`}
                    >
                      <Image
                        src={pump.image || pump.images?.[0] || "/hero1.jpg"}
                        alt={pump.name}
                        fill
                        className="object-contain p-12 mix-blend-multiply transition-transform duration-[2000ms] hover:scale-110"
                        priority={index === 0}
                      />

                      {/* Technical Detail Tag */}
                      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-8 transform translate-y-0 transition-transform duration-700">
                        <div className="flex justify-between items-end mb-4">
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
                              Model Series /{" "}
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
                              {pump.name}
                            </h3>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
                              Flow Performance
                            </span>
                            <span className="text-lg font-bold text-gray-900 lowercase">
                              {flowRateLabel(pump.flowRates)} LPM
                            </span>
                          </div>
                        </div>
                        <Link
                          href={`/pumps-by-technology/${pumpSlug(pump)}`}
                          className="flex items-center justify-center w-full py-4 border border-gray-900 text-[11px] font-bold uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-all duration-500"
                        >
                          Technical Data Sheet
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                    <div className="animate-pulse flex flex-col items-center">
                      <div className="w-16 h-16 bg-gray-200 rounded-full mb-6" />
                      <div className="h-4 w-40 bg-gray-200 rounded" />
                    </div>
                  </div>
                )}
              </div>

              {/* Product Pagination */}
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                {pumps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPumpIndex(i)}
                    className={`w-1 h-8 rounded-full transition-all duration-500 ${
                      i === currentPumpIndex
                        ? "bg-gray-900 h-12"
                        : "bg-gray-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
