import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Check, Info } from 'lucide-react';
import { COUNTRIES, CountryCode, getCountryByCode } from '../data/countries';
import { getToolsForCountry } from '../data/tools';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useSEO } from '../hooks/useSEO';
import { formatCurrency, formatDateForCountry } from '../utils/formatters';
import { GlobalToolSearch } from '../components/GlobalToolSearch';
import { NotFoundPage } from './NotFoundPage';

interface CountryPageProps {
  countryCode: CountryCode;
}

export const CountryPage: React.FC<CountryPageProps> = ({ countryCode }) => {
  const country = getCountryByCode(countryCode);
  const {
    preferredCountry,
    rememberCountry,
    setPreferredCountry,
    setRememberCountry,
  } = useCountryPreference();

  useEffect(() => {
    if (country && preferredCountry !== country.code) {
      setPreferredCountry(country.code);
    }
  }, [country, preferredCountry, setPreferredCountry]);

  const tools = useMemo(
    () => (country ? getToolsForCountry(country.code) : []),
    [country]
  );

  const structuredData = useMemo(() => {
    if (!country) return undefined;
    const baseUrl = 'https://rajbusinessbox.online';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: country.name, item: `${baseUrl}${country.url}` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${country.name} Business Tools & Calculators`,
        description: country.seoDescription,
        url: `${baseUrl}${country.url}`,
      },
    ];
  }, [country]);

  useSEO({
    title: country?.seoTitle || 'Country Business Tools | RajBusinessBox',
    description:
      country?.seoDescription ||
      'Explore country-configured business calculators and productivity tools on RajBusinessBox.',
    path: country?.url || '/',
    noindex: !country || tools.length === 0,
    structuredData,
  });

  if (!country || tools.length === 0) {
    return <NotFoundPage />;
  }

  const sampleAmount = formatCurrency(
    country.code === 'japan' ? 125000 : 12500.5,
    country.currencyCode,
    country.defaultDecimals,
    country.locale
  );
  const sampleDate = formatDateForCountry(new Date(2026, 11, 18), country.code);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#1D3557] dark:hover:text-[#EAB308]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" />
          <li>
            <Link to="/all-tools" className="hover:text-[#1D3557] dark:hover:text-[#EAB308]">
              Countries
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" />
          <li aria-current="page" className="font-semibold text-[#14213D] dark:text-white">
            {country.flag} {country.name}
          </li>
        </ol>
      </nav>

      {/* Country Header Card */}
      <header className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#14213D] to-[#1D3557] text-white mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#EAB308]">
              <span>{country.region}</span>
              <span>&middot;</span>
              <span className="font-numeric">{tools.length} Published Tools</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3">
              <span aria-hidden="true">{country.flag}</span>
              <span>Business Tools for {country.name}</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {country.description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 shrink-0 lg:min-w-[230px]">
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
              <div className="text-[11px] text-slate-300">Default Currency</div>
              <div className="font-numeric text-sm font-bold text-[#EAB308] mt-0.5">
                {country.currencyCode} ({country.currencySymbol})
              </div>
              <div className="font-numeric text-[11px] text-slate-200 mt-0.5">e.g. {sampleAmount}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
              <div className="text-[11px] text-slate-300">Date Format</div>
              <div className="font-numeric text-sm font-bold text-white mt-0.5">{country.dateFormatLabel}</div>
              <div className="font-numeric text-[11px] text-slate-200 mt-0.5">e.g. {sampleDate}</div>
            </div>
            <button
              type="button"
              onClick={() => setRememberCountry(!rememberCountry)}
              className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                rememberCountry
                  ? 'bg-[#059669] text-white'
                  : 'bg-[#D4A017] hover:bg-[#EAB308] text-[#0B1220]'
              }`}
            >
              {rememberCountry && <Check className="w-3.5 h-3.5" />}
              <span>{rememberCountry ? 'Saved as Preferred Country' : 'Remember My Country'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Transparent Tax & Legal Notice */}
      <div className="mb-8 p-4 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 flex items-start gap-3 text-xs sm:text-sm text-[#64748B] dark:text-slate-300">
        <Info className="w-4.5 h-4.5 text-[#D4A017] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#14213D] dark:text-white">
            Tax &amp; Localization Notice:
          </strong>{' '}
          Tools automatically default to <span className="font-numeric font-semibold">{country.currencyCode}</span>{' '}
          formatting and {country.locale} number conventions. We do not hardcode statutory tax rates, legal
          requirements, or government schemes—always enter your applicable percentage rate ({country.taxLabelHint})
          manually inside each calculator.
        </p>
      </div>

      {/* Country-Scoped Combined Search & Filters */}
      <GlobalToolSearch
        initialCountry={country.code}
        lockCountry
        alwaysShowResults
      />

      {/* Switch Country Strip */}
      <section className="mt-14 pt-10 border-t border-[#E2E8F0] dark:border-slate-800">
        <h2 className="text-lg font-bold text-[#14213D] dark:text-white mb-4">
          Switch to Another Country
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {COUNTRIES.map((c) => {
            const active = c.code === country.code;
            return (
              <Link
                key={c.code}
                to={c.url}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#14213D] text-white border-[#D4A017]'
                    : 'bg-white dark:bg-[#131E33] border-[#E2E8F0] dark:border-slate-700 text-[#14213D] dark:text-slate-200 hover:border-[#D4A017]'
                }`}
              >
                <span aria-hidden="true">{c.flag}</span>
                <span className="truncate">{c.shortName}</span>
                <span className={`ml-auto font-numeric text-[10px] ${active ? 'text-[#EAB308]' : 'text-[#64748B]'}`}>
                  {c.currencyCode}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
