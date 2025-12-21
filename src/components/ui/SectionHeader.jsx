'use client';

/**
 * Reusable SectionHeader component
 * @param {string} title - Main title text
 * @param {string} subtitle - Subtitle text (optional)
 * @param {string} variant - Header variant: 'default' or 'minimal'
 * @param {boolean} isVisible - Whether the header should be visible
 */
export default function SectionHeader({ 
  title, 
  subtitle, 
  variant = 'default',
  isVisible = true 
}) {
  const animationClass = isVisible 
    ? 'opacity-100 translate-y-0' 
    : 'opacity-0 translate-y-8';

  if (variant === 'minimal') {
    return (
      <div className="mb-12 md:mb-16">
        <div className={`transition-all duration-700 ${animationClass}`}>
          <div className="w-16 h-px bg-gray-900 mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {title}
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12 md:mb-16">
      <div className={`transition-all duration-700 ${animationClass}`}>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
          {title}
          {subtitle && (
            <>
              <br />
              <span className="text-gray-600">{subtitle}</span>
            </>
          )}
        </h2>
        <div className="mt-6 w-16 h-px bg-gray-900" />
      </div>
    </div>
  );
}


