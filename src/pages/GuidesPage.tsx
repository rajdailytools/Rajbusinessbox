import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Search,
  X,
} from 'lucide-react';
import {
  BUSINESS_GUIDES,
  GUIDE_CATEGORIES,
  GUIDE_CATEGORY_STYLES,
  GuideCategory,
} from '../data/guides';
import { PUBLISHED_TOOLS } from '../data/tools';
import { SITE_DOMAIN, useSEO } from '../hooks/useSEO';

export const GuidesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Business Guides & Educational Resources',
        description:
          '32 original educational business guides covering startups, planning, marketing, sales, finance, cash flow, operations, and documentation.',
        url: `${SITE_DOMAIN}/guides/`,
        isPartOf: {
          '@type': 'WebSite',
          name: 'RajBusinessBox',
          url: `${SITE_DOMAIN}/`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_DOMAIN}/guides/` },
        ],
      },
    ],
    []
  );

  useSEO({
    title: 'Business Guides – Entrepreneurship, Finance & Growth | RajBusinessBox',
    description:
      'Explore 32 original, practical business guides covering startup planning, marketing, sales, cash flow, break-even analysis, pricing, inventory, and operations.',
    path: '/guides/',
    structuredData,
  });

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUSINESS_GUIDES.filter((guide) => {
      const catOk = selectedCategory === 'All' || guide.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.summary.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[#172554] dark:text-white">
            Guides
          </li>
        </ol>
      </nav>

      <header className="mb-8 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F5F9FF] to-[#F3E8FF] dark:from-[#141731] dark:via-[#171B38] dark:to-[#1F153B] border border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_14px_38px_-20px_rgba(126,34,206,0.24)] p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>{BUSINESS_GUIDES.length} Original Business Guides</span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
            Business Guides &amp; Practical Learning
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
            Clear, educational guides on entrepreneurship, business planning, marketing, sales, financial management,
            pricing, inventory, and operations—linked directly to our {PUBLISHED_TOOLS.length} interactive calculators
            and document utilities.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="mt-6 space-y-4">
          <div className="relative max-w-xl">
            <Search
              className="w-4.5 h-4.5 text-[#9333EA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search business guides (e.g. cash flow, pricing, CRM, startup)..."
              aria-label="Search business guides"
              className="w-full h-12 pl-11 pr-10 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-sm text-[#172554] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#9333EA] focus:ring-2 focus:ring-[#9333EA]/20 shadow-xs"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#F3E8FF] dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter guides by topic">
            {(['All', ...GUIDE_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? BUSINESS_GUIDES.length
                  : BUSINESS_GUIDES.filter((g) => g.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-[#9333EA] to-[#7E22CE] text-white border-[#7E22CE] shadow-sm'
                      : 'bg-white dark:bg-[#161A33] text-[#172554] dark:text-slate-200 border-[#E9D5FF] dark:border-slate-700 hover:border-[#9333EA]'
                  }`}
                >
                  {cat} <span className={active ? 'text-purple-100' : 'text-[#64748B] dark:text-slate-400'}>({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {filteredGuides.length === 0 ? (
        <div className="p-10 rounded-3xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700 text-center max-w-lg mx-auto">
          <h2 className="text-lg font-extrabold text-[#172554] dark:text-white">No matching guides found</h2>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300">
            Try clearing your search term or selecting &ldquo;All&rdquo; categories to browse all {BUSINESS_GUIDES.length} guides.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 h-10 px-5 rounded-full bg-[#9333EA] text-white text-xs font-bold hover:bg-[#7E22CE] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredGuides.map((guide) => {
            const style = GUIDE_CATEGORY_STYLES[guide.category];
            return (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}/`}
                className={`group flex flex-col justify-between p-5 sm:p-6 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_8px_24px_-14px_rgba(126,34,206,0.18)] ${style.border} hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${style.badge}`}>
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {guide.readTime}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-extrabold leading-snug text-[#172554] dark:text-white group-hover:text-[#7E22CE] dark:group-hover:text-[#C084FC] transition-colors">
                    {guide.title}
                  </h2>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-slate-300 line-clamp-3">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F3E8FF] dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#7E22CE] dark:text-[#C084FC]">
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Educational vs Financial Disclaimer */}
      <section className="mt-10 p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
        <strong className="font-bold">Educational Notice:</strong> Guides on RajBusinessBox explain standard business
        concepts, formulas, and planning frameworks for educational reference. Planning examples and calculator outputs
        are estimates—not audited financial statements, tax filings, or certified legal advice.
      </section>
    </div>
  );
};
