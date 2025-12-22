'use client';

import Link from 'next/link';
import Image from 'next/image';

/**
 * Reusable PumpCard component for displaying pump types
 * @param {Object} pump - Pump data object
 * @param {string} href - Link destination
 * @param {string} variant - Card variant: 'grid' (4 columns) or 'large' (2 columns)
 * @param {number} index - Index for animation delay
 * @param {boolean} isVisible - Whether the card should be visible
 */
export default function PumpCard({ 
  pump, 
  href, 
  variant = 'grid',
  index = 0,
  isVisible = true 
}) {
  const baseClasses = "group relative bg-white border border-gray-200 transition-all duration-300 hover:border-gray-900 hover:shadow-xl hover:-translate-y-1";
  const variantClasses = variant === 'grid' 
    ? "p-6" 
    : "p-8 md:p-10";
  
  const animationClass = isVisible 
    ? 'opacity-100 translate-y-0' 
    : 'opacity-0 translate-y-8';
  const animationDelay = variant === 'grid' 
    ? `${200 + index * 50}ms` 
    : `${200 + index * 100}ms`;

  // Support multiple images: prefer first in images array, fall back to image
  const mainImage = Array.isArray(pump.images) && pump.images.length > 0
    ? pump.images[0]
    : pump.image;

  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses} ${animationClass}`}
      style={{ transitionDelay: animationDelay }}
    >
      {/* Image */}
      {mainImage && (
        <div className={`${variant === 'grid' ? 'mb-4 aspect-square' : 'mb-6 aspect-video'} relative overflow-hidden bg-gray-600`}>
          <Image
            src={mainImage}
            alt={pump.name}
            fill
            className="object-contain object-center transition-transform duration-300 bg-transparent"
            sizes={variant === 'grid' 
              ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
              : "(max-width: 1024px) 100vw, 50vw"
            }
          />
        </div>
      )}

      {/* Content */}
      <div className={variant === 'grid' ? 'space-y-2' : 'space-y-4'}>
        {pump.category && (
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {pump.category}
          </div>
        )}
        
        <h3 className={`${variant === 'grid' ? 'text-lg' : 'text-2xl md:text-3xl'} font-semibold text-gray-900 group-hover:text-gray-700 transition-colors`}>
          {pump.name || pump.title}
        </h3>

        {pump.feature && (
          <div className="inline-block px-4 py-2 border-2 border-gray-900 bg-white group-hover:bg-gray-900 transition-colors duration-300">
            <span className="text-sm font-bold text-gray-900 uppercase tracking-wide group-hover:text-white transition-colors duration-300">
              with {pump.feature}
            </span>
          </div>
        )}

        {pump.description && (
          <p className={`${variant === 'grid' ? 'text-sm' : 'text-base'} text-gray-600 ${variant === 'grid' ? 'line-clamp-2' : 'leading-relaxed'}`}>
            {pump.description}
          </p>
        )}

        {variant === 'large' && (
          <div className="pt-4 flex items-center justify-between border-t border-gray-200">
            <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
              Learn More
            </span>
            <svg
              className="w-5 h-5 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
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
          </div>
        )}
      </div>

      {/* Hover indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </Link>
  );
}

