import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import {
  AdsterraBanner160x300,
  AdsterraSmartlinkCard,
} from '../components/ads/AdsterraUnits';
import { ToolCard } from '../components/ToolCard';
import { CATEGORIES, TOOLS, ToolCategoryId } from '../data/tools';
import { useSEO } from '../hooks/useSEO';

export const AllToolsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = (searchParams.get('category') as ToolCategoryId | 'all' | null) || 'all';
  const query = searchParams.get('q') || '';

  useSEO({
    title: 'All 18 Business Tools – Calculators, Finance & Productivity | RajBusinessBox',
    description:
      'Browse and filter all 18 free online business tools on RajBusinessBox across Business Calculators, Business Finance Tools, and Business Productivity Tools.',
    path: '/all-tools',
  });

  const setCategory = (cat: string) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const setQuery = (val: string) => {
    const next = new URLSearchParams(searchParams);
    if (!val) next.delete('q');
    else next.set('q', val);
    setSearchParams(next, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchCategory = activeCategory === 'all' || tool.category === activeCategory;
      const matchQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#68758A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" />
          <li aria-current="page" className="font-semibold text-[#172033] dark:text-white">
            All Tools
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Complete Directory</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white">
          All Business Tools
        </h1>
        <p className="mt-2.5 text-base text-[#68758A] dark:text-slate-300 max-w-2xl">
          Explore our complete suite of 18 practical calculators, financial models, and document utilities designed for everyday business decisions.
        </p>
      </header>

      {/* Search & Category Filter Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 mb-8 space-y-4">
        <div className="relative">
          <Search className="w-4.5 h-4.5 text-[#68758A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter tools by name or keyword"
            placeholder="Filter tools by name, formula, or keyword (e.g., Margin, EMI, Invoice, Barcode)..."
            className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white placeholder:text-[#68758A] focus:outline-none focus:border-[#1D4ED8]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#68758A] hover:text-[#172033] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
              }`}
            >
              All Tools (18)
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
                }`}
              >
                {cat.name} ({cat.toolCount})
              </button>
            ))}
          </div>

          <span className="font-numeric text-xs text-[#68758A] dark:text-slate-400">
            Showing {filteredTools.length} of {TOOLS.length} tools
          </span>
        </div>
      </div>

      {/* Results Grid + Desktop Sidebar */}
      <div className="flex flex-col xl:flex-row gap-6 items-start">
        <div className="flex-1 min-w-0 w-full">
          {filteredTools.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 text-center">
              <p className="text-base font-bold text-[#172033] dark:text-white">
                No business tools match your current filter
              </p>
              <p className="mt-1.5 text-sm text-[#68758A] dark:text-slate-400">
                Reset your search keyword or switch back to All Tools to view all 18 utilities.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                className="mt-5 h-10 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </div>

        {/* Desktop Sidebar (xl >= 1280px) */}
        <div className="hidden xl:flex flex-col gap-5 w-[166px] shrink-0 sticky top-20 self-start">
          <AdsterraBanner160x300 />
          <AdsterraSmartlinkCard compact />
        </div>
      </div>
    </div>
  );
};
