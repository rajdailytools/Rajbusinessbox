import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TOOLS } from '../data/tools';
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
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS.slice(0, 8);
    return TOOLS.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (url: string) => {
    onClose();
    navigate(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#101827]/60 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search business tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E3EAF4] dark:border-slate-700/80">
          <Search className="w-5 h-5 text-[#68758A] dark:text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 18 business tools (e.g., Invoice, Margin, EMI, QR)..."
            className="w-full bg-transparent text-sm sm:text-base text-[#172033] dark:text-white placeholder:text-[#68758A] dark:placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#68758A] hover:text-[#172033] dark:text-slate-400 dark:hover:text-white hover:bg-[#F5F8FF] dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <div className="px-3 py-1.5 text-xs font-medium text-[#68758A] dark:text-slate-400">
            {query.trim()
              ? `${results.length} matching ${results.length === 1 ? 'tool' : 'tools'}`
              : 'Quick access to popular business tools'}
          </div>

          {results.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <p className="text-sm font-semibold text-[#172033] dark:text-white">
                No tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#68758A] dark:text-slate-400">
                Try searching for profit margin, invoice, break-even, loan EMI, barcode, or expenses.
              </p>
              <button
                type="button"
                onClick={() => handleSelect('/all-tools')}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1D4ED8] text-white hover:bg-[#2563EB] transition-colors"
              >
                Browse All 18 Tools
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E3EAF4]/60 dark:divide-slate-700/50">
              {results.map((tool) => (
                <li key={tool.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(tool.url)}
                    className="w-full flex items-center gap-3.5 px-3 py-3 text-left rounded-xl hover:bg-[#F5F8FF] dark:hover:bg-[#101827]/70 transition-colors group"
                  >
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#1D4ED8]/10 dark:bg-[#2563EB]/20 text-[#1D4ED8] dark:text-[#93C5FD] shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4.5 h-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#172033] dark:text-white truncate">
                          {tool.name}
                        </span>
                        <span className="text-xs text-[#68758A] dark:text-slate-400 shrink-0 hidden sm:inline">
                          · {tool.categoryLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#68758A] dark:text-slate-400 truncate mt-0.5">
                        {tool.shortDescription}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#68758A] group-hover:text-[#1D4ED8] dark:group-hover:text-[#FCD34D] shrink-0 transition-colors" />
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
