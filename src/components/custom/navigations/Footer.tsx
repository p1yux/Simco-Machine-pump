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
    <footer className="bg-gray-600 border-t-2 border-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-medium text-white mb-6 uppercase tracking-tight">
              Contact
            </h3>
            <div className="space-y-4 text-sm text-white/60">
              <div>
                <p className="font-medium text-white mb-1">Address</p>
                <p>Shop no 1, Ground Floor, Dhanlaxmi Complex</p>
                <p>Kewdawadi Main Road, Rajkot,Gujarat</p>
              </div>

              {/* <div>
                <p className="font-medium text-gray-900 mb-1">VAT & SDI</p>
                <p>Vat IT01110930938</p>
                <p>SDI T04ZHR3</p>
              </div> */}

              <div>
                <p className="font-medium text-white mb-1">Contact</p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:+9198259590600"
                    className="hover:text-gray-900 transition-colors"
                  >
                    98259590600
                  </a>
                </p>
                {/* <p>Fax: 04341841304</p> */}
                <p>
                  E-mail:{" "}
                  <a
                    href="mailto:sales@nuert.it"
                    className="hover:text-white transition-colors"
                  >
                    sales@nuert.it
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Pumps by Sector */}
          <div>
            <h3 className="text-lg font-medium text-white mb-6 uppercase tracking-tight">
              Pumps by sector
            </h3>
            <ul className="space-y-3">
              {pumpsBySector.map((pump, index) => (
                <li key={index}>
                  <Link
                    href={pump.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200 block"
                  >
                    {pump.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pumps by Technology */}
          <div>
            <h3 className="text-lg font-medium text-white mb-6 uppercase tracking-tight">
              Pumps by technology
            </h3>
            <ul className="space-y-3">
              {pumpsByTechnology.map((pump, index) => (
                <li key={index}>
                  <Link
                    href={pump.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200 block"
                  >
                    {pump.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Accessories */}
          <div>
            <h3 className="text-lg font-medium text-white mb-6 uppercase tracking-tight">
              Accessories
            </h3>
            <ul className="space-y-3">
              {accessories.map((accessory, index) => (
                <li key={index}>
                  <Link
                    href={`/accessories/${accessory.name
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200 block"
                  >
                    {accessory.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-white/60">
              <p>
                © {new Date().getFullYear()} Simco Machine. All rights reserved.
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
