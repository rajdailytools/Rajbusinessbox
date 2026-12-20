import React from 'react';

interface LogoProps {
  variant?: 'full' | 'compact' | 'icon';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '' }) => {
  const iconSize = variant === 'icon' ? 38 : variant === 'compact' ? 32 : 36;

  return (
    <span className={`inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="rbbBar1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="rbbBar2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
          <linearGradient id="rbbBar3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
          <linearGradient id="rbbArrow" x1="8" y1="40" x2="54" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>
        {/* Subtle lavender pill frame */}
        <rect x="2" y="2" width="60" height="60" rx="16" fill="#FAF5FF" stroke="#E9D5FF" strokeWidth="2" />
        {/* Rising chart bars */}
        <rect x="13" y="38" width="9" height="15" rx="3" fill="url(#rbbBar1)" />
        <rect x="27" y="30" width="9" height="23" rx="3" fill="url(#rbbBar2)" />
        <rect x="41" y="22" width="9" height="31" rx="3" fill="url(#rbbBar3)" />
        {/* Rising growth arrow */}
        <path
          d="M11 33L28 21L36 25L51 11"
          stroke="url(#rbbArrow)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42.5 11H51.5V20"
          stroke="#9333EA"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {variant !== 'icon' && (
        <span
          className={`font-extrabold tracking-tight leading-none text-[#172554] dark:text-white ${
            variant === 'compact' ? 'text-[1.08rem]' : 'text-[1.28rem]'
          }`}
        >
          RajBusiness
          <span className="text-[#9333EA] dark:text-[#C084FC]">Box</span>
        </span>
      )}
    </span>
  );
};
