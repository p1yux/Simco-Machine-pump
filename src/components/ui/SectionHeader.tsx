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
  subtitleClass = "text-gray-500",
  accentClass = "bg-gray-900",
}: SectionHeaderProps) {
  const animationClass = isVisible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-12";

  if (variant === "minimal") {
    return (
      <div className="mb-12 md:mb-16">
        <div className={`transition-all duration-1000 ${animationClass}`}>
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-px ${accentClass}`} />
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-[0.4em]">
              Section_01
            </span>
          </div>
          <h2
            suppressHydrationWarning
            className={`text-3xl md:text-5xl font-heading font-bold ${textClass} tracking-tighter`}
          >
            {title}
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-20 md:mb-32">
      <div className={`transition-all duration-1000 ${animationClass}`}>
        <div className="flex flex-col items-start gap-8">
          <div className="flex items-center gap-4 group">
            <div
              className={`w-16 h-px ${accentClass} group-hover:w-24 transition-all duration-500`}
            />
            <span className="text-[11px] font-bold text-gray-900 uppercase tracking-[0.5em]">
              Precision Flow Systems
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-end w-full">
            <h2
              suppressHydrationWarning
              className={`text-5xl md:text-7xl lg:text-8xl font-heading font-bold ${textClass} leading-[0.9] tracking-tighter`}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                className={`text-lg md:text-xl font-light ${subtitleClass} max-w-xl leading-relaxed`}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
