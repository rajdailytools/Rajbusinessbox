import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { useFavorites } from '../hooks/useFavorites';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(tool.slug);
  };

  return (
    <Link
      to={tool.url}
      className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_6px_22px_-12px_rgba(126,34,206,0.18)] hover:border-[#9333EA] dark:hover:border-[#C084FC] hover:shadow-[0_12px_28px_-12px_rgba(147,51,234,0.28)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA]"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#F3E8FF] to-[#E0F2FE] dark:from-[#9333EA]/25 dark:to-[#2563EB]/25 border border-[#E9D5FF] dark:border-purple-700/50 text-[#7E22CE] dark:text-[#C084FC] group-hover:from-[#9333EA] group-hover:to-[#7E22CE] group-hover:text-white group-hover:border-[#9333EA] transition-all duration-200 shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>

          <div className="flex items-start gap-2 min-w-0">
            <div className="text-right min-w-0">
              <span className="block text-[11px] font-semibold text-[#64748B] dark:text-slate-400 truncate max-w-[140px]">
                {tool.detailedCategory}
              </span>
              <span className="block text-[10px] font-semibold text-[#9333EA] dark:text-purple-300 mt-0.5">
                {tool.toolType}
                {tool.isNew ? ' · New' : ''}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleFavorite}
              aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
              title={saved ? 'Saved — click to remove' : 'Save tool'}
              className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                saved
                  ? 'bg-[#FCE7F3] dark:bg-pink-950/60 border-pink-300 dark:border-pink-700 text-pink-600 dark:text-pink-400'
                  : 'bg-[#FAF8FF] dark:bg-[#0B0E1D] border-[#E9D5FF] dark:border-slate-700 text-[#64748B] hover:text-pink-600 hover:border-pink-300'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <h3 className="text-base font-bold text-[#172554] dark:text-white group-hover:text-[#7E22CE] dark:group-hover:text-[#C084FC] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-slate-300 line-clamp-3">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#E9D5FF]/70 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-[#7E22CE] dark:text-[#C084FC]">
        <span>Open Tool</span>
        <span className="w-6 h-6 rounded-full bg-[#F3E8FF] dark:bg-purple-900/40 group-hover:bg-[#F97316] group-hover:text-white flex items-center justify-center transition-colors">
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
};
