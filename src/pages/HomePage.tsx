import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  Crown,
  Globe,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import {
  AdsterraBanner300x250,
  AdsterraBanner468x60,
  AdsterraNativeBanner,
  AdsterraSmartlinkCard,
} from '../components/ads/AdsterraUnits';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { CategoryIllustration3D } from '../components/CategoryIllustration3D';
import { GlobalToolSearch } from '../components/GlobalToolSearch';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { Category15Slug } from '../data/categories15';
import { COUNTRIES } from '../data/countries';
import {
  PUBLISHED_TOOLS,
  getRecentlyAddedTools,
  getToolBySlug,
} from '../data/tools';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useSEO } from '../hooks/useSEO';

// Generated 3D flagship illustrations (single parallel batch)
const HERO_3D_IMAGE = '/src/assets/images/hero_businessman_3d_1797757484598.jpg';
const OPS_3D_IMAGE = '/src/assets/images/ops_target_clipboard_3d_1797757486613.jpg';
const ANALYTICS_3D_IMAGE = '/src/assets/images/analytics_dashboard_3d_1797757486170.jpg';

const SHORTCUT_CARDS: {
  slug: Category15Slug;
  title: string;
  bg: string;
  textClass: string;
  border: string;
}[] = [
  {
    slug: 'startup-business-planning',
    title: 'Startup & Planning',
    bg: 'from-[#38BDF8] via-[#2563EB] to-[#1D4ED8]',
    textClass: 'text-white',
    border: 'border-sky-300/80',
  },
  {
    slug: 'business-finance-accounting',
    title: 'Finance & Accounting',
    bg: 'from-[#FEF3C7] via-[#FDE68A] to-[#FCD34D]',
    textClass: 'text-[#172554]',
    border: 'border-amber-300/90',
  },
  {
    slug: 'sales-crm-tools',
    title: 'Sales & CRM',
    bg: 'from-[#2DD4BF] via-[#0D9488] to-[#0F766E]',
    textClass: 'text-white',
    border: 'border-teal-300/80',
  },
  {
    slug: 'marketing-business-growth',
    title: 'Marketing & Growth',
    bg: 'from-[#FB7185] via-[#EC4899] to-[#DB2777]',
    textClass: 'text-white',
    border: 'border-pink-300/80',
  },
];

const FEATURED_SLUGS = [
  'profit-margin-calculator',
  'break-even-calculator',
  'cash-flow-calculator',
  'business-plan-builder',
];

