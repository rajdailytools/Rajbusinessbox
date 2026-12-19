import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Home, LayoutGrid } from 'lucide-react';
import { PUBLISHED_TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';

export const NotFoundPage: React.FC = () => {
  const location = useLocation();

  useSEO({
    title: '404 – Page Not Found | RajBusinessBox',
    description: `The requested page could not be found on RajBusinessBox. Return to Home or browse all ${PUBLISHED_TOOLS.length} business tools.`,
    path: location.pathname,
    noindex: true,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
      <div className="p-8 sm:p-12 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="font-numeric text-5xl sm:text-6xl font-extrabold text-[#14213D] dark:text-[#EAB308]">
          404
        </div>
        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-md mx-auto leading-relaxed">
          We couldn&rsquo;t find a page at{' '}
          <span className="font-numeric text-xs px-1.5 py-0.5 rounded bg-[#F4F7FB] dark:bg-[#0B1220] text-[#14213D] dark:text-slate-200 border border-[#E2E8F0] dark:border-slate-700 break-all">
            {location.pathname}
          </span>
          . Check the URL or navigate back to our business toolkit below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#14213D] hover:bg-[#1D3557] dark:bg-[#D4A017] dark:hover:bg-[#EAB308] text-white dark:text-[#0B1220] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            <span>Go to Home</span>
          </Link>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F4F7FB] dark:bg-[#0B1220] text-sm font-semibold text-[#14213D] dark:text-white hover:border-[#D4A017] transition-colors whitespace-nowrap"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Browse All {PUBLISHED_TOOLS.length} Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
