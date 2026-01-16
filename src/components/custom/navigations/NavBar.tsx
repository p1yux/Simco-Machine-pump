"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/pump-by-sector", label: "Sector_Analysis" },
    { href: "/pumps-by-technology", label: "Tech_Catalog" },
    { href: "/accessories", label: "Components" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-xl py-4 border-b border-gray-100"
          : "bg-white/0 py-8 border-b border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center group">
            <div className="relative w-32 h-12">
              <Image
                src="/logo/logo.svg"
                alt="SIMCO Logo"
                fill
                className="object-contain object-left group-hover:opacity-80 transition-opacity"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            <div className="flex items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-6 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] hover:text-gray-900 transition-all relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-gray-900 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                </Link>
              ))}
            </div>

            <Link
              href="/#contact-section"
              className="px-10 py-3 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-black transition-all duration-500 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)]"
            >
              Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <Link
              href="/#contact-section"
              className="px-6 py-2 bg-gray-900 text-white text-[9px] font-bold uppercase tracking-widest"
            >
              Consult
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
