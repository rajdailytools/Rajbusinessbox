import React from 'react';

interface LogoProps {
  variant?: 'full' | 'compact' | 'icon';
  className?: string;
}

/**
 * Premium RajBusinessBox Geometric Mark:
 * Sculpted dark-navy/violet growth pedestal ("Box") anchored by three rising
 * upward bars and a bold sweeping growth arrow—no empty outer square frame.
 */
export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '' }) => {
  const iconSize = variant === 'icon' ? 40 : variant === 'compact' ? 34 : 38;

  return (
    <span className={`inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0 ${className}`}>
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
          <linearGradient id="rbbBaseLeft" x1="10" y1="36" x2="32" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>
          <linearGradient id="rbbBaseRight" x1="32" y1="36" x2="54" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#581C87" />
          </linearGradient>
          <linearGradient id="rbbBarGold" x1="16" y1="26" x2="16" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="rbbBarBlue" x1="30" y1="18" x2="30" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="rbbBarViolet" x1="44" y1="10" x2="44" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
          <linearGradient id="rbbArrowGrad" x1="8" y1="34" x2="57" y2="7" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="48%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>

        {/* Isometric sculpted pedestal base ("Business Box") */}
        <path
          d="M10 42L32 52L32 60L10 50V42Z"
          fill="url(#rbbBaseLeft)"
        />
        <path
          d="M54 42L32 52L32 60L54 50V42Z"
          fill="url(#rbbBaseRight)"
        />
        <path
          d="M10 42L32 32L54 42L32 52L10 42Z"
          fill="#EDE9FE"
          opacity="0.92"
        />

        {/* Three sharp rising upward bar-graph columns */}
        <rect x="14" y="30" width="9" height="17" rx="2.5" fill="url(#rbbBarGold)" />
        <rect x="27.5" y="21" width="9" height="26" rx="2.5" fill="url(#rbbBarBlue)" />
        <rect x="41" y="13" width="9" height="34" rx="2.5" fill="url(#rbbBarViolet)" />

        {/* Subtle vertical specular highlights on bars */}
        <rect x="15.8" y="32" width="2" height="12" rx="1" fill="#FFFFFF" opacity="0.45" />
        <rect x="29.3" y="23" width="2" height="20" rx="1" fill="#FFFFFF" opacity="0.38" />
        <rect x="42.8" y="15" width="2" height="28" rx="1" fill="#FFFFFF" opacity="0.35" />

        {/* Bold sweeping growth arrow */}
        <path
          d="M8 29L27 16.5L34.5 21.5L54 8"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
        />
        <path
          d="M8 29L27 16.5L34.5 21.5L54 8"
          stroke="url(#rbbArrowGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44.5 7H55V17.5"
          stroke="#FFFFFF"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
        />
        <path
          d="M44.5 7H55V17.5"
          stroke="#9333EA"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {variant !== 'icon' && (
        <span
          className={`font-extrabold tracking-tight leading-none text-[#172554] dark:text-white ${
            variant === 'compact' ? 'text-[1.12rem]' : 'text-[1.34rem]'
          }`}
        >
          RajBusiness
          <span className="text-[#9333EA] dark:text-[#C084FC]">Box</span>
        </span>
      )}
    </span>
  );
};
