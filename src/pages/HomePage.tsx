import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  FileText,
  Globe,
  Lock,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  AdsterraBanner300x250,
  AdsterraBanner468x60,
  AdsterraNativeBanner,
  AdsterraSmartlinkCard,
} from '../components/ads/AdsterraUnits';
import { CategoryCard } from '../components/CategoryCard';
import { ResilientImage } from '../components/ResilientImage';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import {
  BUSINESS_GUIDES,
  BusinessGuide,
  CATEGORIES,
  TOOLS,
  getPopularTools,
  getToolsByCategory,
} from '../data/tools';
import { useSEO } from '../hooks/useSEO';

const VISUAL_WORKSPACE = '/src/assets/images/hero_business_workspace_1796561793052.jpg';
const VISUAL_GROWTH = '/src/assets/images/hero_business_growth_1796561793885.jpg';
const VISUAL_ANALYTICS = '/src/assets/images/hero_business_analytics_1796561795518.jpg';

const HOMEPAGE_FAQS = [
  {
    question: 'Are all 18 business tools on RajBusinessBox free to use?',
    answer:
      'Yes. Every calculator, financial planner, PDF invoice and quotation generator, barcode and QR code maker, and expense tracker on RajBusinessBox is completely free with no account registration required.',
  },
  {
    question: 'How does RajBusinessBox handle my financial numbers and invoices?',
    answer:
      'All calculations, PDF exports, barcode renderings, and expense logs run locally inside your web browser. Your figures are not uploaded to external servers. The Business Expense Tracker saves entries locally in your browser’s localStorage so you can export them anytime.',
  },
  {
    question: 'Can I use these tools with international currencies like USD, INR, EUR, and GBP?',
    answer:
      'Yes. Financial calculators, invoice and quotation generators, budget planners, and the expense tracker support multiple international currencies including USD, INR, EUR, GBP, AUD, CAD, AED, and SGD.',
  },
  {
    question: 'Can I download professional PDF invoices and quotations?',
    answer:
      'Yes. Both the Invoice Generator and Quotation Generator create clean, itemized A4 PDF documents directly in your browser using client-side PDF generation, and also support direct browser printing.',
  },
  {
    question: 'Who built RajBusinessBox?',
    answer:
      'RajBusinessBox was founded by Raj Singh Sengar as part of the RajToolBox Network to provide focused, reliable online business utilities for entrepreneurs, small businesses, freelancers, and global teams.',
  },
];

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeGuide, setActiveGuide] = useState<BusinessGuide | null>(null);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RajBusinessBox',
        url: 'https://rajbusinessbox.online/',
        description:
          'Build Better. Manage Smarter. 18 free online business calculators, financial tools, PDF invoice and quotation generators, and productivity utilities.',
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
    title: 'RajBusinessBox – Build Better. Manage Smarter. Free Business Tools',
    description:
      'Simplify business calculations, manage expenses, generate PDF invoices and quotations, and make smarter decisions with 18 online business tools by RajBusinessBox.',
    path: '/',
    structuredData,
  });

  const popularTools = useMemo(() => getPopularTools(), []);
  const calculatorTools = useMemo(() => getToolsByCategory('calculators'), []);
  const productivityTools = useMemo(() => getToolsByCategory('productivity'), []);
  const documentTools = useMemo(
    () =>
      TOOLS.filter((t) =>
        ['invoice-generator', 'quotation-generator', 'barcode-generator', 'business-qr-generator'].includes(
          t.slug
        )
      ),
    []
  );

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const quickSuggestions = ['Profit Margin', 'Invoice', 'Break-Even', 'Loan EMI', 'QR Code', 'Expenses'];

  return (
    <div className="overflow-x-clip">
      {/* ================================================================= */}
      {/* SECTION 2: HERO SECTION WITH 3 BUSINESS VISUALS                    */}
      {/* ================================================================= */}
      <section className="relative bg-gradient-to-b from-white via-[#F5F8FF] to-[#F5F8FF] dark:from-[#0E1626] dark:via-[#101827] dark:to-[#101827] border-b border-[#E3EAF4] dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">
                RajBusinessBox &middot; Build Better. Manage Smarter.
              </p>

              <h1 className="text-[clamp(2.25rem,4vw,3.6rem)] font-extrabold tracking-tight leading-[1.1] text-[#172033] dark:text-white">
                Everything Your Business Needs. In One Place.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#68758A] dark:text-slate-300 max-w-xl">
                Simplify business calculations, manage expenses, generate invoices, plan costs and make
                smarter business decisions with powerful online tools.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#popular-tools"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Business Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/all-tools"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#1B2940] text-sm font-semibold text-[#172033] dark:text-white hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Browse All Tools</span>
                </Link>
              </div>

              {/* Clean unboxed trust strip */}
              <div className="pt-4 border-t border-[#E3EAF4] dark:border-slate-800 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="font-numeric text-xl sm:text-2xl font-bold text-[#172033] dark:text-white">
                    18
                  </div>
                  <div className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">Focused Business Tools</div>
                </div>
                <div>
                  <div className="font-numeric text-xl sm:text-2xl font-bold text-[#172033] dark:text-white">
                    8+
                  </div>
                  <div className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">Global Currencies</div>
                </div>
                <div>
                  <div className="font-numeric text-xl sm:text-2xl font-bold text-[#172033] dark:text-white">
                    100%
                  </div>
                  <div className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">Browser-Side Privacy</div>
                </div>
              </div>
            </div>

            {/* Right 3-Visual Business Composition + Illustrative Metric Cards */}
            <div className="lg:col-span-6 space-y-4">
              {/* Primary Visual 1: Modern Business Workspace */}
              <div className="relative rounded-2xl overflow-hidden border border-[#E3EAF4] dark:border-slate-700/80 shadow-md bg-white dark:bg-[#1B2940]">
                <ResilientImage
                  src={VISUAL_WORKSPACE}
                  alt="Modern executive office desk with laptop showing financial analytics dashboard, printed reports, notebook, and calculator"
                  fallbackTitle="Modern Business Workspace"
                  eager
                  className="w-full aspect-[16/10] object-cover"
                />
                {/* Subtle Floating Illustrative Metric Card */}
                <div className="hidden sm:block absolute bottom-3 left-3 p-3.5 rounded-xl bg-white/95 dark:bg-[#101827]/95 backdrop-blur-md border border-[#E3EAF4] dark:border-slate-700 shadow-lg max-w-[230px]">
                  <div className="text-[11px] font-medium text-[#68758A] dark:text-slate-400">
                    Gross Margin &middot; Illustrative Example
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-numeric text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                      42.50%
                    </span>
                    <span className="font-numeric text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      +3.4% QoQ
                    </span>
                  </div>
                </div>
              </div>

              {/* Secondary Row: Visual 2 (Business Growth) & Visual 3 (Business Analytics) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="relative rounded-2xl overflow-hidden border border-[#E3EAF4] dark:border-slate-700/80 shadow-sm bg-white dark:bg-[#1B2940]">
                  <ResilientImage
                    src={VISUAL_GROWTH}
                    alt="Entrepreneurs in a bright modern glass office discussing financial charts and business growth strategy"
                    fallbackTitle="Business Growth Strategy"
                    eager
                    className="w-full h-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#101827]/85 via-[#101827]/45 to-transparent text-white">
                    <div className="text-xs font-semibold">Strategic Planning</div>
                    <div className="text-[11px] text-slate-200">Break-even, budgets &amp; pricing</div>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-[#E3EAF4] dark:border-slate-700/80 shadow-sm bg-white dark:bg-[#1B2940]">
                  <ResilientImage
                    src={VISUAL_ANALYTICS}
                    alt="Minimalist executive desk with widescreen monitor and tablet showing SaaS revenue charts and cash flow analytics"
                    fallbackTitle="Business Revenue Analytics"
                    eager
                    className="w-full h-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute bottom-2.5 right-2.5 px-3 py-2 rounded-xl bg-white/95 dark:bg-[#101827]/95 backdrop-blur-md border border-[#E3EAF4] dark:border-slate-700 shadow-md">
                    <div className="text-[10px] font-medium text-[#68758A] dark:text-slate-400">
                      Net Cash Flow &middot; Illustrative Example
                    </div>
                    <div className="font-numeric text-sm font-bold text-[#172033] dark:text-[#FCD34D]">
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
      {/* SECTION 3: SEARCH BUSINESS TOOLS                                  */}
      {/* ================================================================= */}
      <section aria-label="Search Business Tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[#172033] dark:text-white">
              Find the Exact Business Tool You Need
            </h2>
            <p className="mt-1.5 text-sm text-[#68758A] dark:text-slate-300">
              Search across all 18 calculators, finance planners, and document generators by name or task.
            </p>

            <div className="mt-5 relative">
              <Search className="w-5 h-5 text-[#68758A] dark:text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search business tools"
                placeholder="Search e.g. profit margin, invoice PDF, break-even, loan EMI, barcode..."
                className="w-full h-13 pl-12 pr-11 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm sm:text-base text-[#172033] dark:text-white placeholder:text-[#68758A] focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#68758A] hover:text-[#172033] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick interactive filter suggestion buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs text-[#68758A] dark:text-slate-400 mr-1">Try:</span>
              {quickSuggestions.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="px-3 py-1.5 rounded-lg bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-xs font-medium text-[#172033] dark:text-slate-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-[#FCD34D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Live Search Results */}
          {searchQuery.trim() && (
            <div className="mt-6 pt-6 border-t border-[#E3EAF4] dark:border-slate-700/70">
              {searchMatches.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm font-semibold text-[#172033] dark:text-white">
                    No tools matched &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#68758A] dark:text-slate-400">
                    Try another keyword or browse our complete catalog of 18 tools.
                  </p>
                  <Link
                    to="/all-tools"
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#2563EB]"
                  >
                    <span>Browse All 18 Tools</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div>
                  <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400 mb-4">
                    Showing {searchMatches.length} matching {searchMatches.length === 1 ? 'tool' : 'tools'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {searchMatches.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4: POPULAR BUSINESS TOOLS                                 */}
      {/* ================================================================= */}
      <section id="popular-tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Most Used</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
              Popular Business Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68758A] dark:text-slate-300 max-w-2xl">
              High-utility calculators and billing tools used daily by founders, retail sellers, and independent professionals.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all 18 tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5: EXPLORE TOOLS BY CATEGORY                              */}
      {/* ================================================================= */}
      <section className="bg-white dark:bg-[#0D1422] border-y border-[#E3EAF4] dark:border-slate-800/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-9">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Structured Suite</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
              Explore Tools by Category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68758A] dark:text-slate-300">
              Three focused toolkits covering pricing economics, business finance, and client-ready operational documents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Adsterra Native Banner between Categories and Business Calculators */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <AdsterraNativeBanner />
      </div>

      {/* ================================================================= */}
      {/* SECTION 6: BUSINESS CALCULATORS SECTION                           */}
      {/* ================================================================= */}
      <section id="business-calculators" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Category A &middot; 6 Tools</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
              Business Calculators
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68758A] dark:text-slate-300 max-w-2xl">
              Verify margins, model profit and loss, pinpoint break-even units, and structure profitable retail discounts.
            </p>
          </div>
          <Link
            to="/all-tools?category=calculators"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open Calculators Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {calculatorTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7: INVOICE AND DOCUMENT TOOLS SECTION                     */}
      {/* ================================================================= */}
      <section className="bg-white dark:bg-[#0D1422] border-y border-[#E3EAF4] dark:border-slate-800/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">
                Client Billing &amp; Print Assets
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
                Invoice and Document Tools
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#68758A] dark:text-slate-300">
                Create itemized PDF invoices, clear pre-sale quotations, scannable inventory barcodes, and static
                business QR codes—formatted cleanly and generated right inside your browser.
              </p>
              <ul className="space-y-2.5 text-sm text-[#172033] dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#1D4ED8] dark:text-[#FCD34D] shrink-0 mt-0.5" />
                  <span>Direct client-side A4 PDF downloads and print formatting</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#1D4ED8] dark:text-[#FCD34D] shrink-0 mt-0.5" />
                  <span>Customizable tax labels (GST, VAT, Sales Tax) and multi-currency support</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#1D4ED8] dark:text-[#FCD34D] shrink-0 mt-0.5" />
                  <span>High-resolution PNG and scalable vector SVG exports for print packaging</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/tools/invoice-generator"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" />
                  <span>Create PDF Invoice</span>
                </Link>
                <Link
                  to="/tools/quotation-generator"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-[#F5F8FF] dark:bg-[#1B2940] text-sm font-semibold text-[#172033] dark:text-white hover:border-[#1D4ED8] transition-colors whitespace-nowrap"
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
                  className="group p-5 rounded-2xl bg-[#F5F8FF] dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center mb-3.5">
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#172033] dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#68758A] dark:text-slate-300 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">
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
      {/* SECTION 8: BUSINESS PRODUCTIVITY SECTION                          */}
      {/* ================================================================= */}
      <section id="business-productivity" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Category C &middot; 6 Tools</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
              Business Productivity Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68758A] dark:text-slate-300 max-w-2xl">
              Streamline daily operations with document generators, brand naming workflows, retail codes, and local expense tracking.
            </p>
          </div>
          <Link
            to="/all-tools?category=finance"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Explore Finance Tools too</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {productivityTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Adsterra 468x60 Horizontal Banner (Tablet/Desktop >= 640px only) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <AdsterraBanner468x60 />
      </div>

      {/* ================================================================= */}
      {/* SECTION 9: WHY CHOOSE RAJBUSINESSBOX?                             */}
      {/* ================================================================= */}
      <section className="bg-white dark:bg-[#0D1422] border-y border-[#E3EAF4] dark:border-slate-800/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Built for Daily Operations</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
              Why Choose RajBusinessBox?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68758A] dark:text-slate-300">
              Engineered for accuracy, clarity, and immediate usefulness without paywalls or cluttered workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#F5F8FF] dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
              <Calculator className="w-6 h-6 text-[#1D4ED8] dark:text-[#60A5FA] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#172033] dark:text-white">Transparent Formulas</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                Every calculator explains its underlying financial formula and worked example so you can verify every figure.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
              <Lock className="w-6 h-6 text-[#1D4ED8] dark:text-[#60A5FA] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#172033] dark:text-white">Private by Design</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                Calculations, PDF invoices, and expense logs stay inside your browser—zero account logins or server uploads.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
              <Globe className="w-6 h-6 text-[#1D4ED8] dark:text-[#60A5FA] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#172033] dark:text-white">Multi-Currency Ready</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                Switch effortlessly between USD, INR, EUR, GBP, AUD, CAD, AED, and SGD for international business operations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F8FF] dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
              <Sparkles className="w-6 h-6 text-[#F59E0B] dark:text-[#FCD34D] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#172033] dark:text-white">Export-Ready Outputs</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                Copy structured summaries, download print-ready A4 PDFs, export CSV/JSON sheets, and save SVG/PNG codes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 10: HOW IT WORKS                                          */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Simple Workflow</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
            How It Works
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#68758A] dark:text-slate-300">
            Move from raw business figures to verified calculations and client documents in three clear steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Select a Business Tool',
              body: 'Open any of the 18 calculators, financial planners, or document utilities directly from the homepage or search bar.',
            },
            {
              step: '02',
              title: 'Enter Figures & Currency',
              body: 'Input decimal costs, rates, line items, or SKUs with instant validation and multi-currency formatting.',
            },
            {
              step: '03',
              title: 'Analyze, Copy, or Export',
              body: 'Review visual breakdowns and tabular metrics, then copy results or download PDF, CSV, PNG, or SVG files.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80"
            >
              <div className="font-numeric text-2xl font-extrabold text-[#1D4ED8] dark:text-[#FCD34D]">
                {item.step}.
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#172033] dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 11: LATEST BUSINESS GUIDES                                */}
      {/* ================================================================= */}
      <section className="bg-white dark:bg-[#0D1422] border-y border-[#E3EAF4] dark:border-slate-800/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Practical Reference</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
              Latest Business Guides
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68758A] dark:text-slate-300">
              Concise financial and operational explainers paired directly with our calculators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="p-6 rounded-2xl bg-[#F5F8FF] dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#68758A] dark:text-slate-400">
                    <span>{guide.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-base sm:text-lg font-bold text-[#172033] dark:text-white leading-snug">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E3EAF4] dark:border-slate-700/70 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveGuide(guide)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Guide</span>
                  </button>
                  <Link
                    to={`/tools/${guide.relatedToolSlug}`}
                    className="text-xs font-medium text-[#68758A] dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-white"
                  >
                    Open Tool &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Clearly labeled optional Sponsored Smartlink */}
          <div className="mt-8">
            <AdsterraSmartlinkCard />
          </div>
        </div>
      </section>

      {/* Adsterra 300x250 Content Banner between Business Guides and FAQs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <AdsterraBanner300x250 />
      </div>

      {/* ================================================================= */}
      {/* SECTION 12: FREQUENTLY ASKED QUESTIONS                            */}
      {/* ================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="text-center mb-9">
          <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Answers &amp; Clarity</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172033] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 divide-y divide-[#E3EAF4] dark:divide-slate-700/70">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F5F8FF]/60 dark:hover:bg-[#101827]/40 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#172033] dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4.5 h-4.5 text-[#68758A] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1D4ED8] dark:text-[#FCD34D]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Business Guide Reader Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101827]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeGuide.title}
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E3EAF4] dark:border-slate-700">
              <div>
                <div className="text-xs text-[#68758A] dark:text-slate-400">
                  {activeGuide.category} &middot; {activeGuide.readTime}
                </div>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#172033] dark:text-white leading-snug">
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close guide"
                className="p-2 rounded-lg text-[#68758A] hover:text-[#172033] dark:text-slate-400 dark:hover:text-white hover:bg-[#F5F8FF] dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              {activeGuide.sections.map((sec, idx) => (
                <div key={idx}>
                  <h4 className="text-base font-bold text-[#172033] dark:text-white">{sec.heading}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E3EAF4] dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
              <Link
                to={`/tools/${activeGuide.relatedToolSlug}`}
                onClick={() => setActiveGuide(null)}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors"
              >
                <span>Open {activeGuide.relatedToolName}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="h-10 px-4 rounded-xl border border-[#E3EAF4] dark:border-slate-700 text-sm font-semibold text-[#172033] dark:text-slate-200 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
