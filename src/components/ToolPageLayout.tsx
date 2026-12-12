import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Info } from 'lucide-react';
import { ToolDefinition, getToolBySlug } from '../data/tools';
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
        url: `${baseUrl}${tool.url}`,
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
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#68758A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <li>
            <Link to="/all-tools" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors">
              All Tools
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <li>
            <Link
              to={`/all-tools?category=${tool.category}`}
              className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
            >
              {tool.categoryLabel}
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[#172033] dark:text-white">
            {tool.name}
          </li>
        </ol>
      </nav>

      {/* Tool Page Header */}
      <header className="mb-8 sm:mb-10 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-13 h-13 rounded-2xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">
              {tool.categoryLabel} &middot; RajBusinessBox
            </p>
            <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white">
              {tool.name}
            </h1>
          </div>
        </div>
        <p className="mt-3 text-base text-[#68758A] dark:text-slate-300 max-w-3xl leading-relaxed">
          {tool.shortDescription}
        </p>
      </header>

      {/* Primary Interactive Tool Workspace */}
      <section aria-label={`${tool.name} Workspace`} className="mb-14">
        {children}
      </section>

      {/* Tool Documentation & FAQs + Tall Desktop Sidebar (160x600) */}
      <div className="flex flex-col xl:flex-row gap-8 items-start mb-14 no-print">
        <div className="flex-1 min-w-0 w-full space-y-12">
          {/* Formula & Worked Example */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {tool.formula && (
              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
                <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                  {tool.formulaTitle || 'Formula Explanation'}
                </h2>
                <div className="mt-4 p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 font-numeric text-xs sm:text-sm text-[#1D4ED8] dark:text-[#93C5FD] leading-relaxed overflow-x-auto">
                  {tool.formula}
                </div>
                {tool.formulaNotes && tool.formulaNotes.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-[#68758A] dark:text-slate-300 list-disc pl-5">
                    {tool.formulaNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div
              className={`p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 ${
                !tool.formula ? 'lg:col-span-2' : ''
              }`}
            >
              <h2 className="text-lg font-bold text-[#172033] dark:text-white">
                Example Calculation — {tool.exampleCalculation.title}
              </h2>
              <div className="mt-4 space-y-2">
                <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Sample Inputs</div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-numeric text-[#172033] dark:text-slate-200">
                  {tool.exampleCalculation.inputs.map((inp, idx) => (
                    <span key={idx}>{inp}</span>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E3EAF4] dark:border-slate-700/70">
                <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Outcome</div>
                <p className="mt-1 font-numeric text-sm font-semibold text-[#1D4ED8] dark:text-[#FCD34D] leading-relaxed">
                  {tool.exampleCalculation.result}
                </p>
              </div>
            </div>
          </section>

          {/* How to Use & How It Works */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
              <h2 className="text-lg font-bold text-[#172033] dark:text-white">How to Use</h2>
              <ol className="mt-4 space-y-3 text-sm text-[#68758A] dark:text-slate-300">
                {tool.howToUse.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-numeric text-xs font-bold text-[#1D4ED8] dark:text-[#FCD34D] mt-0.5 shrink-0">
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
              <h2 className="text-lg font-bold text-[#172033] dark:text-white">How It Works</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                {tool.howItWorks}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
                All computations run directly inside your browser for speed and privacy—your business figures are never
                transmitted to an external server.
              </p>
            </div>
          </section>

          {/* Adsterra 300x250 Content Banner between Instructions and FAQs */}
          <div className="flex justify-center">
            <AdsterraBanner300x250 />
          </div>

          {/* FAQs */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-[#172033] dark:text-white mb-5">
              Frequently Asked Questions
            </h2>
            <div className="rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 divide-y divide-[#E3EAF4] dark:divide-slate-700/70">
              {tool.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left hover:bg-[#F5F8FF]/60 dark:hover:bg-[#101827]/40 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#172033] dark:text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#68758A] shrink-0 transition-transform duration-150 ${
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
            <h2 className="text-xl sm:text-2xl font-bold text-[#172033] dark:text-white">
              Related Business Tools
            </h2>
            <Link
              to="/all-tools"
              className="text-sm font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline whitespace-nowrap"
            >
              View all 18 tools &rarr;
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
      <aside className="p-5 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 flex items-start gap-3.5 text-xs sm:text-sm text-[#68758A] dark:text-slate-400 no-print">
        <Info className="w-4.5 h-4.5 text-[#1D4ED8] dark:text-[#FCD34D] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#172033] dark:text-slate-200">Disclaimer:</strong> {tool.disclaimer}{' '}
          <Link to="/disclaimer" className="text-[#1D4ED8] dark:text-[#60A5FA] underline">
            Read full disclaimer
          </Link>
          .
        </p>
      </aside>
    </div>
  );
};
