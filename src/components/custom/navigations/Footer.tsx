"use client";

import Link from "next/link";

export default function Footer() {
  const pumpsBySector = [
    {
      name: "Pumps for food liquids",
      href: "/pump-by-sector/food-liquids-pumps",
    },
    {
      name: "Pumps for coffee machines",
      href: "/pump-by-sector/coffee-machine-pumps",
    },
    {
      name: "Pumps for water purification",
      href: "/pump-by-sector/water-purification-pumps",
    },
    {
      name: "Pumps for nebulizer machines",
      href: "/pump-by-sector/nebulizer-pumps",
    },
    {
      name: "Pumps for steam generators",
      href: "/pump-by-sector/steam-generators-pumps",
    },
    {
      name: "Pumps for chemical mixtures",
      href: "/pump-by-sector/chemical-mixture-pumps",
    },
    {
      name: "Pumps for car wash systems",
      href: "/pump-by-sector/car-wash-systems-pumps",
    },
    {
      name: "Pumps for cooling circuits",
      href: "/pump-by-sector/cooling-circuits-pumps",
    },
  ];

  const pumpsByTechnology = [
    {
      name: "Positive displacement vane pumps with mechanical seal",
      href: "/pumps-by-technology/technology/mechanical-seal-pumps",
    },
    {
      name: "Magnetic drive vane pumps",
      href: "/pumps-by-technology/technology/magnetic-drive-pumps",
    },
  ];

  const accessories = [
    { name: "Couplings and adapters for pumps" },
    { name: "Anti-condensation shells for pumps" },
    { name: "External bypass for pumps" },
    { name: "Plastic spacers for pumps" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-heading font-bold tracking-tight text-gray-900">
                SIMCO
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-industrial-grey uppercase">
                Machine
              </span>
            </Link>
            <p className="text-sm text-industrial-grey leading-relaxed">
              Leading provider of high-performance rotary vane pumps and
              precision engineering solutions for industrial OEMs worldwide.
            </p>
            <div className="flex gap-4">
              {/* Placeholder for Certification Badges */}
              <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded flex items-center justify-center text-[8px] font-bold text-gray-400">
                ISO
              </div>
              <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded flex items-center justify-center text-[8px] font-bold text-gray-400">
                CE
              </div>
              <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded flex items-center justify-center text-[8px] font-bold text-gray-400">
                ANSI
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xs font-bold text-gray-900 mb-6 uppercase tracking-widest">
              Get in Touch
            </h3>
            <div className="space-y-4 text-sm text-industrial-grey">
              <div>
                <p className="font-semibold text-gray-900 mb-1">Headquarters</p>
                <p>Shop no 1, Ground Floor, Dhanlaxmi Complex</p>
                <p>Kewdawadi Main Road, Rajkot, Gujarat</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  Direct Contact
                </p>
                <p>P: +91 98259 59000</p>
                <p>E: sales@simcomachine.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold text-gray-900 mb-6 uppercase tracking-widest">
              Pump Solutions
            </h3>
            <ul className="space-y-3">
              {pumpsByTechnology.map((pump, index) => (
                <li key={index}>
                  <Link
                    href={pump.href}
                    className="text-sm text-industrial-grey hover:text-steel-blue transition-colors duration-200 block"
                  >
                    {pump.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pump-by-sector"
                  className="text-sm text-industrial-grey hover:text-steel-blue transition-colors"
                >
                  All Sectors
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / RFQ CTA */}
          <div>
            <h3 className="text-xs font-bold text-gray-900 mb-6 uppercase tracking-widest">
              Engineering Support
            </h3>
            <p className="text-sm text-industrial-grey mb-4">
              Need technical assistance or a custom pump solution?
            </p>
            <Link
              href="/#contact-section"
              className="inline-block px-6 py-3 bg-gray-900 text-white text-[11px] font-bold uppercase tracking-widest hover:bg-steel-blue transition-all"
            >
              Request Technical Quote
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
              © {new Date().getFullYear()} Simco Soda Fountains Pvt. Ltd. All
              rights reserved.
            </div>
            <div className="flex items-center gap-8 text-[11px] font-medium text-gray-400 uppercase tracking-wider">
              <Link
                href="/privacy-policy"
                className="hover:text-gray-900 transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="hover:text-gray-900 transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/compliance"
                className="hover:text-gray-900 transition-colors"
              >
                Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
