import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Wrench,
} from 'lucide-react';
import { ToolIcon } from '../components/ToolIcon';
import {
  GUIDE_CATEGORY_STYLES,
  getGuideBySlug,
} from '../data/guides';
import { getToolBySlug } from '../data/tools';
import { SITE_DOMAIN, useSEO } from '../hooks/useSEO';
import { NotFoundPage } from './NotFoundPage';

interface GuideDetailPageProps {
  slug: string;
}

export const GuideDetailPage: React.FC<GuideDetailPageProps> = ({ slug }) => {
  const guide = getGuideBySlug(slug);

  const structuredData = useMemo(() => {
    if (!guide) return undefined;
    const url = `${SITE_DOMAIN}/guides/${guide.slug}/`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.seoDescription,
        mainEntityOfPage: url,
        author: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
          url: `${SITE_DOMAIN}/about-founder/`,
        },
        publisher: {
          '@type': 'Organization',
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
          { '@type': 'ListItem', position: 3, name: guide.title, item: url },
        ],
      },
    ];
  }, [guide]);

  useSEO({
    title: guide ? guide.seoTitle : 'Guide Not Found | RajBusinessBox',
    description: guide
      ? guide.seoDescription
      : 'The requested business guide could not be found on RajBusinessBox.',
    path: guide ? `/guides/${guide.slug}/` : '/guides/',
    ogType: 'article',
    noindex: !guide,
    structuredData,
  });

  if (!guide) {
    return <NotFoundPage />;
  }

  const style = GUIDE_CATEGORY_STYLES[guide.category];
  const relatedTools = guide.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const relatedGuides = guide.relatedGuideSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <li>
            <Link to="/guides/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              Guides
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[#172554] dark:text-white truncate max-w-[260px] sm:max-w-none">
            {guide.title}
          </li>
        </ol>
      </nav>

      <article className="space-y-8">
        <header className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F5F9FF] to-[#F3E8FF] dark:from-[#141731] dark:via-[#171B38] dark:to-[#1F153B] border border-[#E9D5FF] dark:border-slate-700/80 p-6 sm:p-8 shadow-[0_14px_38px_-20px_rgba(126,34,206,0.22)]">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${style.badge}`}>
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#172554] dark:text-white">
            {guide.title}
          </h1>

          <p className="mt-3 text-sm sm:text-lg leading-relaxed text-[#475569] dark:text-slate-300">
            {guide.summary}
          </p>

          <p className="mt-4 text-xs text-[#64748B] dark:text-slate-400">
            Published by{' '}
            <Link to="/about-founder/" className="font-semibold text-[#7E22CE] dark:text-[#C084FC] hover:underline">
              RajBusinessBox (RajToolBox Network)
            </Link>
          </p>
        </header>

        {/* Body Sections */}
        <div className="space-y-6 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 p-6 sm:p-8 shadow-sm">
          {guide.sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#172554] dark:text-white">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 pl-1 pt-1">
                  {sec.bullets.map((item, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9333EA] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.note && (
                <div className="mt-3 p-4 rounded-2xl bg-[#F5F9FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-xs sm:text-sm text-[#172554] dark:text-slate-200 leading-relaxed">
                  {sec.note}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Key Takeaways */}
        <section
          aria-labelledby="takeaways-heading"
          className="rounded-3xl bg-gradient-to-br from-[#F3E8FF] via-[#FAF5FF] to-white dark:from-[#21133C] dark:to-[#161A33] border border-[#E9D5FF] dark:border-purple-800/60 p-6 sm:p-7"
        >
          <h2 id="takeaways-heading" className="text-lg sm:text-xl font-extrabold text-[#172554] dark:text-white mb-3.5">
            Key Takeaways
          </h2>
          <ul className="space-y-2.5">
            {guide.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#172554] dark:text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-[#9333EA] dark:text-[#C084FC] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Estimate Disclaimer */}
        {guide.estimateDisclaimer && (
          <aside className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{guide.estimateDisclaimer}</p>
          </aside>
        )}

        {/* Related Business Tools */}
        {relatedTools.length > 0 && (
          <section aria-labelledby="related-tools-heading" className="space-y-3.5">
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-[#9333EA]" aria-hidden="true" />
              <h2 id="related-tools-heading" className="text-lg sm:text-xl font-extrabold text-[#172554] dark:text-white">
                Apply This Guide With Free Tools
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.id}
                  to={tool.url}
                  className="group p-4 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700 hover:border-[#9333EA] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] dark:bg-purple-950/60 text-[#7E22CE] dark:text-[#C084FC] flex items-center justify-center mb-3">
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-extrabold text-[#172554] dark:text-white group-hover:text-[#7E22CE] dark:group-hover:text-[#C084FC]">
                      {tool.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B] dark:text-slate-300 line-clamp-2">
                      {tool.shortDescription}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C] dark:text-[#FCD34D]">
                    <span>Open Tool</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section aria-labelledby="related-guides-heading" className="space-y-3.5">
            <h2 id="related-guides-heading" className="text-lg sm:text-xl font-extrabold text-[#172554] dark:text-white">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {relatedGuides.map((g) => (
                <Link
                  key={g.slug}
                  to={`/guides/${g.slug}/`}
                  className="group p-4 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700 hover:border-[#9333EA] transition-all"
                >
                  <p className="text-[11px] font-bold text-[#9333EA] dark:text-[#C084FC]">{g.category}</p>
                  <h3 className="mt-1 text-sm font-extrabold text-[#172554] dark:text-white group-hover:text-[#7E22CE] dark:group-hover:text-[#C084FC]">
                    {g.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">{g.readTime}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <Link
            to="/guides/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#7E22CE] dark:text-[#C084FC] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Business Guides</span>
          </Link>
        </div>
      </article>
    </div>
  );
};
