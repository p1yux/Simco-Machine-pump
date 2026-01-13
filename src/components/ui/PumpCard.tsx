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
    "group relative bg-white border border-gray-100 transition-all duration-500 hover:border-steel-blue hover:shadow-2xl hover:-translate-y-2";
  const variantClasses = variant === "grid" ? "p-6" : "p-8 md:p-12";

  const animationClass = isVisible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-8";
  const animationDelay =
    variant === "grid" ? `${index * 50}ms` : `${index * 100}ms`;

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
      {/* Image Container */}
      {mainImage && (
        <div
          className={`${
            variant === "grid" ? "mb-6 aspect-square" : "mb-8 aspect-video"
          } relative overflow-hidden bg-gray-50 rounded-lg group-hover:bg-white transition-colors duration-500`}
        >
          <Image
            src={mainImage}
            alt={pump.name}
            fill
            className="object-contain p-4 transition-transform duration-700 group-hover:scale-110"
            sizes={
              variant === "grid"
                ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                : "(max-width: 1024px) 100vw, 50vw"
            }
          />
        </div>
      )}

      {/* Content */}
      <div className={variant === "grid" ? "space-y-3" : "space-y-6"}>
        <div className="flex items-center gap-2">
          <span className="w-4 h-px bg-steel-blue" />
          <span className="text-[10px] font-bold text-steel-blue uppercase tracking-[0.2em]">
            {pump.category || "Pump Technology"}
          </span>
        </div>

        <h3
          className={`${
            variant === "grid" ? "text-lg" : "text-2xl md:text-3xl"
          } font-heading font-bold text-gray-900 leading-tight`}
        >
          {pump.name || pump.title}
        </h3>

        {pump.description && (
          <p
            className={`${
              variant === "grid" ? "text-xs" : "text-sm"
            } text-industrial-grey leading-relaxed ${
              variant === "grid" ? "line-clamp-2" : ""
            }`}
          >
            {pump.description}
          </p>
        )}

        <div className="pt-4 flex items-center justify-between border-t border-gray-100">
          <span className="text-[10px] font-bold text-gray-900 uppercase tracking-[0.2em] group-hover:text-steel-blue transition-colors">
            Technical Specs
          </span>
          <svg
            className="w-4 h-4 text-steel-blue -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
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
    </Link>
  );
}
