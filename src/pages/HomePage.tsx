import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  FileText,
  Globe,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  AdsterraBanner300x250,
  AdsterraBanner468x60,
  AdsterraNativeBanner,
  AdsterraSmartlinkCard,
} from '../components/ads/AdsterraUnits';
import { CategoryCard } from '../components/CategoryCard';
import { CountryGrid } from '../components/CountryGrid';
import { GlobalToolSearch } from '../components/GlobalToolSearch';
import { ResilientImage } from '../components/ResilientImage';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { COUNTRIES } from '../data/countries';
import {
  CATEGORIES,
  PUBLISHED_TOOLS,
  getFeaturedTools,
  getPopularTools,
  getRecentlyAddedTools,
} from '../data/tools';
import { DETAILED_CATEGORIES } from '../data/toolTypes';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useSEO } from '../hooks/useSEO';

const VISUAL_WORKSPACE = '/src/assets/images/hero_business_workspace_1796561793052.jpg';
const VISUAL_GROWTH = '/src/assets/images/hero_business_growth_1796561793885.jpg';
const VISUAL_ANALYTICS = '/src/assets/images/hero_business_analytics_1796561795518.jpg';

const HOMEPAGE_FAQS = [
  {
    question: `Are all ${PUBLISHED_TOOLS.length} business tools on RajBusinessBox free to use?`,
    answer:
      'Yes. Every calculator, startup planner, financial estimator, PDF invoice and quotation generator, SWOT matrix maker, barcode and QR code tool, and expense tracker on RajBusinessBox is completely free with no account registration required.',
  },
  {
    question: 'Which countries and currencies does RajBusinessBox support?',
    answer:
      'RajBusinessBox supports 10 countries with localized currency and number formatting: India (INR ₹), United States (USD $), United Kingdom (GBP £), Canada (CAD $), Australia (AUD $), Germany (EUR €), France (EUR €), UAE (AED د.إ), Singapore (SGD $), and Japan (JPY ¥). You can also switch currencies manually inside any financial tool.',
  },
  {
    question: 'Are country-specific tax rates hardcoded automatically?',
    answer:
      'No. Because statutory tax rates, VAT/GST rules, and exemptions vary by jurisdiction and change over time, all tax calculators use only the percentage rate you enter manually.',
  },
  {
    question: 'How does RajBusinessBox protect my business figures?',
    answer:
      'All calculations, PDF exports, barcode renderings, SWOT matrices, and expense logs run locally inside your web browser. Your numbers are not uploaded to external servers.',
  },
  {
    question: 'Where can I find detailed business guides and tutorials?',
    answer:
      'RajBusinessBox.online is strictly a tools-only platform focused on interactive calculators and utilities. Detailed written business guides and tutorials are published separately on RajBusinessBox.info.',
  },
];

