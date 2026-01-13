"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [pumps, setPumps] = useState([]);
  const [currentPumpIndex, setCurrentPumpIndex] = useState(0);
  const [loadingPumps, setLoadingPumps] = useState(true);
  const flowRateLabel = (rates) => {
    if (!Array.isArray(rates) || rates.length === 0)
      return "Flow rate not specified";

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

  const images = ["/hero1.jpg", "/hero2.jpg", "/hero3.jpg"];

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
        const snapshot = await getDocs(collection(db, "pumps"));
        const pumpsData = snapshot.docs
          .map((doc) => ({
            id: doc.id,
            ...(doc.data() as any),
          }))
          .sort((a, b) => {
            const aTime = a.createdAt?.toMillis?.() || 0;
            const bTime = b.createdAt?.toMillis?.() || 0;
            return bTime - aTime;
          })
          .slice(0, 3);

        setPumps(pumpsData);
      } catch (error) {
        console.error("Failed to load pumps", error);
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
    <section className="relative min-h-[90vh] flex items-center bg-white overflow-hidden pt-20">
      {/* Background Pattern/Grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#1a1a1a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl">
            <div
              className={`transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <span className="w-8 h-px bg-steel-blue" />
                <span className="text-xs font-bold text-steel-blue uppercase tracking-[0.3em]">
                  Engineering Excellence
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-gray-900 mb-8 leading-[1.05] tracking-tight">
                Precision <span className="text-gray-400">Pumping</span>
                <br />
                Solutions.
              </h1>

              <p className="text-lg md:text-xl text-industrial-grey leading-relaxed mb-10 max-w-lg">
                High-performance rotary vane pumps designed for technical
                reliability and industrial durability. Tailored for OEMs and
                complex manufacturing systems.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/#contact-section"
                  className="px-8 py-4 bg-gray-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-steel-blue transition-all flex items-center justify-center gap-2 group shadow-xl shadow-gray-200"
                >
                  Request a Quote
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
                <Link
                  href="/pumps-by-technology"
                  className="px-8 py-4 border border-gray-200 text-gray-900 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-all flex items-center justify-center"
                >
                  Explore Catalog
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-16 grid grid-cols-3 gap-8 border-t border-gray-100 pt-8">
                <div>
                  <div className="text-2xl font-bold text-gray-900">30+</div>
                  <div className="text-[10px] font-bold text-industrial-grey uppercase tracking-wider">
                    Years Exp.
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">0.02%</div>
                  <div className="text-[10px] font-bold text-industrial-grey uppercase tracking-wider">
                    Tolerance
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">Global</div>
                  <div className="text-[10px] font-bold text-industrial-grey uppercase tracking-wider">
                    Compliance
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Visual Element: Industrial Frame */}
            <div className="absolute -inset-10 border border-gray-100 rounded-[3rem] opacity-50 pointer-events-none" />

            <div className="relative aspect-square w-full max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                {pumps.length > 0 ? (
                  pumps.map((pump, index) => (
                    <div
                      key={pump.id || index}
                      className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        index === currentPumpIndex
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-105"
                      }`}
                    >
                      <Image
                        src={pump.image || pump.images?.[0] || "/hero1.jpg"}
                        alt={pump.name}
                        fill
                        className="object-cover"
                        priority={index === 0}
                      />
                      {/* Product Overlay */}
                      <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur border border-white shadow-2xl rounded-xl">
                        <div className="text-[10px] font-bold text-steel-blue uppercase tracking-widest mb-1">
                          Featured Model
                        </div>
                        <div className="text-xl font-bold text-gray-900">
                          {pump.name}
                        </div>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                          <div className="text-xs text-industrial-grey">
                            Flow Rate:{" "}
                            <span className="font-bold text-gray-900">
                              {flowRateLabel(pump.flowRates)}
                            </span>
                          </div>
                          <Link
                            href={`/pumps-by-technology/${pumpSlug(pump)}`}
                            className="text-[10px] font-bold uppercase tracking-widest text-steel-blue hover:text-muted-navy transition-colors"
                          >
                            Details →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                    <div className="animate-pulse flex flex-col items-center">
                      <div className="w-12 h-12 bg-gray-200 rounded-full mb-4" />
                      <div className="h-4 w-32 bg-gray-200 rounded" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
