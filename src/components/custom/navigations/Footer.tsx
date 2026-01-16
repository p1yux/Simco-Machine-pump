"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const pumpsBySector = [
    { name: "Food Liquids", href: "/pump-by-sector/food-liquids-pumps" },
    { name: "Coffee Systems", href: "/pump-by-sector/coffee-machine-pumps" },
    {
      name: "Water Purification",
      href: "/pump-by-sector/water-purification-pumps",
    },
    { name: "Nebulizers", href: "/pump-by-sector/nebulizer-pumps" },
    {
      name: "Steam Generation",
      href: "/pump-by-sector/steam-generators-pumps",
    },
    {
      name: "Chemical Processing",
      href: "/pump-by-sector/chemical-mixture-pumps",
    },
  ];

  const pumpsByTechnology = [
    {
      name: "Mechanical Seal Pumps",
      href: "/pumps-by-technology/technology/mechanical-seal-pumps",
    },
    {
      name: "Magnetic Drive Pumps",
      href: "/pumps-by-technology/technology/magnetic-drive-pumps",
    },
  ];

  return (
    <footer className="bg-white border-t border-gray-50 pt-32 pb-16">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          {/* Company Info */}
          <div className="lg:col-span-4 space-y-10">
            <Link href="/" className="flex items-center group">
              <div className="relative w-40 h-16">
                <Image
                  src="/logo/logo.svg"
                  alt="SIMCO Logo"
                  fill
                  className="object-contain object-left group-hover:opacity-80 transition-opacity"
                />
              </div>
            </Link>
            <p className="text-gray-500 font-light leading-relaxed max-w-sm">
              Simco Soda Fountains Pvt Ltd — Exclusive distributors of NUERT
              pumps in India. Precision-engineered rotary vane systems for
              mission-critical industrial applications.
            </p>
            <div className="flex gap-4">
              {["ISO_9001", "CE_CERT", "ANSI_STD"].map((cert) => (
                <div
                  key={cert}
                  className="px-3 py-1.5 border border-gray-100 text-[8px] font-mono text-gray-400 uppercase tracking-widest"
                >
                  {cert}
                </div>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.3em]">
              Technologies
            </h3>
            <ul className="space-y-4">
              {pumpsByTechnology.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-gray-900 transition-colors duration-500 font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.3em]">
              Sectors
            </h3>
            <ul className="space-y-4">
              {pumpsBySector.slice(0, 4).map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-gray-900 transition-colors duration-500 font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-10">
            <div>
              <h3 className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.3em] mb-6">
                Headquarters
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                Shop no 1, Dhanlaxmi Complex
                <br />
                Kewdawadi Main Road, Rajkot
                <br />
                Gujarat, India
              </p>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.3em] mb-4">
                Newsletter
              </h3>
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Engineering_Update_Email"
                  className="w-full py-2 bg-transparent border-b border-gray-100 focus:border-gray-900 transition-all outline-none text-xs font-mono uppercase tracking-widest placeholder:text-gray-200"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-[9px] font-mono text-gray-300 uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} SIMCO_Soda_Fountains_Pvt_Ltd /
            EXCLUSIVE_NUERT_DISTRIBUTOR_INDIA
          </div>
          <div className="flex gap-10">
            {["Privacy", "Terms", "Compliance"].map((l) => (
              <Link
                key={l}
                href="#"
                className="text-[9px] font-bold text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors duration-500"
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
