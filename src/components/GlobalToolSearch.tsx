import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES_15, getCategory15BySlug } from '../data/categories15';
import { COUNTRIES, CountryCode, getCountryByCode } from '../data/countries';
import { PUBLISHED_TOOLS } from '../data/tools';
import {
  BUSINESS_TYPES,
  BusinessType,
  DETAILED_CATEGORIES,
  SortOption,
  TOOL_TYPES,
  ToolType,
} from '../data/toolTypes';
import {
  countActiveFilters,
  filterAndSortTools,
  getAutocompleteSuggestions,
} from '../utils/toolSearch';
import { ToolCard } from './ToolCard';

interface GlobalToolSearchProps {
  initialCountry?: CountryCode | 'all';
  initialCategory?: string;
  initialQuery?: string;
  lockCountry?: boolean;
  alwaysShowResults?: boolean;
  onFiltersChange?: (state: {
    query: string;
    country: CountryCode | 'all';
    category: string;
    businessType: BusinessType | 'all';
    toolType: ToolType | 'all';
    sort: SortOption;
  }) => void;
}

export const GlobalToolSearch: React.FC<GlobalToolSearchProps> = ({
  initialCountry = 'all',
  initialCategory = 'all',
  initialQuery = '',
  lockCountry = false,
  alwaysShowResults = false,
  onFiltersChange,
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [country, setCountry] = useState<CountryCode | 'all'>(initialCountry);
  const [category, setCategory] = useState<string>(initialCategory);
  const [businessType, setBusinessType] = useState<BusinessType | 'all'>('all');
  const [toolType, setToolType] = useState<ToolType | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('relevant');
  const [showFilters, setShowFilters] = useState(alwaysShowResults);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCountry(initialCountry);
  }, [initialCountry]);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    onFiltersChange?.({ query, country, category, businessType, toolType, sort });
  }, [query, country, category, businessType, toolType, sort, onFiltersChange]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredTools = useMemo(
    () =>
      filterAndSortTools(PUBLISHED_TOOLS, {
        query,
        country,
        category,
        businessType,
        toolType,
        sort,
      }),
    [query, country, category, businessType, toolType, sort]
  );

  const suggestions = useMemo(
    () => getAutocompleteSuggestions(PUBLISHED_TOOLS, query, 7),
    [query]
  );

  const activeCount = countActiveFilters({
    query,
    country: lockCountry ? 'all' : country,
    category,
    businessType,
    toolType,
  });

  const shouldShowGrid = alwaysShowResults || activeCount > 0;

  const clearAll = () => {
    setQuery('');
    if (!lockCountry) setCountry('all');
    setCategory('all');
    setBusinessType('all');
    setToolType('all');
    setSort('relevant');
    setShowSuggestions(false);
  };

  const quickTerms = [
    'Profit Margin',
    'Startup Cost',
    'Invoice',
    'Sales Tax',
    'E-Commerce',
    'CAC',
    'ROI',
    'SWOT',
  ];

  const selectClass =
    'w-full h-10 px-3 rounded-xl bg-[#FAF8FF] dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700 text-xs sm:text-sm font-medium text-[#172554] dark:text-white focus:outline-none focus:border-[#9333EA] focus:ring-2 focus:ring-[#9333EA]/15';

  const activeCategoryLabel = getCategory15BySlug(category)?.name || category;

  return (
    <div
      ref={containerRef}
      className="p-3 sm:p-4 rounded-2xl glass-surface border border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_8px_28px_-14px_rgba(126,34,206,0.22)]"
    >
      {/* Search Input Row */}
      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
        <div className="relative flex-1">
          <Search
            className="w-5 h-5 text-[#64748B] dark:text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onFocus={() => setShowSuggestions(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            aria-label="Search business tools, calculators or categories"
            placeholder="Search business tools, calculators or categories..."
            className="w-full h-12 sm:h-13 pl-12 pr-10 rounded-full bg-white dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700 text-sm sm:text-base text-[#172554] dark:text-white placeholder:text-[#64748B] shadow-inner focus:outline-none focus:border-[#9333EA] focus:ring-2 focus:ring-[#9333EA]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#64748B] hover:text-[#14213D] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Autocomplete Dropdown */}
          {showSuggestions && query.trim().length > 0 && suggestions.length > 0 && (
            <div
              role="listbox"
              aria-label="Search suggestions"
              className="absolute left-0 right-0 top-full mt-2 rounded-xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700 shadow-xl z-30 overflow-hidden"
            >
              {suggestions.map((sug, idx) => (
                <button
                  key={`${sug.kind}-${sug.label}-${idx}`}
                  type="button"
                  role="option"
                  onClick={() => {
                    setShowSuggestions(false);
                    if (sug.kind === 'tool' && sug.url) {
                      navigate(sug.url);
                    } else if (sug.kind === 'category') {
                      setCategory(sug.value);
                      setShowFilters(true);
                    } else {
                      setQuery(sug.label);
                    }
                  }}
                  className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-[#F4F7FB] dark:hover:bg-[#0B1220] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#14213D] dark:text-white truncate">
                      {sug.label}
                    </div>
                    <div className="text-[11px] text-[#64748B] dark:text-slate-400">
                      {sug.kind === 'tool' ? sug.value : 'Filter by category'}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          aria-label="Toggle advanced filters"
          className={`inline-flex items-center justify-center gap-2 h-12 sm:h-13 px-5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-md shadow-purple-500/25 ${
            showFilters || activeCount > 0
              ? 'bg-gradient-to-r from-[#7E22CE] to-[#9333EA] text-white'
              : 'bg-gradient-to-r from-[#9333EA] to-[#6366F1] hover:from-[#7E22CE] hover:to-[#4F46E5] text-white'
          }`}
        >
          <SlidersHorizontal className="w-4.5 h-4.5" />
          <span className="hidden sm:inline">Filters{activeCount > 0 ? ` (${activeCount})` : ''}</span>
          {activeCount > 0 && <span className="sm:hidden">{activeCount}</span>}
        </button>
      </div>

      {/* Quick suggestions */}
      {!alwaysShowResults && (
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#64748B] dark:text-slate-400">Try:</span>
          {quickTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                setShowSuggestions(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-xs font-medium text-[#14213D] dark:text-slate-200 hover:border-[#D4A017] hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors cursor-pointer whitespace-nowrap"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {/* Combined Filters Panel */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-[#E2E8F0] dark:border-slate-700/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {!lockCountry && (
            <div>
              <label htmlFor="gf-country" className="block text-[11px] font-semibold text-[#64748B] dark:text-slate-400 mb-1">
                Country
              </label>
              <select
                id="gf-country"
                value={country}
                onChange={(e) => setCountry(e.target.value as CountryCode | 'all')}
                className={selectClass}
              >
                <option value="all">All Countries</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="gf-cat" className="block text-[11px] font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Category
            </label>
            <select
              id="gf-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              <option value="all">All Categories</option>
              <optgroup label="15 Popular Business Categories">
                {CATEGORIES_15.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Core Tool Suites">
                <option value="calculators">Business Calculators</option>
                <option value="finance">Business Finance Tools</option>
                <option value="productivity">Business Productivity Tools</option>
              </optgroup>
              <optgroup label="Specialized Categories">
                {DETAILED_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label htmlFor="gf-biz" className="block text-[11px] font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Business Type
            </label>
            <select
              id="gf-biz"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value as BusinessType | 'all')}
              className={selectClass}
            >
              <option value="all">All Business Types</option>
              {BUSINESS_TYPES.map((bt) => (
                <option key={bt} value={bt}>
                  {bt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="gf-type" className="block text-[11px] font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Tool Type
            </label>
            <select
              id="gf-type"
              value={toolType}
              onChange={(e) => setToolType(e.target.value as ToolType | 'all')}
              className={selectClass}
            >
              <option value="all">All Tools</option>
              {TOOL_TYPES.map((tt) => (
                <option key={tt} value={tt}>
                  {tt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="gf-sort" className="block text-[11px] font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Sort By
            </label>
            <select
              id="gf-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className={selectClass}
            >
              <option value="relevant">Most Relevant</option>
              <option value="recent">Recently Added</option>
              <option value="alphabetical">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>
      )}

      {/* Active filter indicators + Clear All */}
      {(activeCount > 0 || alwaysShowResults) && (
        <div className="mt-4 pt-3 border-t border-[#E2E8F0]/80 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-numeric font-semibold text-[#14213D] dark:text-white">
              {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} found
            </span>
            {!lockCountry && country !== 'all' && (
              <span className="px-2 py-0.5 rounded bg-[#14213D]/10 dark:bg-[#D4A017]/20 text-[#14213D] dark:text-[#EAB308] font-medium">
                {getCountryByCode(country)?.flag} {getCountryByCode(country)?.shortName}
              </span>
            )}
            {category !== 'all' && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8FF] dark:bg-purple-900/40 text-[#7E22CE] dark:text-purple-200 font-semibold">
                {activeCategoryLabel}
              </span>
            )}
            {businessType !== 'all' && (
              <span className="px-2 py-0.5 rounded bg-[#059669]/10 text-[#059669] dark:text-emerald-400 font-medium">
                {businessType}
              </span>
            )}
            {toolType !== 'all' && (
              <span className="px-2 py-0.5 rounded bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-[#64748B] dark:text-slate-300 font-medium">
                {toolType}
              </span>
            )}
          </div>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>
      )}

      {/* Results Area */}
      {shouldShowGrid && (
        <div className="mt-5">
          {filteredTools.length === 0 ? (
            <div className="py-10 px-4 text-center rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/70">
              <p className="text-sm font-bold text-[#14213D] dark:text-white">
                No matching business tools found
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Try broadening your keyword or clearing one or more active filters.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-4 inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#14213D] dark:bg-[#D4A017] text-white dark:text-[#0B1220] text-xs font-semibold cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
