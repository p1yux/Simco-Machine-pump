"use client";

import Link from "next/link";
import Image from "next/image";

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
  variant = "grid",
  index = 0,
  isVisible = true,
}) {
  const baseClasses =
    "group relative bg-white border border-gray-100 transition-all duration-700 hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.08)]";
  const variantClasses = variant === "grid" ? "p-8" : "p-10 md:p-16";

  const animationClass = isVisible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-12";
  const animationDelay =
    variant === "grid" ? `${index * 100}ms` : `${index * 200}ms`;

  const mainImage =
    Array.isArray(pump.images) && pump.images.length > 0
      ? pump.images[0]
      : pump.image;

  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses} ${animationClass}`}
      style={{ transitionDelay: animationDelay }}
    >
      <div className="absolute top-0 left-0 w-1 h-0 bg-gray-900 transition-all duration-500 group-hover:h-full" />

      {/* Image Container */}
      {mainImage && (
        <div
          className={`${
            variant === "grid" ? "mb-10 aspect-square" : "mb-12 aspect-video"
          } relative overflow-hidden bg-gray-50/50 group-hover:bg-white transition-colors duration-700`}
        >
          <Image
            src={mainImage}
            alt={pump.name}
            fill
            className="object-contain p-8 mix-blend-multiply transition-transform duration-1000 group-hover:scale-105"
            sizes={
              variant === "grid"
                ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                : "(max-width: 1024px) 100vw, 50vw"
            }
          />
        </div>
      )}

      {/* Content */}
      <div className={variant === "grid" ? "space-y-4" : "space-y-8"}>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-serif italic text-gray-400 group-hover:text-gray-900 transition-colors duration-500 uppercase tracking-widest">
            {pump.category || "Series_Type"}
          </span>
          <span className="text-[9px] font-mono text-gray-300">
            MOD_{index + 1}
          </span>
        </div>

        <h3
          className={`${
            variant === "grid" ? "text-xl" : "text-3xl md:text-5xl"
          } font-heading font-bold text-gray-900 leading-tight tracking-tight`}
        >
          {pump.name || pump.title}
        </h3>

        {pump.description && (
          <p
            className={`${
              variant === "grid" ? "text-sm" : "text-lg"
            } text-gray-500 font-light leading-relaxed ${
              variant === "grid" ? "line-clamp-2" : "max-w-xl"
            }`}
          >
            {pump.description}
          </p>
        )}

        <div className="pt-6 flex items-center justify-between border-t border-gray-50">
          <span className="text-[10px] font-bold text-gray-900 uppercase tracking-widest group-hover:translate-x-1 transition-transform duration-500">
            View Datasheet
          </span>
          <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-gray-900 group-hover:border-gray-900 transition-all duration-500">
            <svg
              className="w-3 h-3 text-gray-400 group-hover:text-white transition-colors"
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
        </div>
      </div>
    </Link>
  );
}
