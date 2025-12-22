'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 5);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const middleLinks = [
    { href: '/pump-by-sector', label: 'PUMPS BY SECTOR' },
    { href: '/pumps-by-technology', label: 'PUMPS BY TECHNOLOGY' },
    { href: '/accessories', label: 'ACCESSORIES' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white border-b transition-all duration-300 ${
          isMounted
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-2'
        } ${
          isScrolled ? 'shadow-sm border-gray-200' : 'border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-20 px-6 lg:px-8">
            {/* Left Side - Logo */}
            <div className="flex-shrink-0">
              <Link
                href="/"
                className="flex items-center gap-3 group"
              >
                <div className="w-11 h-11 border-2 border-gray-900 flex items-center justify-center transition-all duration-300 group-hover:bg-gray-900 group-hover:scale-110 group-hover:rotate-3">
                  <span className="text-gray-900 font-bold text-lg tracking-tight transition-colors duration-300 group-hover:text-white">
                    S
                  </span>
                </div>
                <span className="text-xl font-semibold text-gray-900 tracking-tight transition-all duration-300 group-hover:text-gray-600 group-hover:translate-x-1">
                  SIMCO SODA
                </span>
              </Link>
            </div>

            {/* Middle - Three Links */}
            <div className="hidden lg:flex items-center h-full">
              <div className="flex items-center h-full gap-1">
                {middleLinks.map((link, index) => (
                  <div key={index} className="h-full flex items-center">
                    <Link
                      href={link.href}
                      className="px-5 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider h-full flex items-center border-b-2 border-transparent hover:border-gray-900 hover:text-gray-900 transition-all duration-200 hover:scale-105"
                    >
                      {link.label}
                    </Link>
                    {index < middleLinks.length - 1 && (
                      <div className="h-6 w-px bg-gray-200 mx-1" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Contact button */}
            <div className="flex-shrink-0">
              <Link
                href="/#contact-section"
                className="inline-flex items-center gap-2 px-4 py-2 border-2 border-gray-900 bg-gray-900 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white hover:text-gray-900 transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Middle Links */}
        <div className="lg:hidden border-t border-gray-100">
          <div className="px-6 py-3">
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
              {middleLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="flex-shrink-0 px-4 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider whitespace-nowrap border-b-2 border-transparent hover:border-gray-900 hover:text-gray-900 transition-all duration-200 hover:scale-105"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#contact-section"
                className="flex-shrink-0 px-4 py-2 text-xs font-medium text-gray-700 uppercase tracking-wider whitespace-nowrap border-b-2 border-transparent hover:border-gray-900 hover:text-gray-900 transition-all duration-200 hover:scale-105"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
