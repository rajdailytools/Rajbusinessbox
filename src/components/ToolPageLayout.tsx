import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, ExternalLink, Heart, Info } from 'lucide-react';
import { PUBLISHED_TOOLS, ToolDefinition, getToolBySlug } from '../data/tools';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { useFavorites } from '../hooks/useFavorites';
import { useSEO } from '../hooks/useSEO';
import {
  AdsterraBanner160x600,
  AdsterraBanner300x250,
} from './ads/AdsterraUnits';
import { ToolCard } from './ToolCard';
import { ToolIcon } from './ToolIcon';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  children: React.ReactNode;
}

export const ToolPageLayout: React.FC<ToolPageLayoutProps> = ({ tool, children }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { countryConfig } = useCountryPreference();
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);

  const structuredData = useMemo(() => {
    const baseUrl = 'https://rajbusinessbox.online';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'All Tools', item: `${baseUrl}/all-tools` },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.categoryLabel,
            item: `${baseUrl}/all-tools?category=${tool.category}`,
          },
          { '@type': 'ListItem', position: 4, name: tool.name, item: `${baseUrl}${tool.url}` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        url: tool.canonicalUrl || `${baseUrl}${tool.url}`,
        description: tool.seoDescription,
        creator: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: tool.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ];
  }, [tool]);

  useSEO({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: tool.url,
    structuredData,
  });

  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 no-print">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <li>
            <Link to="/all-tools" className="hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
              All Tools
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <li>
            <Link
              to={`/all-tools?category=${encodeURIComponent(tool.detailedCategory)}`}
              className="hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors"
            >
              {tool.detailedCategory}
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[#14213D] dark:text-white">
            {tool.name}
          </li>
        </ol>
      </nav>

      {/* Tool Page Header */}
      <header className="mb-8 sm:mb-10 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#9333EA] to-[#7E22CE] text-white shadow-md shadow-purple-500/20 flex items-center justify-center shrink-0">
              <ToolIcon name={tool.iconName} className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#9333EA] dark:text-[#C084FC]">
                {tool.detailedCategory} &middot; {tool.toolType}
                {countryConfig && tool.currencyAware ? ` · ${countryConfig.flag} ${countryConfig.currencyCode}` : ''}
              </p>
              <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
                {tool.name}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(tool.slug)}
            aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
            className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer ${
              saved
                ? 'bg-[#FCE7F3] dark:bg-pink-950/60 border-pink-300 dark:border-pink-700 text-pink-700 dark:text-pink-300'
                : 'bg-white dark:bg-[#161A33] border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-slate-200 hover:border-pink-300 hover:text-pink-600'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? 'Saved' : 'Save Tool'}</span>
          </button>
        </div>
        <p className="mt-3 text-base text-[#64748B] dark:text-slate-300 max-w-3xl leading-relaxed">
          {tool.shortDescription}
        </p>
      </header>

      {/* Primary Interactive Tool Workspace */}
      <section aria-label={`${tool.name} Workspace`} className="mb-14">
        {children}
      </section>

      {/* Tool Documentation & FAQs + Tall Desktop Sidebar (160x600) */}
      <div className="flex flex-col xl:flex-row gap-8 items-start mb-14 no-print">
        <div className="flex-1 min-w-0 w-full space-y-10">
          {/* Formula & Worked Example */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {tool.formula && (
              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
                <h2 className="text-lg font-bold text-[#14213D] dark:text-white">
                  {tool.formulaTitle || 'Formula Explanation'}
                </h2>
                <div className="mt-4 p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 font-numeric text-xs sm:text-sm text-[#1D3557] dark:text-[#EAB308] leading-relaxed overflow-x-auto">
                  {tool.formula}
                </div>
                {tool.formulaNotes && tool.formulaNotes.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-[#64748B] dark:text-slate-300 list-disc pl-5">
                    {tool.formulaNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div
              className={`p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 ${
                !tool.formula ? 'lg:col-span-2' : ''
              }`}
            >
              <h2 className="text-lg font-bold text-[#14213D] dark:text-white">
                Example Calculation — {tool.exampleCalculation.title}
              </h2>
              <div className="mt-4 space-y-2">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Sample Inputs</div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-numeric text-[#14213D] dark:text-slate-200">
                  {tool.exampleCalculation.inputs.map((inp, idx) => (
                    <span key={idx}>{inp}</span>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E2E8F0] dark:border-slate-700/70">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Outcome</div>
                <p className="mt-1 font-numeric text-sm font-semibold text-[#059669] dark:text-emerald-400 leading-relaxed">
                  {tool.exampleCalculation.result}
                </p>
              </div>
            </div>
          </section>

          {/* How to Use & Important Assumptions / Limitations */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
              <h2 className="text-lg font-bold text-[#14213D] dark:text-white">How to Use This Tool</h2>
              <ol className="mt-4 space-y-3 text-sm text-[#64748B] dark:text-slate-300">
                {tool.howToUse.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-numeric text-xs font-bold text-[#B4830E] dark:text-[#EAB308] mt-0.5 shrink-0">
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              {tool.guideUrl && (
                <a
                  href={tool.guideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline"
                >
                  <span>Learn how to use this business tool</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
              <h2 className="text-lg font-bold text-[#14213D] dark:text-white">
                Important Assumptions &amp; Limitations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                {tool.howItWorks}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#64748B] dark:text-slate-300 list-disc pl-5">
                {tool.assumptions.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Adsterra 300x250 Content Banner between Instructions and FAQs */}
          <div className="flex justify-center">
            <AdsterraBanner300x250 />
          </div>

          {/* FAQs */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-[#14213D] dark:text-white mb-5">
              Frequently Asked Questions
            </h2>
            <div className="rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 divide-y divide-[#E2E8F0] dark:divide-slate-700/70">
              {tool.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left hover:bg-[#F4F7FB]/60 dark:hover:bg-[#0B1220]/40 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#14213D] dark:text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-150 ${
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

        {/* Desktop Vertical Sidebar (160x600, xl >= 1280px only) */}
        <div className="hidden xl:flex flex-col w-[166px] shrink-0 sticky top-20 self-start">
          <AdsterraBanner160x600 />
        </div>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mb-12 no-print">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-[#14213D] dark:text-white">
              Related Business Tools
            </h2>
            <Link
              to="/all-tools"
              className="text-sm font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline whitespace-nowrap"
            >
              View all {PUBLISHED_TOOLS.length} tools &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.id} tool={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Disclaimer */}
      <aside className="p-5 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 flex items-start gap-3.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400 no-print">
        <Info className="w-4.5 h-4.5 text-[#D4A017] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#14213D] dark:text-slate-200">Disclaimer:</strong> {tool.disclaimer}{' '}
          <Link to="/disclaimer" className="text-[#1D3557] dark:text-[#EAB308] underline">
            Read full disclaimer
          </Link>
          .
        </p>
      </aside>
    </div>
  );
};
