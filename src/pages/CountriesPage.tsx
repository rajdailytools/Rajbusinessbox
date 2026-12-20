import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CountryGrid } from '../components/CountryGrid';
import { COUNTRIES } from '../data/countries';
import { PUBLISHED_TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';

export const CountriesPage: React.FC = () => {
  useSEO({
    title: 'Business Tools by Country – 10 Global Regions | RajBusinessBox',
    description: `Choose from ${COUNTRIES.length} supported countries with localized currency symbols, date conventions, and rounding rules across ${PUBLISHED_TOOLS.length} free online business tools.`,
    path: '/countries',
  });

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" />
          <li aria-current="page" className="font-semibold text-[#172554] dark:text-white">
            Countries
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
          International Currency &amp; Format Support
        </p>
        <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
          Explore Business Tools by Country
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
          Select your country to load default currency formatting and date conventions across calculators. Tax rates remain strictly user-entered and are never hardcoded.
        </p>
      </header>

      <CountryGrid compact showHeader />
    </div>
  );
};
