import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { CategoryIllustration3D } from '../components/CategoryIllustration3D';
import { CATEGORIES_15, getToolCountForCategory15 } from '../data/categories15';
import { PUBLISHED_TOOLS } from '../data/tools';
import { useSEO } from '../hooks/useSEO';

export const CategoriesPage: React.FC = () => {
  const publishedSlugSet = useMemo(
    () => new Set(PUBLISHED_TOOLS.map((t) => t.slug)),
    []
  );

  useSEO({
    title: 'All 15 Business Tool Categories | RajBusinessBox',
    description: `Browse all 15 organized business tool categories covering ${PUBLISHED_TOOLS.length} free calculators, financial models, planners, and PDF generators on RajBusinessBox.`,
    path: '/categories',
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
          <ChevronRight className="w-3.5 h-3.5" />
          <li aria-current="page" className="font-semibold text-[#172554] dark:text-white">
            Categories
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
          15 Business Categories &middot; {PUBLISHED_TOOLS.length} Published Tools
        </p>
        <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
          Browse All Business Categories
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
          Every category includes unique visual navigation and real tool counts linked directly to working browser-side utilities.
        </p>
      </header>

      {/* Strictly 2 cards per row on mobile (grid-cols-2), 3-4 on larger screens */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {CATEGORIES_15.map((cat) => {
          const toolCount = getToolCountForCategory15(cat.slug, publishedSlugSet);
          return (
            <Link
              key={cat.slug}
              to={`/all-tools?category=${cat.slug}`}
              className={`group flex flex-col items-center text-center justify-between p-4 sm:p-6 rounded-3xl bg-gradient-to-b ${cat.cardGradient} border-2 ${cat.cardBorder} shadow-[0_10px_28px_-14px_rgba(126,34,206,0.22)] hover:-translate-y-1 hover:shadow-[0_18px_32px_-14px_rgba(147,51,234,0.3)] transition-all duration-200`}
            >
              {/* Large circular category illustration with glowing pastel ring */}
              <div className={`p-1.5 rounded-full bg-gradient-to-br ${cat.glowRing} shadow-md mb-3.5`}>
                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-white dark:bg-[#0B0E1D] border-2 border-white dark:border-slate-700/70">
                  <CategoryIllustration3D
                    slug={cat.slug}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
              </div>

              <div className="flex-1 flex flex-col items-center w-full">
                <h2 className="text-xs sm:text-base font-extrabold leading-snug text-[#172554] dark:text-white group-hover:text-[#7E22CE] dark:group-hover:text-[#C084FC] transition-colors">
                  {cat.name}
                </h2>
                <p className={`mt-1.5 font-numeric text-[11px] sm:text-xs font-bold ${cat.countColor}`}>
                  {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
                </p>
                <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-[#64748B] dark:text-slate-300 line-clamp-2 sm:line-clamp-3">
                  {cat.shortDescription}
                </p>
              </div>

              <div className="mt-4 pt-3 w-full border-t border-white/60 dark:border-slate-700/50 inline-flex items-center justify-center gap-1 text-[11px] sm:text-xs font-bold text-[#7E22CE] dark:text-[#C084FC]">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
