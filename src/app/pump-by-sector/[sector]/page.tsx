"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactSection from "@/components/custom/landing/ContactSection";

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
      const sectorsSnapshot = await getDocs(
        query(collection(db, "sectors"), where("slug", "==", sectorSlug))
      );

      if (!sectorsSnapshot.empty) {
        const sectorDoc = sectorsSnapshot.docs[0];
        setSector({ id: sectorDoc.id, ...sectorDoc.data() } as any);
      } else {
        setSector(null);
      }

      const pumpsSnapshot = await getDocs(collection(db, "pumps"));
      const pumpsData = pumpsSnapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() } as any))
        .filter(
          (pump) =>
            Array.isArray(pump.sectors) && pump.sectors.includes(sectorSlug)
        );

      setPumps(pumpsData);
    } catch (error) {
      console.error("Failed to load sector or pumps:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderFlowRange = (flowRates) => {
    if (!flowRates || flowRates.length === 0) return null;
    if (flowRates.length === 1) return flowRates[0];
    const first = flowRates[0];
    const last = flowRates[flowRates.length - 1];
    return `${first} – ${last}`;
  };

  const renderUsecases = (usecases) => {
    if (!usecases) return null;
    const lines = usecases
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    if (lines.length === 0) return null;

    return (
      <div className="grid md:grid-cols-2 gap-8">
        {lines.map((line, index) => (
          <div key={index} className="flex items-start gap-4">
            <span className="text-[10px] font-mono text-gray-300 mt-1.5 uppercase tracking-widest">{`APP_${(
              index + 1
            )
              .toString()
              .padStart(2, "0")}`}</span>
            <span className="text-gray-500 font-light leading-relaxed">
              {line}
            </span>
          </div>
        ))}
      </div>
    );
  };

  if (loading) return <div className="min-h-screen bg-white" />;

  if (!sector) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center pt-32 pb-20 px-6">
        <div className="text-center max-w-xl">
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[.5em] block mb-8">
            Error_Sector_Null
          </span>
          <h1 className="text-4xl font-heading font-bold text-gray-900 mb-8 tracking-tighter">
            Information Unavailable.
          </h1>
          <Link
            href="/pump-by-sector"
            className="inline-flex items-center gap-4 group"
          >
            <span className="text-xs font-bold text-gray-900 uppercase tracking-widest">
              Return to Matrix
            </span>
            <div className="w-8 h-px bg-gray-900 group-hover:w-16 transition-all duration-500" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Refined Detail Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-white border-b border-gray-50">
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
                  Sector_Specific_Specs
                </span>
              </div>

              <h1 className="text-6xl md:text-8xl font-heading font-bold text-gray-900 mb-8 leading-[0.9] tracking-tighter">
                {sector.title || sector.slug} <br />
                <span className="font-serif italic font-normal text-gray-400 font-accent">
                  Analysis.
                </span>
              </h1>

              <p className="text-lg text-gray-500 font-light leading-relaxed max-w-xl">
                {sector.about}
              </p>
            </div>

            <div className="text-right hidden lg:block">
              <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest block mb-4">
                MAP_REF: {sector.slug?.toUpperCase()}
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

      {/* Pumps Optimized Grid */}
      <section className="py-32 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-24">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[.4em] block mb-4">
              Inventory_Selection
            </span>
            <h2 className="text-4xl font-heading font-bold text-gray-900 tracking-tight">
              Compatible Fluid Systems
            </h2>
          </div>

          {pumps.length === 0 ? (
            <div className="py-20 border border-dashed border-gray-50 text-center">
              <p className="text-sm font-mono text-gray-300 uppercase tracking-widest">
                No compatible units indexed for this sector
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1px bg-gray-100 border border-gray-100">
              {pumps.map((pump, index) => {
                const mainImage =
                  Array.isArray(pump.images) && pump.images.length > 0
                    ? pump.images[0]
                    : pump.image;
                return (
                  <Link
                    key={pump.id}
                    href={`/pumps-by-technology/${pump.id}`}
                    className="group bg-white p-10 transition-all duration-700 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] relative z-0 hover:z-10"
                  >
                    <div className="flex justify-between items-start mb-12">
                      <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest">
                        MODEL_{index.toString().padStart(2, "0")}
                      </span>
                      <div className="w-2 h-2 group-hover:bg-gray-900 group-hover:border-gray-900 border border-gray-200 transition-all duration-500" />
                    </div>

                    <div className="relative h-56 mb-12 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-700">
                      {mainImage && (
                        <Image
                          src={mainImage}
                          alt={pump.name || pump.title}
                          fill
                          className="object-contain py-4 group-hover:scale-110 transition-transform duration-1000"
                        />
                      )}
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xl font-heading font-bold text-gray-900 tracking-tight">
                        {pump.name || pump.title}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest">
                          FLOW_RATE
                        </span>
                        <span className="text-xs font-bold text-gray-900">
                          {renderFlowRange(pump.flowRates)} L/H
                        </span>
                      </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[.3em] group-hover:translate-x-2 transition-transform duration-500">
                        View Reference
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

      {/* Industrial Use-Cases */}
      {sector.usecases && sector.usecases.trim().length > 0 && (
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-24 items-start">
              <div className="lg:w-1/3">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-px bg-gray-900" />
                  <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[.4em]">
                    Field_Applications
                  </span>
                </div>
                <h2 className="text-5xl font-heading font-bold text-gray-900 mb-8 leading-[0.9] tracking-tighter">
                  Technical <br />
                  <span className="font-serif italic font-normal text-gray-400">
                    Implementations.
                  </span>
                </h2>
              </div>
              <div className="lg:w-2/3">{renderUsecases(sector.usecases)}</div>
            </div>
          </div>
        </section>
      )}

      <ContactSection />
    </div>
  );
}
