import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PUBLISHED_TOOLS } from '../data/tools';
import { filterAndSortTools } from '../utils/toolSearch';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return PUBLISHED_TOOLS.filter((t) => t.featured || t.popular).slice(0, 8);
    return filterAndSortTools(PUBLISHED_TOOLS, { query: q, sort: 'relevant' });
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (url: string) => {
    onClose();
    navigate(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1220]/65 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search business tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E2E8F0] dark:border-slate-700/80">
          <Search className="w-5 h-5 text-[#64748B] dark:text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search business calculators, profit tools, startup planners..."
            className="w-full bg-transparent text-sm sm:text-base text-[#14213D] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 text-[#64748B] hover:text-[#14213D] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#14213D] dark:text-slate-400 dark:hover:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <div className="px-3 py-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400 flex items-center justify-between">
            <span>
              {query.trim()
                ? `${results.length} matching ${results.length === 1 ? 'tool' : 'tools'}`
                : 'Quick access to popular business tools'}
            </span>
            <button
              type="button"
              onClick={() => handleSelect('/all-tools')}
              className="font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline cursor-pointer"
            >
              All {PUBLISHED_TOOLS.length} tools
            </button>
          </div>

          {results.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <p className="text-sm font-semibold text-[#14213D] dark:text-white">
                No tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Try searching for profit margin, startup cost, invoice, sales tax, ROI, or SWOT.
              </p>
              <button
                type="button"
                onClick={() => handleSelect('/all-tools')}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#14213D] dark:bg-[#D4A017] text-white dark:text-[#0B1220] hover:bg-[#1D3557] transition-colors cursor-pointer"
              >
                Browse All {PUBLISHED_TOOLS.length} Tools
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]/60 dark:divide-slate-700/50">
              {results.map((tool) => (
                <li key={tool.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(tool.url)}
                    className="w-full flex items-center gap-3.5 px-3 py-3 text-left rounded-xl hover:bg-[#F4F7FB] dark:hover:bg-[#0B1220]/70 transition-colors group cursor-pointer"
                  >
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#14213D]/10 dark:bg-[#D4A017]/15 text-[#14213D] dark:text-[#EAB308] shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4.5 h-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#14213D] dark:text-white truncate">
                          {tool.name}
                        </span>
                        <span className="text-xs text-[#64748B] dark:text-slate-400 shrink-0 hidden sm:inline">
                          · {tool.detailedCategory}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                        {tool.shortDescription}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#1D3557] dark:group-hover:text-[#EAB308] shrink-0 transition-colors" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
