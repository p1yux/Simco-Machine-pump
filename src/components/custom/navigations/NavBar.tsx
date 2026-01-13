"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/pump-by-sector", label: "By Sector" },
    { href: "/pumps-by-technology", label: "By Technology" },
    { href: "/accessories", label: "Accessories" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-gray-200 py-3 shadow-sm"
          : "bg-white border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12">
              <Image
                src="/logo/logo.svg"
                alt="Simco Machine Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-heading font-bold tracking-tight text-gray-900 leading-none">
                SIMCO
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-industrial-grey uppercase">
                Machine
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-xs font-semibold text-industrial-grey uppercase tracking-widest hover:text-gray-900 transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-steel-blue scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </Link>
              ))}
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <Link
              href="/#contact-section"
              className="px-6 py-2.5 bg-gray-900 text-white text-[11px] font-bold uppercase tracking-widest hover:bg-steel-blue transition-all duration-300 shadow-lg shadow-gray-200"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button - can be added later if needed, keeping it simple for now */}
          <div className="lg:hidden">
            <Link
              href="/#contact-section"
              className="px-4 py-2 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
