import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Home, LayoutGrid } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const NotFoundPage: React.FC = () => {
  const location = useLocation();

  useSEO({
    title: '404 – Page Not Found | RajBusinessBox',
    description: 'The requested page could not be found on RajBusinessBox. Return to Home or browse all 18 business tools.',
    path: location.pathname,
    noindex: true,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
      <div className="p-8 sm:p-12 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="font-numeric text-5xl sm:text-6xl font-extrabold text-[#1D4ED8] dark:text-[#FCD34D]">
          404
        </div>
        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#68758A] dark:text-slate-300 max-w-md mx-auto leading-relaxed">
          We couldn&rsquo;t find a page at{' '}
          <span className="font-numeric text-xs px-1.5 py-0.5 rounded bg-[#F5F8FF] dark:bg-[#101827] text-[#172033] dark:text-slate-200 border border-[#E3EAF4] dark:border-slate-700 break-all">
            {location.pathname}
          </span>
          . Check the URL or navigate back to our business toolkit below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            <span>Go to Home</span>
          </Link>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-[#F5F8FF] dark:bg-[#101827] text-sm font-semibold text-[#172033] dark:text-white hover:border-[#1D4ED8] transition-colors whitespace-nowrap"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Browse All 18 Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
