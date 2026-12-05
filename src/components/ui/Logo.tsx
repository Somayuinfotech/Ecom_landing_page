import React from "react";
import { Link } from "react-router";

interface LogoProps {
  className?: string;
  showText?: boolean;
  textColor?: string;
  size?: "sm" | "md" | "lg";
  tagline?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  showText = true,
  textColor = "text-slate-900",
  size = "md",
  tagline,
}) => {
  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-11 h-11",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 group transition-transform duration-200 active:scale-95 ${className}`}
      aria-label="Aristocarat Home"
    >
      {/* Gold crown with a solitaire diamond on top */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transition-transform duration-300 group-hover:-rotate-3"
        >
          <defs>
            <linearGradient id="crownGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2B25C" />
              <stop offset="100%" stopColor="#B8741A" />
            </linearGradient>
          </defs>
          {/* Diamond */}
          <path
            d="M20 3 L24 7.5 L20 13 L16 7.5 Z M16 7.5 H24"
            stroke="url(#crownGold)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Crown body */}
          <path
            d="M5 15 L12 27 L20 16 L28 27 L35 15 L32 33 H8 Z"
            stroke="url(#crownGold)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Inner facets */}
          <path
            d="M12 27 L20 33 L28 27 M20 16 V33"
            stroke="url(#crownGold)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="5" cy="14.5" r="1.4" fill="#C98E2E" />
          <circle cx="35" cy="14.5" r="1.4" fill="#C98E2E" />
        </svg>
      </div>

      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`font-serif font-medium tracking-tight ${textColor} ${textSizes[size]}`}>
            Aristocarat
          </span>
          {tagline && (
            <span className="text-[10px] text-slate-500 font-medium mt-1 tracking-wide">
              {tagline}
            </span>
          )}
        </span>
      )}
    </Link>
  );
};
