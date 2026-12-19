import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe } from 'lucide-react';
import { COUNTRIES, CountryCode } from '../data/countries';
import { getToolsForCountry } from '../data/tools';
import { useCountryPreference } from '../hooks/useCountryPreference';

interface CountryGridProps {
  compact?: boolean;
  showHeader?: boolean;
}

export const CountryGrid: React.FC<CountryGridProps> = ({
  compact = false,
  showHeader = true,
}) => {
  const { preferredCountry, rememberCountry, setPreferredCountry, setRememberCountry } =
    useCountryPreference();

  const handleSelect = (code: CountryCode) => {
    setPreferredCountry(code);
  };

  return (
    <section
      id="explore-by-country"
      aria-labelledby="countries-heading"
      className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16'}
    >
      {showHeader && (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308] inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>International Platform &middot; 10 Countries</span>
            </p>
            <h2
              id="countries-heading"
              className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white"
            >
              Explore Business Tools by Country
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
              Choose your country to discover relevant business calculators and productivity tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#14213D] dark:text-slate-200 cursor-pointer select-none px-3 py-2 rounded-xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => setRememberCountry(e.target.checked)}
                className="w-3.5 h-3.5 rounded accent-[#14213D] dark:accent-[#D4A017]"
              />
              <span>Remember My Country</span>
            </label>

            {preferredCountry !== 'all' && (
              <button
                type="button"
                onClick={() => setPreferredCountry('all')}
                className="text-xs font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline cursor-pointer whitespace-nowrap"
              >
                Show All Countries
              </button>
            )}
          </div>
        </div>
      )}

      {/* Strictly 10 visible country cards: 5 columns on desktop (lg+), 2 columns on mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
        {COUNTRIES.map((country) => {
          const isSelected = preferredCountry === country.code;
          const toolCount = getToolsForCountry(country.code).length;

          return (
            <Link
              key={country.code}
              to={country.url}
              onClick={() => handleSelect(country.code)}
              aria-current={isSelected ? 'true' : undefined}
              className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3557] ${
                isSelected
                  ? 'bg-[#14213D] dark:bg-[#1D3557] border-[#D4A017] text-white shadow-md'
                  : 'bg-white dark:bg-[#131E33] border-[#E2E8F0] dark:border-slate-700/80 text-[#14213D] dark:text-white hover:border-[#D4A017] dark:hover:border-[#D4A017] hover:shadow-md'
              }`}
            >
              {isSelected && (
                <span
                  aria-label="Selected country"
                  className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#D4A017] text-[#0B1220] flex items-center justify-center"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              )}

              <div>
                <div className="text-2xl sm:text-3xl leading-none mb-2.5" aria-hidden="true">
                  {country.flag}
                </div>
                <h3
                  className={`text-sm sm:text-[15px] font-bold leading-snug ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#14213D] dark:text-white group-hover:text-[#1D3557] dark:group-hover:text-[#EAB308]'
                  }`}
                >
                  {country.name}
                </h3>
                <p
                  className={`mt-1 font-numeric text-xs ${
                    isSelected ? 'text-[#EAB308]' : 'text-[#64748B] dark:text-slate-400'
                  }`}
                >
                  {country.currencyCode} ({country.currencySymbol})
                </p>
              </div>

              <div
                className={`mt-3.5 pt-2.5 border-t flex items-center justify-between text-[11px] font-semibold ${
                  isSelected
                    ? 'border-white/15 text-emerald-300'
                    : 'border-[#E2E8F0]/80 dark:border-slate-700/60 text-[#059669] dark:text-emerald-400'
                }`}
              >
                <span className="font-numeric">{toolCount} tools</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
