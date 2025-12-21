'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const middleLinks = [
    { href: '/pump-by-sector', label: 'PUMPS BY SECTOR' },
    { href: '/pumps-by-technology', label: 'PUMPS BY TECHNOLOGY' },
    { href: '/accessories', label: 'ACCESSORIES' },
  ];

  const hamburgerLinks = [
    { href: '/', label: 'Home' },
    { href: '/about-us', label: 'About Us' },
    { href: '/pumps-and-accessories', label: 'Pumps and accessories' },
    { href: '/services', label: 'Services' },
    { href: '/dealers', label: 'Dealers' },
    { href: '/news-events', label: 'News & Events' },
    { href: '/contact-us', label: 'Contact Us' },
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
                  SIMCO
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

            {/* Right Side - Hamburger Menu */}
            <div className="flex-shrink-0">
              <button
                onClick={toggleMenu}
                className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none hover:bg-gray-50 rounded transition-all duration-300 hover:scale-110 active:scale-95"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <span
                  className={`block w-5 h-[2px] bg-gray-900 transition-all duration-200 ${
                    isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`}
                />
                <span
                  className={`block w-5 h-[2px] bg-gray-900 transition-opacity duration-200 ${
                    isMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block w-5 h-[2px] bg-gray-900 transition-all duration-200 ${
                    isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                  }`}
                />
              </button>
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
            </div>
          </div>
        </div>
      </nav>

      {/* Hamburger Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 top-20"
          onClick={closeMenu}
        />
      )}

      {/* Hamburger Menu Panel */}
      <div
        className={`fixed top-20 right-0 bottom-0 w-full max-w-md bg-white border-l border-gray-200 shadow-xl z-50 transform transition-transform duration-300 ease-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto">
          <div className="px-6 py-8">
            <div className="space-y-1">
              {hamburgerLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  onClick={closeMenu}
                  className="block px-4 py-3 text-base font-medium text-gray-700 border-l-4 border-transparent hover:border-gray-900 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 hover:translate-x-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