export const HomePage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { preferredCountry } = useCountryPreference();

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
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOMEPAGE_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
    []
  );

  useSEO({
    title: 'RajBusinessBox – Free Business Tools & Calculators | 10 Countries',
    description: `Build Better. Manage Smarter. Use ${PUBLISHED_TOOLS.length} free online business calculators, profit & startup planners, PDF invoice makers, and analytics tools across 10 countries.`,
    path: '/',
    structuredData,
  });

  const featuredTools = useMemo(() => getFeaturedTools().slice(0, 6), []);
  const popularTools = useMemo(() => getPopularTools(), []);
  const recentlyAddedTools = useMemo(() => getRecentlyAddedTools(), []);

  const financeTools = useMemo(
    () =>
      PUBLISHED_TOOLS.filter((t) =>
        [
          'cash-flow-calculator',
          'business-loan-emi-calculator',
          'business-roi-calculator',
          'employee-salary-calculator',
          'freelance-hourly-rate-calculator',
          'business-valuation-estimator',
        ].includes(t.slug)
      ),
    []
  );

  const profitAndCostTools = useMemo(
    () =>
      PUBLISHED_TOOLS.filter((t) =>
        [
          'profit-margin-calculator',
          'profit-loss-calculator',
          'break-even-calculator',
          'business-startup-cost-calculator',
          'revenue-calculator',
          'business-budget-planner',
        ].includes(t.slug)
      ),
    []
  );

  const salesMarketingTools = useMemo(
    () =>
      PUBLISHED_TOOLS.filter((t) =>
        [
          'product-pricing-calculator',
          'markup-calculator',
          'discount-calculator',
          'sales-commission-calculator',
          'cac-calculator',
          'clv-calculator',
        ].includes(t.slug)
      ),
    []
  );

  const operationsTools = useMemo(
    () =>
      PUBLISHED_TOOLS.filter((t) =>
        [
          'ecommerce-profit-calculator',
          'inventory-turnover-calculator',
          'sales-tax-estimator',
          'swot-analysis-generator',
          'business-name-generator',
          'business-expense-tracker',
        ].includes(t.slug)
      ),
    []
  );

  const documentTools = useMemo(
    () =>
      PUBLISHED_TOOLS.filter((t) =>
        ['invoice-generator', 'quotation-generator', 'barcode-generator', 'business-qr-generator'].includes(
          t.slug
        )
      ),
    []
  );

  return (
    <div className="overflow-x-clip">
      {/* ================================================================= */}
      {/* HERO SECTION (Preserves existing 3-visual executive composition)  */}
      {/* ================================================================= */}
      <section className="relative bg-gradient-to-b from-white via-[#F4F7FB] to-[#F4F7FB] dark:from-[#0B1220] dark:via-[#0B1220] dark:to-[#0B1220] border-b border-[#E2E8F0] dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#B4830E] dark:text-[#EAB308]">
                RajBusinessBox &middot; Build Better. Manage Smarter.
              </p>

              <h1 className="text-[clamp(2.25rem,4vw,3.55rem)] font-extrabold tracking-tight leading-[1.1] text-[#14213D] dark:text-white">
                Free Business Tools &amp; Calculators
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-slate-300 max-w-xl">
                International tools-only platform for entrepreneurs, small businesses, startups, freelancers, and
                e-commerce sellers. Calculate margins, plan startup costs, model cash flow, generate PDF invoices,
                and make smarter financial decisions in seconds.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#explore-by-country"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#14213D] hover:bg-[#1D3557] dark:bg-[#D4A017] dark:hover:bg-[#EAB308] text-white dark:text-[#0B1220] text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore 10 Countries</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/all-tools"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#131E33] text-sm font-semibold text-[#14213D] dark:text-white hover:border-[#D4A017] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Browse All {PUBLISHED_TOOLS.length} Tools</span>
                </Link>
              </div>

              {/* Clean trust strip */}
              <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="font-numeric text-xl sm:text-2xl font-bold text-[#14213D] dark:text-white">
                    {PUBLISHED_TOOLS.length}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">Published Tools</div>
                </div>
                <div>
                  <div className="font-numeric text-xl sm:text-2xl font-bold text-[#14213D] dark:text-[#EAB308]">
                    {COUNTRIES.length}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">Supported Countries</div>
                </div>
                <div>
                  <div className="font-numeric text-xl sm:text-2xl font-bold text-[#059669] dark:text-emerald-400">
                    100%
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">Browser-Side Privacy</div>
                </div>
              </div>
            </div>

            {/* Right 3-Visual Business Composition */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-slate-700/80 shadow-md bg-white dark:bg-[#131E33]">
                <ResilientImage
                  src={VISUAL_WORKSPACE}
                  alt="Modern executive office desk with laptop showing financial analytics dashboard, printed reports, notebook, and calculator"
                  fallbackTitle="Modern Business Workspace"
                  eager
                  className="w-full aspect-[16/10] object-cover"
                />
                <div className="hidden sm:block absolute bottom-3 left-3 p-3.5 rounded-xl bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md border border-[#E2E8F0] dark:border-slate-700 shadow-lg max-w-[240px]">
                  <div className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                    Gross Margin &middot; Illustrative Example
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-numeric text-lg font-bold text-[#14213D] dark:text-white">
                      42.50%
                    </span>
                    <span className="font-numeric text-xs font-semibold text-[#059669] dark:text-emerald-400">
                      +3.4% QoQ
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-slate-700/80 shadow-sm bg-white dark:bg-[#131E33]">
                  <ResilientImage
                    src={VISUAL_GROWTH}
                    alt="Entrepreneurs in a bright modern glass office discussing financial charts and business growth strategy"
                    fallbackTitle="Business Growth Strategy"
                    eager
                    className="w-full h-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0B1220]/85 via-[#0B1220]/45 to-transparent text-white">
                    <div className="text-xs font-semibold">Global Startup Planning</div>
                    <div className="text-[11px] text-slate-200">Break-even, ROI &amp; budgets</div>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-slate-700/80 shadow-sm bg-white dark:bg-[#131E33]">
                  <ResilientImage
                    src={VISUAL_ANALYTICS}
                    alt="Minimalist executive desk with widescreen monitor and tablet showing SaaS revenue charts and cash flow analytics"
                    fallbackTitle="Business Revenue Analytics"
                    eager
                    className="w-full h-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute bottom-2.5 right-2.5 px-3 py-2 rounded-xl bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md border border-[#E2E8F0] dark:border-slate-700 shadow-md">
                    <div className="text-[10px] font-medium text-[#64748B] dark:text-slate-400">
                      Net Cash Flow &middot; Illustrative Example
                    </div>
                    <div className="font-numeric text-sm font-bold text-[#059669] dark:text-emerald-400">
                      +$18,450.00
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ADVANCED GLOBAL SEARCH & COMBINED FILTERS                         */}
      {/* ================================================================= */}
      <section aria-label="Search Business Tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              Search &amp; Filter All {PUBLISHED_TOOLS.length} Business Tools
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-300 mt-1">
              Combine country, category, business type, tool type, and sorting filters to find the exact calculator.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="text-xs sm:text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
          >
            Open Full Directory &rarr;
          </Link>
        </div>
        <GlobalToolSearch initialCountry={preferredCountry} />
      </section>

      {/* ================================================================= */}
      {/* INTERNATIONAL 10-COUNTRY DISCOVERY GRID (ALWAYS VISIBLE)          */}
      {/* ================================================================= */}
      <CountryGrid />

      {/* ================================================================= */}
      {/* FEATURED BUSINESS TOOLS                                           */}
      {/* ================================================================= */}
      <section id="featured-tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">Editor&rsquo;s Picks</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              Featured Business Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
              Essential financial, pricing, and planning utilities built for accuracy across international currencies.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all {PUBLISHED_TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* BROWSE TOOLS BY CATEGORY (3 Suites + 14 Detailed Categories)      */}
      {/* ================================================================= */}
      <section className="bg-white dark:bg-[#0D1628] border-y border-[#E2E8F0] dark:border-slate-800/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-9">
            <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">Structured Suites</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              Browse Tools by Category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
              Three core suites organized into 14 specialized business categories for rapid discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          {/* All 14 Specialized Category Quick Links */}
          <div className="mt-8 pt-6 border-t border-[#E2E8F0] dark:border-slate-800">
            <h3 className="text-xs font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider mb-3.5">
              All 14 Specialized Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {DETAILED_CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={`/all-tools?category=${encodeURIComponent(cat)}`}
                  className="px-3 py-1.5 rounded-lg bg-[#F4F7FB] dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#D4A017] hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors whitespace-nowrap"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Adsterra Native Banner — Preserved placement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <AdsterraNativeBanner />
      </div>

      {/* ================================================================= */}
      {/* PROFIT, REVENUE, STARTUP PLANNING & BUSINESS COST CALCULATORS     */}
      {/* ================================================================= */}
      <section id="profit-startup-tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">
              Startup Planning &middot; Profit &amp; Loss &middot; Cost Control
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              Profit, Revenue &amp; Startup Planning Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
              Model unit economics, launch funding, break-even volume, income statements, and revenue trajectories.
            </p>
          </div>
          <Link
            to="/all-tools?category=Profit%20and%20Loss"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Explore Profit Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {profitAndCostTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* BUSINESS FINANCE CALCULATORS                                      */}
      {/* ================================================================= */}
      <section
        id="finance-calculators"
        className="bg-white dark:bg-[#0D1628] border-y border-[#E2E8F0] dark:border-slate-800/80 py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">Business Finance</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
                Business Finance Calculators
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
                Forecast cash flow, loan EMIs, investment ROI, payroll costs, freelance billing rates, and indicative valuations.
              </p>
            </div>
            <Link
              to="/all-tools?category=finance"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All Finance Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {financeTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* MARKETING, SALES & PRICING TOOLS                                  */}
      {/* ================================================================= */}
      <section id="marketing-sales-tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">
              Marketing &middot; Sales &middot; Pricing
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              Marketing, Sales &amp; Pricing Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
              Protect unit margins with precision pricing, markup conversions, commission tiers, CAC, and CLV analysis.
            </p>
          </div>
          <Link
            to="/all-tools?category=Pricing%20and%20Markup"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Explore Pricing Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {salesMarketingTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* INVOICE & DOCUMENT UTILITIES                                      */}
      {/* ================================================================= */}
      <section className="bg-white dark:bg-[#0D1628] border-y border-[#E2E8F0] dark:border-slate-800/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">
                Productivity Utilities &middot; Client Billing
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
                Invoice, Document &amp; Code Tools
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-slate-300">
                Create itemized PDF invoices, pre-sale quotations, scannable inventory barcodes, and static business QR
                codes—generated completely inside your browser with zero uploads.
              </p>
              <ul className="space-y-2.5 text-sm text-[#14213D] dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>Direct client-side A4 PDF downloads and print formatting</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>Custom tax labels (GST, VAT, Sales Tax, TVA) across 10 currencies</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>High-resolution PNG and scalable vector SVG downloads</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/tools/invoice-generator"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#14213D] hover:bg-[#1D3557] dark:bg-[#D4A017] dark:hover:bg-[#EAB308] text-white dark:text-[#0B1220] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" />
                  <span>Create PDF Invoice</span>
                </Link>
                <Link
                  to="/tools/quotation-generator"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F4F7FB] dark:bg-[#131E33] text-sm font-semibold text-[#14213D] dark:text-white hover:border-[#D4A017] transition-colors whitespace-nowrap"
                >
                  <span>Build Quotation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {documentTools.map((tool) => (
                <Link
                  key={tool.id}
                  to={tool.url}
                  className="group p-5 rounded-2xl bg-[#F4F7FB] dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 hover:border-[#D4A017] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-[#14213D] dark:text-[#EAB308] flex items-center justify-center mb-3.5">
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#14213D] dark:text-white group-hover:text-[#1D3557] dark:group-hover:text-[#EAB308] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1D3557] dark:text-[#EAB308]">
                    <span>Launch Utility</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* OPERATIONS, E-COMMERCE, TAX ESTIMATION & MANAGEMENT TOOLS         */}
      {/* ================================================================= */}
      <section id="operations-tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">
              E-Commerce &middot; Inventory &middot; Strategy
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              Business Management &amp; Operations Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
              Manage order profitability, stock turnover, user-entered tax estimation, strategic SWOT planning, and expenses.
            </p>
          </div>
          <Link
            to="/all-tools?category=E-commerce%20Tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Explore E-Commerce Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {operationsTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Adsterra 468x60 Horizontal Banner — Preserved placement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <AdsterraBanner468x60 />
      </div>

      {/* ================================================================= */}
      {/* POPULAR TOOLS                                                     */}
      {/* ================================================================= */}
      <section
        id="popular-tools"
        className="bg-white dark:bg-[#0D1628] border-y border-[#E2E8F0] dark:border-slate-800/80 py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">Most Used</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
                Popular Business Tools
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
                Frequently used calculators and operational tools trusted across retail, freelance, agency, and e-commerce teams.
              </p>
            </div>
            <Link
              to="/all-tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse all {PUBLISHED_TOOLS.length}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* RECENTLY ADDED TOOLS (Rendered ONLY when available)               */}
      {/* ================================================================= */}
      {recentlyAddedTools.length > 0 && (
        <section id="recently-added" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                New Additions &middot; {recentlyAddedTools.length} Tools
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
                Recently Added Business Tools
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
                Fresh calculators and planning utilities newly added to expand our international catalog.
              </p>
            </div>
            <Link
              to="/all-tools"
              className="text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap shrink-0"
            >
              See complete catalog &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentlyAddedTools.slice(0, 6).map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          <div className="mt-8">
            <AdsterraSmartlinkCard />
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* WHY CHOOSE RAJBUSINESSBOX                                         */}
      {/* ================================================================= */}
      <section className="bg-white dark:bg-[#0D1628] border-y border-[#E2E8F0] dark:border-slate-800/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">Tools-Only Platform</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              Why Choose RajBusinessBox?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
              Engineered purely for practical business execution—no blogs, no paywalls, and no fabricated tax defaults.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#F4F7FB] dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
              <Calculator className="w-6 h-6 text-[#14213D] dark:text-[#EAB308] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#14213D] dark:text-white">Transparent Formulas</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                Every calculator displays its formula, assumptions, and worked example so you can verify every figure.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F4F7FB] dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
              <Lock className="w-6 h-6 text-[#059669] dark:text-emerald-400 mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#14213D] dark:text-white">Private by Design</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                Calculations, PDF invoices, SWOT matrices, and expense logs stay inside your browser with zero logins.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F4F7FB] dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
              <Globe className="w-6 h-6 text-[#1D3557] dark:text-[#EAB308] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#14213D] dark:text-white">10 Countries Ready</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                Localized currency symbols, rounding decimals, and date formats across INR, USD, GBP, CAD, AUD, EUR, AED, SGD, and JPY.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F4F7FB] dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
              <Sparkles className="w-6 h-6 text-[#D4A017] dark:text-[#EAB308] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#14213D] dark:text-white">Export-Ready Outputs</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                Copy structured summaries, download print-ready A4 PDFs, export CSV/TXT reports, and save SVG/PNG codes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Adsterra 300x250 Content Banner — Preserved placement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <AdsterraBanner300x250 />
      </div>

      {/* ================================================================= */}
      {/* FREQUENTLY ASKED QUESTIONS                                        */}
      {/* ================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="text-center mb-9">
          <p className="text-xs font-semibold text-[#B4830E] dark:text-[#EAB308]">Answers &amp; Clarity</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 divide-y divide-[#E2E8F0] dark:divide-slate-700/70">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F4F7FB]/60 dark:hover:bg-[#0B1220]/40 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#14213D] dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4.5 h-4.5 text-[#64748B] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#D4A017]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
