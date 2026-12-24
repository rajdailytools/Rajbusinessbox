import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, Globe } from 'lucide-react';
import { NetworkGrid } from '../components/NetworkGrid';
import { RAJTOOLBOX_NETWORK_SITES, RAJTOOLBOX_PARENT_URL } from '../data/networkSites';
import { SITE_DOMAIN, useSEO } from '../hooks/useSEO';

export const NetworkPage: React.FC = () => {
  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Explore the RajToolBox Network',
        url: `${SITE_DOMAIN}/network`,
        description: `Directory of all ${RAJTOOLBOX_NETWORK_SITES.length} specialized online tool platforms within the RajToolBox Network.`,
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
          { '@type': 'ListItem', position: 2, name: 'RajToolBox Network', item: `${SITE_DOMAIN}/network` },
        ],
      },
    ],
    []
  );

  useSEO({
    title: 'Explore the RajToolBox Network – All 26 Websites | RajBusinessBox',
    description:
      'Discover all 26 specialized online tool platforms inside the RajToolBox Network, founded by Raj Singh Sengar.',
    path: '/network',
    structuredData,
  });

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
            RajToolBox Network
          </li>
        </ol>
      </nav>

      <header className="mb-8 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F5F9FF] to-[#F3E8FF] dark:from-[#141731] dark:via-[#171B38] dark:to-[#1F153B] border border-[#E9D5FF] dark:border-slate-700/80 p-6 sm:p-8 shadow-[0_14px_38px_-20px_rgba(126,34,206,0.22)] flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span>{RAJTOOLBOX_NETWORK_SITES.length} Specialized Platforms</span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
            Explore the RajToolBox Network
          </h1>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
            Browse all {RAJTOOLBOX_NETWORK_SITES.length} websites created under the RajToolBox Network by{' '}
            <Link to="/about-founder/" className="font-semibold text-[#7E22CE] dark:text-[#C084FC] hover:underline">
              Raj Singh Sengar
            </Link>
            . Only verified project URLs are linked below.
          </p>
        </div>

        <a
          href={RAJTOOLBOX_PARENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-gradient-to-r from-[#9333EA] to-[#7E22CE] text-white text-sm font-bold shadow-md shadow-purple-500/25 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>Visit RajToolBox.com</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </header>

      <NetworkGrid showHeading={false} />
    </div>
  );
};
