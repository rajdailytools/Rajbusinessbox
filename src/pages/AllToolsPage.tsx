import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  AdsterraBanner160x300,
  AdsterraSmartlinkCard,
} from '../components/ads/AdsterraUnits';
import { GlobalToolSearch } from '../components/GlobalToolSearch';
import { PUBLISHED_TOOLS } from '../data/tools';
import { CountryCode } from '../data/countries';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useSEO } from '../hooks/useSEO';

export const AllToolsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { preferredCountry } = useCountryPreference();

  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const urlCountry = searchParams.get('country') as CountryCode | 'all' | null;
  const initialCountry = urlCountry || preferredCountry || 'all';

  useSEO({
    title: `All ${PUBLISHED_TOOLS.length} Business Tools – Calculators, Finance & Productivity | RajBusinessBox`,
    description: `Browse, search, and filter all ${PUBLISHED_TOOLS.length} free online business tools on RajBusinessBox across 14 categories, 8 business types, and 10 countries.`,
    path: '/all-tools',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#1D3557] dark:hover:text-[#EAB308]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" />
          <li aria-current="page" className="font-semibold text-[#14213D] dark:text-white">
            All Tools
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">
          Complete International Directory
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
          All Business Tools
        </h1>
        <p className="mt-2.5 text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
          Search and filter all {PUBLISHED_TOOLS.length} free business calculators, financial models, planners,
          generators, and trackers across 14 categories and 10 countries.
        </p>
      </header>

      <div className="flex flex-col xl:flex-row gap-6 items-start">
        <div className="flex-1 min-w-0 w-full">
          <GlobalToolSearch
            initialCountry={initialCountry}
            initialCategory={initialCategory}
            initialQuery={initialQuery}
            alwaysShowResults
          />
        </div>

        {/* Desktop Sidebar (xl >= 1280px) — preserves existing Adsterra placement */}
        <div className="hidden xl:flex flex-col gap-5 w-[166px] shrink-0 sticky top-20 self-start">
          <AdsterraBanner160x300 />
          <AdsterraSmartlinkCard compact />
        </div>
      </div>
    </div>
  );
};
