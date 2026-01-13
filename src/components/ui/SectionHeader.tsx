"use client";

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
  variant?: "default" | "minimal";
  isVisible?: boolean;
  textClass?: string;
  subtitleClass?: string;
  accentClass?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  variant = "default",
  isVisible = true,
  textClass = "text-gray-900",
  subtitleClass = "text-industrial-grey",
  accentClass = "bg-steel-blue",
}: SectionHeaderProps) {
  const animationClass = isVisible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-8";

  if (variant === "minimal") {
    return (
      <div className="mb-12 md:mb-16">
        <div className={`transition-all duration-700 ${animationClass}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-8 h-px ${accentClass}`} />
            <span className="text-[10px] font-bold text-steel-blue uppercase tracking-[0.3em]">
              Precision Engineering
            </span>
          </div>
          <h2
            className={`text-3xl md:text-4xl font-heading font-bold ${textClass} tracking-tight`}
          >
            {title}
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-16 md:mb-24">
      <div className={`transition-all duration-700 ${animationClass}`}>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-8 h-px ${accentClass}`} />
            <span className="text-[10px] font-bold text-steel-blue uppercase tracking-[0.3em]">
              Quality & Industry Standards
            </span>
            <div className={`w-8 h-px ${accentClass}`} />
          </div>
          <h2
            className={`text-4xl md:text-5xl lg:text-6xl font-heading font-bold ${textClass} mb-4 leading-tight tracking-tight text-center max-w-4xl`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`text-lg md:text-xl font-medium ${subtitleClass} text-center max-w-2xl`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
