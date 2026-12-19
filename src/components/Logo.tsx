import React from 'react';

interface LogoProps {
  variant?: 'full' | 'compact' | 'icon';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '' }) => {
  const iconSize = variant === 'icon' ? 38 : variant === 'compact' ? 32 : 36;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="rbbLogoGrad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14213D" />
            <stop offset="100%" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient id="rbbArrowGrad" x1="18" y1="42" x2="48" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A017" />
            <stop offset="100%" stopColor="#EAB308" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#rbbLogoGrad)" />
        {/* Briefcase Handle */}
        <path
          d="M24 19V16C24 14.3431 25.3431 13 27 13H37C38.6569 13 40 14.3431 40 16V19"
          stroke="#EAB308"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Briefcase Frame */}
        <rect
          x="13"
          y="19"
          width="38"
          height="31"
          rx="6"
          fill="#FFFFFF"
          fillOpacity="0.1"
          stroke="#FFFFFF"
          strokeOpacity="0.92"
          strokeWidth="2.4"
        />
        {/* Chart Columns */}
        <rect x="20" y="37" width="4.5" height="7" rx="1.5" fill="#94A3B8" />
        <rect x="28" y="32" width="4.5" height="12" rx="1.5" fill="#E2E8F0" />
        <rect x="36" y="27" width="4.5" height="17" rx="1.5" fill="#059669" />
        {/* Upward Growth Arrow */}
        <path
          d="M19 33L29 26.5L35 29.5L44.5 21.5"
          stroke="url(#rbbArrowGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M39.5 21.5H44.5V26.5"
          stroke="#EAB308"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {variant !== 'icon' && (
        <span
          className={`font-extrabold tracking-tight leading-none text-[#14213D] dark:text-white ${
            variant === 'compact' ? 'text-base' : 'text-[1.18rem]'
          }`}
        >
          Raj<span className="text-[#1D3557] dark:text-slate-200">Business</span>
          <span className="text-[#D4A017] dark:text-[#EAB308]">Box</span>
        </span>
      )}
    </span>
  );
};
