'use client';

/**
 * Reusable SectionHeader component
 * @param {string} title - Main title text
 * @param {string} subtitle - Subtitle text (optional)
 * @param {string} variant - Header variant: 'default' or 'minimal'
 * @param {boolean} isVisible - Whether the header should be visible
 */
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  variant?: 'default' | 'minimal';
  isVisible?: boolean;
  textClass?: string;
  subtitleClass?: string;
  accentClass?: string;
}

export default function SectionHeader({ 
  title, 
  subtitle, 
  variant = 'default',
  isVisible = true,
  textClass = 'text-gray-900',
  subtitleClass = 'text-gray-600',
  accentClass = 'bg-gray-900',
}: SectionHeaderProps) {
  const animationClass = isVisible 
    ? 'opacity-100 translate-y-0' 
    : 'opacity-0 translate-y-8';

  if (variant === 'minimal') {
    return (
      <div className="mb-12 md:mb-16">
        <div className={`transition-all duration-700 ${animationClass}`}>
          <div className={`w-16 h-px ${accentClass} mb-4`} />
          <h2 className={`text-3xl md:text-4xl font-bold ${textClass}`}>
            {title}
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12 md:mb-16 text-center">
      <div className={`transition-all duration-700 ${animationClass}`}>
        <h2 className={`text-4xl md:text-5xl lg:text-6xl font-medium ${textClass} mb-3 leading-tight tracking-tight`}>
          {title}
          {subtitle && (
            <>
              <br />
              <span className={subtitleClass}>{subtitle}</span>
            </>
          )}
        </h2>
        <div className={`mt-6 w-16 h-px ${accentClass} mx-auto`} />
      </div>
    </div>
  );
}


