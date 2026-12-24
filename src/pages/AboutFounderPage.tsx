import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Code2,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
} from 'lucide-react';
import { RAJTOOLBOX_NETWORK_SITES, RAJTOOLBOX_PARENT_URL } from '../data/networkSites';
import { SITE_DOMAIN, useSEO } from '../hooks/useSEO';

const FOUNDER_PHOTO_URL = '/assets/aistudio/1798105788942_f4e31304.jpg';
const FOUNDER_EMAIL = 'rajdailytools@gmail.com';

export const AboutFounderPage: React.FC = () => {
  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: 'Raj Singh Sengar – Founder of RajToolBox Network',
        url: `${SITE_DOMAIN}/about-founder/`,
        description:
          'Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms.',
        mainEntity: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
          jobTitle: 'Founder of RajToolBox Network',
          image: `${SITE_DOMAIN}${FOUNDER_PHOTO_URL}`,
          url: `${SITE_DOMAIN}/about-founder/`,
          email: `mailto:${FOUNDER_EMAIL}`,
          hasCredential: {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: 'B.Sc. Physics',
          },
          worksFor: {
            '@type': 'Organization',
            name: 'RajToolBox Network',
            url: RAJTOOLBOX_PARENT_URL,
          },
          sameAs: [RAJTOOLBOX_PARENT_URL, `${SITE_DOMAIN}/`],
          knowsAbout: [
            'Website Development',
            'Web Technologies',
            'Digital Platform Development',
            'Technology Innovation',
          ],
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Raj Singh Sengar',
        jobTitle: 'Founder of RajToolBox Network',
        image: `${SITE_DOMAIN}${FOUNDER_PHOTO_URL}`,
        url: `${SITE_DOMAIN}/about-founder/`,
        email: `mailto:${FOUNDER_EMAIL}`,
        description:
          'Raj Singh Sengar (B.Sc. Physics) is the founder of RajToolBox Network, a growing collection of digital platforms focused on practical online tools, technology and useful digital resources.',
        worksFor: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          url: RAJTOOLBOX_PARENT_URL,
        },
        sameAs: [RAJTOOLBOX_PARENT_URL, `${SITE_DOMAIN}/`],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'RajToolBox Network',
        url: RAJTOOLBOX_PARENT_URL,
        founder: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
        sameAs: [RAJTOOLBOX_PARENT_URL, `${SITE_DOMAIN}/`],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RajBusinessBox',
        url: `${SITE_DOMAIN}/`,
        publisher: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
          url: RAJTOOLBOX_PARENT_URL,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_DOMAIN}/about/` },
          { '@type': 'ListItem', position: 3, name: 'About Founder', item: `${SITE_DOMAIN}/about-founder/` },
        ],
      },
    ],
    []
  );

  useSEO({
    title: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
    description:
      'Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms.',
    path: '/about-founder/',
    ogType: 'profile',
    ogImage: FOUNDER_PHOTO_URL,
    structuredData,
  });

  const interests = [
    {
      title: 'Website Development',
      text: 'Building accessible, responsive websites designed for clear navigation and everyday usability.',
      icon: Code2,
      tone: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    },
    {
      title: 'Web Technologies',
      text: 'Exploring modern browser-based tools, fast client-side utilities, and practical web architecture.',
      icon: Globe,
      tone: 'bg-purple-100 text-[#7E22CE] dark:bg-purple-950/60 dark:text-purple-300',
    },
    {
      title: 'Digital Platform Development',
      text: 'Organizing specialized online platforms across the RajToolBox Network to serve focused user needs.',
      icon: Layers,
      tone: 'bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    },
    {
      title: 'Technology Innovation',
      text: 'Focusing on practical digital ideas that turn routine calculations and tasks into simple online resources.',
      icon: Sparkles,
      tone: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <li>
            <Link to="/about/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              About
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[#172554] dark:text-white">
            About Founder
          </li>
        </ol>
      </nav>

      <article className="space-y-8">
        {/* Hero Profile Card */}
        <header className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F5F9FF] to-[#F3E8FF] dark:from-[#141731] dark:via-[#171B38] dark:to-[#1F153B] border border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_18px_46px_-22px_rgba(126,34,206,0.26)] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Exact Uploaded Founder Photo — unmodified identity */}
            <figure className="md:col-span-4 flex flex-col items-center">
              <div className="w-56 sm:w-64 md:w-full max-w-[260px] rounded-3xl overflow-hidden border-4 border-white dark:border-slate-700 shadow-[0_16px_38px_-14px_rgba(23,37,84,0.34)] bg-white">
                <img
                  src={FOUNDER_PHOTO_URL}
                  alt="Raj Singh Sengar, Founder of RajToolBox Network (B.Sc. Physics)"
                  className="w-full aspect-[4/5] object-cover object-top"
                  loading="eager"
                />
              </div>
              <figcaption className="mt-3 text-xs font-medium text-[#64748B] dark:text-slate-400 text-center">
                Raj Singh Sengar &middot; Founder, RajToolBox Network
              </figcaption>
            </figure>

            {/* Profile Summary */}
            <div className="md:col-span-8 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
                Founder Profile
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-tight text-[#172554] dark:text-white">
                Raj Singh Sengar
              </h1>
              <p className="text-base sm:text-lg font-bold text-[#7E22CE] dark:text-[#C084FC]">
                Founder of RajToolBox Network
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#172554] dark:text-slate-200">
                  <GraduationCap className="w-4 h-4 text-[#9333EA]" aria-hidden="true" />
                  <span>B.Sc. Physics</span>
                </span>
                <a
                  href={RAJTOOLBOX_PARENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-xs sm:text-sm font-semibold text-[#172554] dark:text-slate-200 hover:border-[#9333EA] transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  <span>RajToolBox Network</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-2 space-y-3 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
                <p>
                  Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of digital platforms
                  focused on practical online tools, technology and useful digital resources.
                </p>
                <p>
                  His interests include website development, web technologies, digital platform development and
                  technology innovation.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:${FOUNDER_EMAIL}`}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#7E22CE] text-white text-sm font-bold shadow-md shadow-purple-500/25 hover:opacity-95 transition-opacity"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{FOUNDER_EMAIL}</span>
                </a>
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-white text-sm font-bold hover:border-[#9333EA] transition-colors"
                >
                  <span>Contact Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Key Facts Summary */}
        <section
          aria-labelledby="founder-overview-heading"
          className="rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 p-6 sm:p-8 shadow-sm"
        >
          <h2 id="founder-overview-heading" className="text-xl sm:text-2xl font-extrabold text-[#172554] dark:text-white mb-4">
            Background &amp; Overview
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700">
              <dt className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Name</dt>
              <dd className="mt-1 text-sm sm:text-base font-extrabold text-[#172554] dark:text-white">
                Raj Singh Sengar
              </dd>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700">
              <dt className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Qualification</dt>
              <dd className="mt-1 text-sm sm:text-base font-extrabold text-[#172554] dark:text-white">
                B.Sc. Physics
              </dd>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700">
              <dt className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Role</dt>
              <dd className="mt-1 text-sm sm:text-base font-extrabold text-[#172554] dark:text-white">
                Founder of RajToolBox Network
              </dd>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700">
              <dt className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Contact</dt>
              <dd className="mt-1 text-xs sm:text-sm font-bold text-[#7E22CE] dark:text-[#C084FC] break-all">
                <a href={`mailto:${FOUNDER_EMAIL}`} className="hover:underline">
                  {FOUNDER_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        {/* Areas of Interest */}
        <section aria-labelledby="founder-interests-heading" className="space-y-4">
          <h2 id="founder-interests-heading" className="text-xl sm:text-2xl font-extrabold text-[#172554] dark:text-white">
            Areas of Interest
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {interests.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm flex items-start gap-4"
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${item.tone}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#172554] dark:text-white">{item.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Vision & Network Link */}
        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#F3E8FF] via-[#FAF5FF] to-white dark:from-[#21133C] dark:to-[#161A33] border border-[#E9D5FF] dark:border-purple-800/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#172554] dark:text-white">
              Explore the RajToolBox Network ({RAJTOOLBOX_NETWORK_SITES.length} Platforms)
            </h2>
            <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
              Browse RajBusinessBox alongside the wider collection of specialized online utility platforms under
              RajToolBox Network.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/network"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white text-sm font-bold whitespace-nowrap shadow-sm"
            >
              <span>Explore Network</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={RAJTOOLBOX_PARENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-white text-sm font-bold whitespace-nowrap"
            >
              <span>rajtoolbox.com</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
};
