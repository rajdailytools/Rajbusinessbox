import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, ChevronRight, Trash2 } from 'lucide-react';
import { ToolCard } from '../components/ToolCard';
import { getToolBySlug, PUBLISHED_TOOLS } from '../data/tools';
import { useFavorites } from '../hooks/useFavorites';
import { useSEO } from '../hooks/useSEO';

export const SavedPage: React.FC = () => {
  const { favorites, clearFavorites } = useFavorites();

  useSEO({
    title: 'Saved Business Tools & Favorites | RajBusinessBox',
    description: 'Access your bookmarked calculators, planners, and business generators stored privately in your browser on RajBusinessBox.',
    path: '/saved',
  });

  const savedTools = useMemo(
    () =>
      favorites
        .map((slug) => getToolBySlug(slug))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [favorites]
  );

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
            Saved Tools
          </li>
        </ol>
      </nav>

      <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
            Browser-Saved Bookmarks
          </p>
          <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
            Saved Business Tools ({savedTools.length})
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
            Your favorite calculators and generators are saved privately in your browser with no account required.
          </p>
        </div>

        {savedTools.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#161A33] text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Saved</span>
          </button>
        )}
      </header>

      {savedTools.length === 0 ? (
        <div className="p-10 sm:p-14 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 text-center max-w-xl mx-auto shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F3E8FF] dark:bg-purple-950/60 text-[#9333EA] dark:text-[#C084FC] flex items-center justify-center mb-4">
            <Bookmark className="w-8 h-8" />
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#172554] dark:text-white">
            No saved tools yet
          </h2>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
            Tap the heart icon on any calculator or generator card to bookmark it here for instant one-tap access.
          </p>
          <Link
            to="/all-tools"
            className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-gradient-to-r from-[#9333EA] to-[#7E22CE] text-white text-sm font-bold shadow-md shadow-purple-500/25 hover:opacity-95 transition-opacity"
          >
            <span>Browse All {PUBLISHED_TOOLS.length} Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
};