export const HomePage: React.FC = () => {
  const { preferredCountry, setPreferredCountry } = useCountryPreference();

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RajBusinessBox',
        url: 'https://rajbusinessbox.online/',
        description: `Build Better. Manage Smarter. ${PUBLISHED_TOOLS.length} free online business calculators, startup planning utilities, financial tools, and productivity generators across 10 countries.`,
        publisher: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          founder: {
            '@type': 'Person',
            name: 'Raj Singh Sengar',
          },
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://rajbusinessbox.online/all-tools?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
    ],
    []
  );

  useSEO({
    title: 'RajBusinessBox – Free Online Business Tools & Calculators',
    description: `All-in-One Business Toolkit for Startups, Entrepreneurs, Freelancers and Companies. Explore ${PUBLISHED_TOOLS.length} free calculators and generators across 15 categories and 10 countries.`,
    path: '/',
    structuredData,
  });

  const featuredTools = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => getToolBySlug(slug)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );

  const recentlyAddedTools = useMemo(
    () => getRecentlyAddedTools().slice(0, 6),
    []
  );

  return (
    <div className="overflow-x-clip">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 space-y-6 sm:space-y-8 pb-10">
        {/* ================================================================= */}
        {/* 2. HERO BANNER (Faithful to attached light-theme reference)       */}
        {/* ================================================================= */}
        <section
          aria-label="Hero Banner"
          className="relative overflow-hidden rounded-3xl border border-[#E9D5FF] dark:border-slate-700/80 bg-gradient-to-br from-[#FFFFFF] via-[#F5F9FF] to-[#F3E8FF] dark:from-[#141731] dark:via-[#171B38] dark:to-[#1F153B] shadow-[0_18px_46px_-22px_rgba(126,34,206,0.28)]"
        >
          {/* Decorative soft pastel glow blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber-200/35 dark:bg-amber-500/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-purple-200/45 dark:bg-purple-500/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center px-5 py-7 sm:px-10 sm:py-10 lg:py-8">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-4 z-10 text-left">
              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.14em] uppercase text-[#172554] dark:text-[#FCD34D]">
                PLAN <span className="text-[#9333EA] mx-1">&bull;</span> FINANCE{' '}
                <span className="text-[#F97316] mx-1">&bull;</span> MARKET{' '}
                <span className="text-[#2563EB] mx-1">&bull;</span> SCALE{' '}
                <span className="text-[#9333EA] mx-1">&bull;</span> GROW
              </p>

              <h1 className="text-[2rem] sm:text-[2.75rem] lg:text-[3.15rem] font-extrabold tracking-tight leading-[1.08] text-[#172554] dark:text-white">
                Free Online Business Tools &amp;{' '}
                <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#9333EA] bg-clip-text text-transparent">
                  Calculators
                </span>
              </h1>

              <p className="text-sm sm:text-base font-medium leading-relaxed text-[#475569] dark:text-slate-300 max-w-lg">
                All-in-One Business Toolkit for Startups, Entrepreneurs, Freelancers and Companies.
                Explore {PUBLISHED_TOOLS.length} free browser-side calculators across 10 countries.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 sm:px-7 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm sm:text-base font-bold shadow-[0_10px_24px_-8px_rgba(234,88,12,0.55)] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore Business Tools</span>
                  <ArrowRight className="w-4.5 h-4.5" />
                </Link>
              </div>
            </div>

            {/* Right 3D Businessman Illustration */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[490px] animate-float-slow">
                <div className="rounded-2xl overflow-hidden shadow-[0_18px_38px_-18px_rgba(23,37,84,0.3)] border border-white/80 dark:border-slate-700/70 bg-white/60 dark:bg-[#161A33]">
                  <img
                    src={HERO_3D_IMAGE}
                    alt="3D businessman working on a laptop with rising business analytics dashboard, checklist, and mini rocket"
                    loading="eager"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. FOUR QUICK-ACCESS SHORTCUT CARDS                               */}
        {/* ================================================================= */}
        <section aria-label="Quick Access Shortcuts">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {SHORTCUT_CARDS.map((card) => (
              <Link
                key={card.slug}
                to={`/all-tools?category=${card.slug}`}
                className={`group flex items-center gap-2.5 sm:gap-3.5 p-2.5 sm:p-3.5 rounded-2xl bg-gradient-to-r ${card.bg} border ${card.border} shadow-[0_10px_24px_-12px_rgba(23,37,84,0.28)] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 min-w-0`}
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-white/90 shadow-inner border border-white/80 shrink-0">
                  <CategoryIllustration3D
                    slug={card.slug}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className={`text-xs sm:text-sm lg:text-base font-extrabold leading-tight ${card.textClass} line-clamp-2`}>
                  {card.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. GLOBAL SEARCH & COMBINED FILTERS                               */}
        {/* ================================================================= */}
        <section aria-label="Search Business Tools">
          <GlobalToolSearch initialCountry={preferredCountry} />
        </section>

        {/* ================================================================= */}
        {/* 5. AD RESERVED AREA (Preserved existing Adsterra placement)       */}
        {/* ================================================================= */}
        <section aria-label="Sponsored" className="flex flex-col items-center gap-4">
          <AdsterraNativeBanner />
        </section>

        {/* ================================================================= */}
        {/* 6. POPULAR BUSINESS CATEGORIES (Auto Slow Infinite Carousel)      */}
        {/* ================================================================= */}
        <section aria-labelledby="popular-cats-heading" className="pt-1">
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className="w-2 h-6 rounded-full bg-gradient-to-b from-[#F97316] to-[#9333EA] shrink-0"
              />
              <h2
                id="popular-cats-heading"
                className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#172554] dark:text-white truncate"
              >
                Popular Business Categories
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#EA580C] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <CategoryCarousel />
        </section>

        {/* ================================================================= */}
        {/* 7. EXPLORE BUSINESS TOOLS BY COUNTRY (10 circular flag cards)     */}
        {/* ================================================================= */}
        <section id="explore-by-country" aria-labelledby="countries-home-heading" className="pt-1">
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[#9333EA] shrink-0" aria-hidden="true" />
              <h2
                id="countries-home-heading"
                className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#172554] dark:text-white truncate"
              >
                Explore Business Tools by Country
              </h2>
            </div>
            <Link
              to="/countries"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#EA580C] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-5 lg:grid-cols-10 gap-2 sm:gap-2.5">
            {COUNTRIES.map((country) => {
              const isSelected = preferredCountry === country.code;
              return (
                <Link
                  key={country.code}
                  to={country.url}
                  onClick={() => setPreferredCountry(country.code)}
                  className={`group flex flex-col items-center justify-center p-2 sm:p-3 rounded-2xl border transition-all duration-150 ${
                    isSelected
                      ? 'bg-[#F3E8FF] dark:bg-purple-950/60 border-[#9333EA] shadow-md'
                      : 'bg-white dark:bg-[#161A33] border-[#E9D5FF] dark:border-slate-700/80 hover:border-[#9333EA] hover:shadow-sm'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FAF8FF] dark:bg-[#0B0E1D] border border-[#E9D5FF]/80 dark:border-slate-700 flex items-center justify-center text-xl sm:text-2xl shadow-inner group-hover:scale-105 transition-transform"
                  >
                    {country.flag}
                  </span>
                  <span className="mt-1.5 text-[10px] sm:text-xs font-bold text-[#172554] dark:text-white truncate max-w-full">
                    {country.shortName}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. MANAGE OPERATIONS  +  9. BUSINESS ANALYTICS & REPORTS          */}
        {/* ================================================================= */}
        <section aria-label="Business Operations and Analytics" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* 8. Manage Your Business Operations */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E0F2FE] via-[#EFF6FF] to-[#FFFFFF] dark:from-[#0E1E38] dark:to-[#161A33] border border-sky-200 dark:border-sky-800/60 shadow-[0_12px_30px_-18px_rgba(37,99,235,0.3)] p-5 sm:p-6 flex items-center gap-4 sm:gap-5">
            <div className="w-28 h-24 sm:w-40 sm:h-32 rounded-2xl overflow-hidden bg-white/75 border border-white shrink-0 shadow-sm">
              <img
                src={OPS_3D_IMAGE}
                alt="3D target with arrow and checklist clipboard representing business operations"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 space-y-2.5">
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight leading-tight text-[#172554] dark:text-white">
                Manage Your Business Operations
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                Plan, track, and optimize your business workflow, stock reorders, and daily expenses.
              </p>
              <Link
                to="/all-tools?category=business-operations-workflow"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] hover:from-[#1D4ED8] hover:to-[#0284C7] text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/25 transition-all whitespace-nowrap"
              >
                <span>Explore Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 9. Business Analytics & Reports */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F3E8FF] via-[#FAF5FF] to-[#FFFFFF] dark:from-[#21133C] dark:to-[#161A33] border border-[#E9D5FF] dark:border-purple-800/60 shadow-[0_12px_30px_-18px_rgba(147,51,234,0.3)] p-5 sm:p-6 flex items-center gap-4 sm:gap-5">
            <div className="w-28 h-24 sm:w-40 sm:h-32 rounded-2xl overflow-hidden bg-white/75 border border-white shrink-0 shadow-sm">
              <img
                src={ANALYTICS_3D_IMAGE}
                alt="3D desktop monitor showing colorful rising analytics bar charts and pie chart"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 space-y-2.5">
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight leading-tight text-[#172554] dark:text-white">
                Business Analytics &amp; Reports
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                Track performance, ROI, revenue growth, and customer lifetime value with clarity.
              </p>
              <Link
                to="/all-tools?category=business-analytics-reporting"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#6366F1] hover:from-[#7E22CE] hover:to-[#4F46E5] text-white text-xs sm:text-sm font-bold shadow-md shadow-purple-500/25 transition-all whitespace-nowrap"
              >
                <span>Explore Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 10. WHY CHOOSE RAJBUSINESSBOX (4 clean trust cards)               */}
        {/* ================================================================= */}
        <section
          aria-labelledby="why-choose-heading"
          className="rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_8px_26px_-14px_rgba(126,34,206,0.18)] px-4 py-5 sm:px-6"
        >
          <h2 id="why-choose-heading" className="sr-only">
            Why Choose RajBusinessBox
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:divide-x divide-[#E9D5FF] dark:divide-slate-700/70">
            <div className="flex items-center gap-3 lg:px-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-500 flex items-center justify-center shrink-0">
                <Crown className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#172554] dark:text-white leading-snug">
                Easy-to-Use Business Tools
              </span>
            </div>

            <div className="flex items-center gap-3 lg:pl-5">
              <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-300 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#172554] dark:text-white leading-snug">
                Accurate Calculators
              </span>
            </div>

            <div className="flex items-center gap-3 lg:pl-5">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/40 text-orange-500 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#172554] dark:text-white leading-snug">
                For Startups, SMEs &amp; Companies
              </span>
            </div>

            <div className="flex items-center gap-3 lg:pl-5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#172554] dark:text-white leading-snug">
                Global Business Support
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 11. FEATURED BUSINESS TOOLS                                       */}
        {/* ================================================================= */}
        <section id="featured-tools" aria-labelledby="featured-heading" className="pt-1">
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <div className="flex items-center gap-2 min-w-0">
              <Zap className="w-5 h-5 text-[#F97316] fill-[#F97316] shrink-0" aria-hidden="true" />
              <h2
                id="featured-heading"
                className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#172554] dark:text-white truncate"
              >
                Featured Business Tools
              </h2>
            </div>
            <Link
              to="/all-tools"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#EA580C] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {featuredTools.map((tool, index) => {
              const accents = [
                'from-[#FEF3C7] to-[#FDE68A] text-[#EA580C]',
                'from-[#E0F2FE] to-[#BAE6FD] text-[#2563EB]',
                'from-[#F3E8FF] to-[#E9D5FF] text-[#7E22CE]',
                'from-[#FCE7F3] to-[#FBCFE8] text-[#DB2777]',
              ];
              return (
                <Link
                  key={tool.id}
                  to={tool.url}
                  className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_6px_22px_-12px_rgba(126,34,206,0.18)] hover:border-[#9333EA] hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${accents[index % accents.length]} flex items-center justify-center shrink-0 shadow-sm`}
                    >
                      <ToolIcon name={tool.iconName} className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-extrabold text-[#172554] dark:text-white group-hover:text-[#7E22CE] dark:group-hover:text-[#C084FC] leading-snug">
                      {tool.name}
                    </h3>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#F97316] text-white flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Preserved Adsterra 468x60 Horizontal Banner */}
        <div className="flex justify-center pt-2">
          <AdsterraBanner468x60 />
        </div>

        {/* ================================================================= */}
        {/* 12. RECENTLY ADDED TOOLS (Real published new tools only)          */}
        {/* ================================================================= */}
        {recentlyAddedTools.length > 0 && (
          <section id="recently-added" aria-labelledby="recent-heading" className="pt-2">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <Calculator className="w-5 h-5 text-[#9333EA] shrink-0" aria-hidden="true" />
                <h2
                  id="recent-heading"
                  className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#172554] dark:text-white truncate"
                >
                  Recently Added Tools
                </h2>
              </div>
              <Link
                to="/all-tools"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#EA580C] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Browse All {PUBLISHED_TOOLS.length}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {recentlyAddedTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* Preserved Adsterra 300x250 & Smartlink placements */}
        <div className="space-y-6 pt-2">
          <div className="flex justify-center">
            <AdsterraBanner300x250 />
          </div>
          <AdsterraSmartlinkCard />
        </div>
      </div>
    </div>
  );
};
