import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, ExternalLink, User, Wrench } from 'lucide-react';
import { CATEGORIES_15 } from '../data/categories15';
import { BUSINESS_GUIDES } from '../data/guides';
import { RAJTOOLBOX_NETWORK_SITES, RAJTOOLBOX_PARENT_URL } from '../data/networkSites';
import { PUBLISHED_TOOLS } from '../data/tools';
import { SITE_DOMAIN, useSEO } from '../hooks/useSEO';

export const AboutPage: React.FC = () => {
  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About RajBusinessBox',
        url: `${SITE_DOMAIN}/about/`,
        description:
          'RajBusinessBox is part of RajToolBox Network and offers practical business calculators, utilities, and educational business guides.',
        isPartOf: {
          '@type': 'WebSite',
          name: 'RajBusinessBox',
          url: `${SITE_DOMAIN}/`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'RajBusinessBox',
        url: `${SITE_DOMAIN}/`,
        parentOrganization: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          url: RAJTOOLBOX_PARENT_URL,
        },
        founder: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
          url: `${SITE_DOMAIN}/about-founder/`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_DOMAIN}/about/` },
        ],
      },
    ],
    []
  );

  useSEO({
    title: 'About RajBusinessBox – Business Tools & Guides | RajToolBox Network',
    description:
      'Learn about RajBusinessBox, part of RajToolBox Network. Explore free browser-based business calculators, document generators, and educational guides.',
    path: '/about/',
    structuredData,
  });

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[#172554] dark:text-white">
            About
          </li>
        </ol>
      </nav>

      <header className="mb-8 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F5F9FF] to-[#F3E8FF] dark:from-[#141731] dark:via-[#171B38] dark:to-[#1F153B] border border-[#E9D5FF] dark:border-slate-700/80 p-6 sm:p-8 shadow-[0_14px_38px_-20px_rgba(126,34,206,0.22)]">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
          About RajBusinessBox
        </p>
        <h1 className="mt-1.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
          Practical Online Business Tools &amp; Educational Resources
        </h1>
        <p className="mt-3 text-sm sm:text-lg leading-relaxed text-[#475569] dark:text-slate-300">
          RajBusinessBox (<span className="font-numeric text-xs sm:text-base">www.rajbusinessbox.online</span>) is part
          of the{' '}
          <a
            href={RAJTOOLBOX_PARENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#7E22CE] dark:text-[#C084FC] hover:underline"
          >
            RajToolBox Network
          </a>
          , providing free browser-based business tools, utilities, and educational business guides for entrepreneurs,
          freelancers, shopkeepers, startups, and small teams.
        </p>
      </header>

      <div className="space-y-6">
        <section className="p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 space-y-4 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#172554] dark:text-white">What RajBusinessBox Actually Offers</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
            Every feature available on this platform runs directly inside your web browser with no mandatory account
            registration:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
            <div className="p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700">
              <Wrench className="w-5 h-5 text-[#9333EA] mb-2" aria-hidden="true" />
              <div className="text-base font-extrabold text-[#172554] dark:text-white">
                {PUBLISHED_TOOLS.length} Business Tools
              </div>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Calculators, financial planners, PDF invoice &amp; quotation makers, barcode &amp; QR generators, and local expense tracking.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700">
              <BookOpen className="w-5 h-5 text-[#2563EB] mb-2" aria-hidden="true" />
              <div className="text-base font-extrabold text-[#172554] dark:text-white">
                {BUSINESS_GUIDES.length} Business Guides
              </div>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Original educational guides covering startup basics, marketing, sales, finance, cash flow, pricing, and operations.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700">
              <ExternalLink className="w-5 h-5 text-[#EA580C] mb-2" aria-hidden="true" />
              <div className="text-base font-extrabold text-[#172554] dark:text-white">
                {CATEGORIES_15.length} Categories &amp; Saved Tools
              </div>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Organized browsing, browser-local favorites, light/dark display toggle, and CSV/PDF/SVG/PNG client-side exports.
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-slate-400 pt-1">
            All calculators and planning utilities provide informational estimates based on your entered values. They do
            not replace professional accounting, tax, or legal advice.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 space-y-4 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#172554] dark:text-white">Part of RajToolBox Network</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
            RajBusinessBox belongs to the{' '}
            <a
              href={RAJTOOLBOX_PARENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#7E22CE] dark:text-[#C084FC] hover:underline"
            >
              RajToolBox Network
            </a>
            , founded by{' '}
            <Link to="/about-founder/" className="font-bold text-[#172554] dark:text-white hover:text-[#7E22CE] dark:hover:text-[#C084FC] hover:underline">
              Raj Singh Sengar
            </Link>
            . Across {RAJTOOLBOX_NETWORK_SITES.length} specialized platforms, the network organizes practical web
            utilities by domain—from business and finance to education, developer tools, productivity, and everyday planning.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={RAJTOOLBOX_PARENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#7E22CE] text-white text-sm font-bold shadow-md shadow-purple-500/25 hover:opacity-95 transition-opacity"
            >
              <span>Visit RajToolBox.com</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              to="/network"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-white text-sm font-bold hover:border-[#9333EA] transition-colors"
            >
              <span>Explore All 26 Websites</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/about-founder/"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-white text-sm font-bold hover:border-[#9333EA] transition-colors"
            >
              <User className="w-4 h-4 text-[#9333EA]" aria-hidden="true" />
              <span>About Founder</span>
            </Link>
          </div>
        </section>

        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#F3E8FF] via-[#FAF5FF] to-white dark:from-[#21133C] dark:to-[#161A33] border border-[#E9D5FF] dark:border-purple-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#172554] dark:text-white">Start Exploring Tools &amp; Guides</h2>
            <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
              Jump into our {PUBLISHED_TOOLS.length} free utilities or read the {BUSINESS_GUIDES.length} educational guides.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/all-tools"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white text-sm font-bold whitespace-nowrap shadow-sm"
            >
              <span>Browse Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/guides/"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-white text-sm font-bold whitespace-nowrap"
            >
              <span>Read Guides</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
