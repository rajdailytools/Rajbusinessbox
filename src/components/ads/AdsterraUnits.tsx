import React, { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { PUBLISHED_TOOLS } from '../../data/tools';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import {
  ADSTERRA_BANNERS,
  ADSTERRA_NATIVE,
  ADSTERRA_SMARTLINK,
  ADSTERRA_SOCIAL_BAR,
} from './adsterraConfig';
import { AdsterraBannerFrame } from './AdsterraBannerFrame';

/** Unit 1: 160x300 Desktop Sidebar Banner (only mounts on xl >= 1280px viewports) */
export const AdsterraBanner160x300: React.FC<{ className?: string }> = ({ className = '' }) => {
  const isDesktopSidebar = useMediaQuery('(min-width: 1280px)');
  if (!isDesktopSidebar) return null;
  return <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner160x300} className={className} />;
};

/** Unit 2: 160x600 Tall Desktop Sidebar Banner (only mounts on xl >= 1280px viewports) */
export const AdsterraBanner160x600: React.FC<{ className?: string }> = ({ className = '' }) => {
  const isDesktopSidebar = useMediaQuery('(min-width: 1280px)');
  if (!isDesktopSidebar) return null;
  return <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner160x600} className={className} />;
};

/** Unit 3: 300x250 Content Banner (fits cleanly on both mobile and desktop) */
export const AdsterraBanner300x250: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner300x250} className={className} />;
};

/** Unit 4: 320x50 Mobile Banner (only mounts on mobile < 768px viewports) */
export const AdsterraBanner320x50: React.FC<{ className?: string }> = ({ className = '' }) => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  if (!isMobile) return null;
  return <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner320x50} className={className} />;
};

/** Unit 5: 468x60 Horizontal Banner (never forced into narrow mobile screens; mounts >= 640px) */
export const AdsterraBanner468x60: React.FC<{ className?: string }> = ({ className = '' }) => {
  const isTabletOrDesktop = useMediaQuery('(min-width: 640px)');
  if (!isTabletOrDesktop) return null;
  return <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner468x60} className={className} />;
};

/** Unit 6: 728x90 Leaderboard Banner (maintains exact 728x90 dimensions; mounts >= 768px) */
export const AdsterraBanner728x90: React.FC<{ className?: string }> = ({ className = '' }) => {
  const isDesktopLeaderboard = useMediaQuery('(min-width: 768px)');
  if (!isDesktopLeaderboard) return null;
  return <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner728x90} className={className} />;
};

/**
 * Responsive Header Ad Strip:
 * Mounts 728x90 on desktop (>= 768px) or 320x50 on mobile (< 768px) without rendering hidden ads.
 */
export const AdsterraResponsiveHeaderBanner: React.FC = () => {
  const isDesktopLeaderboard = useMediaQuery('(min-width: 768px)');
  return (
    <div className="no-print w-full py-2 px-2 overflow-hidden">
      <div className="max-w-7xl mx-auto flex justify-center">
        {isDesktopLeaderboard ? (
          <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner728x90} />
        ) : (
          <AdsterraBannerFrame config={ADSTERRA_BANNERS.banner320x50} />
        )}
      </div>
    </div>
  );
};

/**
 * Unit 7: Adsterra Native Banner
 * Preserves the exact required container ID and injects the invoke script once without duplicates.
 */
export const AdsterraNativeBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = wrapperRef.current;
    if (!container) return;

    // Remove any stale duplicate script with the exact same src before attaching cleanly
    const existing = document.querySelectorAll<HTMLScriptElement>(
      `script[src="${ADSTERRA_NATIVE.scriptSrc}"]`
    );
    existing.forEach((el) => el.remove());

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA_NATIVE.scriptSrc;
    container.prepend(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <aside
      aria-label="Sponsored Business Recommendations"
      data-adsterra-unit="adsterra-native"
      className={`no-print w-full max-w-full overflow-hidden ${className}`}
    >
      <div className="rounded-2xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 p-4 sm:p-5 shadow-sm">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B] dark:text-slate-400 mb-3 select-none">
          Advertisement
        </div>
        <div ref={wrapperRef} className="w-full min-h-[100px] overflow-hidden">
          <div id={ADSTERRA_NATIVE.containerId} />
        </div>
      </div>
    </aside>
  );
};

/**
 * Unit 8: Adsterra Smartlink
 * Clearly labeled optional sponsored external link. No auto-redirects or deceptive triggers.
 */
export const AdsterraSmartlinkCard: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className = '',
}) => {
  if (compact) {
    return (
      <aside
        aria-label="Sponsored Partner Link"
        data-adsterra-unit="adsterra-smartlink"
        className={`no-print p-3.5 rounded-xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 text-left ${className}`}
      >
        <div className="text-[10px] font-medium text-[#68758A] dark:text-slate-400">
          Sponsored Partner
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#172033] dark:text-slate-200 font-semibold">
          Explore Featured Business Offers
        </p>
        <a
          href={ADSTERRA_SMARTLINK.url}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline"
        >
          <span>Visit Sponsored Link</span>
          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
        </a>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      data-adsterra-unit="adsterra-smartlink"
      className={`no-print p-5 rounded-2xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm ${className}`}
    >
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B] dark:text-slate-400">
          Advertisement &middot; External Partner
        </div>
        <p className="mt-1 text-sm sm:text-base font-bold text-[#172554] dark:text-white">
          Discover Additional Offers &amp; Tools for Growing Businesses
        </p>
        <p className="mt-0.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-300">
          Optional sponsored link opening in a new tab. Supports free access to all {PUBLISHED_TOOLS.length} RajBusinessBox tools.
        </p>
      </div>
      <a
        href={ADSTERRA_SMARTLINK.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full border border-[#E9D5FF] dark:border-slate-700 bg-[#FAF8FF] dark:bg-[#0B0E1D] text-xs sm:text-sm font-bold text-[#7E22CE] dark:text-[#C084FC] hover:border-[#9333EA] transition-colors whitespace-nowrap shrink-0"
      >
        <span>Visit Sponsored Link</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </aside>
  );
};

let socialBarInjected = false;

/**
 * Unit 9: Adsterra Social Bar
 * Global script loader — executes strictly once per browser session, preventing duplicates.
 */
export const AdsterraSocialBar: React.FC = () => {
  useEffect(() => {
    if (socialBarInjected) return;
    const alreadyPresent = document.querySelector(
      `script[src="${ADSTERRA_SOCIAL_BAR.scriptSrc}"]`
    );
    if (alreadyPresent) {
      socialBarInjected = true;
      return;
    }

    socialBarInjected = true;
    const script = document.createElement('script');
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA_SOCIAL_BAR.scriptSrc;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
};
