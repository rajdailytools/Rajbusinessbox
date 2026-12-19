import React, { useState } from 'react';
import { Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { CopyResultButton, DownloadResultButton } from '../components/CalculatorPrimitives';

interface QuadrantState {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

const SAMPLE_SWOT: QuadrantState = {
  strengths: ['Strong repeat customer retention', 'Lean operating cost base', 'Direct supplier relationships'],
  weaknesses: ['Limited paid marketing budget', 'Manual order tracking workflow'],
  opportunities: ['Expand online sales internationally', 'Launch annual B2B subscription bundles', 'Partner with complementary brands'],
  threats: ['Rising shipping and raw material costs', 'Increased price competition from marketplaces'],
};

const QUADRANTS: Array<{
  key: keyof QuadrantState;
  title: string;
  subtitle: string;
  accent: string;
  placeholder: string;
}> = [
  {
    key: 'strengths',
    title: 'Strengths',
    subtitle: 'Internal positive factors',
    accent: 'border-t-[#059669]',
    placeholder: 'Add a strength...',
  },
  {
    key: 'weaknesses',
    title: 'Weaknesses',
    subtitle: 'Internal areas to improve',
    accent: 'border-t-[#D4A017]',
    placeholder: 'Add a weakness...',
  },
  {
    key: 'opportunities',
    title: 'Opportunities',
    subtitle: 'External growth openings',
    accent: 'border-t-[#1D3557]',
    placeholder: 'Add an opportunity...',
  },
  {
    key: 'threats',
    title: 'Threats',
    subtitle: 'External risks & competition',
    accent: 'border-t-red-600',
    placeholder: 'Add a threat...',
  },
];

export const SwotAnalysisGenerator: React.FC = () => {
  const [companyName, setCompanyName] = useState('Sample Business Plan');
  const [period, setPeriod] = useState('2027 Strategic Review');
  const [swot, setSwot] = useState<QuadrantState>(SAMPLE_SWOT);
  const [drafts, setDrafts] = useState<Record<keyof QuadrantState, string>>({
    strengths: '',
    weaknesses: '',
    opportunities: '',
    threats: '',
  });

  const addItem = (key: keyof QuadrantState) => {
    const val = drafts[key].trim();
    if (!val) return;
    setSwot((prev) => ({ ...prev, [key]: [...prev[key], val] }));
    setDrafts((prev) => ({ ...prev, [key]: '' }));
  };

  const removeItem = (key: keyof QuadrantState, index: number) => {
    setSwot((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, idx) => idx !== index),
    }));
  };

  const clearAll = () => {
    setCompanyName('');
    setPeriod('');
    setSwot({ strengths: [], weaknesses: [], opportunities: [], threats: [] });
  };

  const loadSample = () => {
    setCompanyName('Sample Business Plan');
    setPeriod('2027 Strategic Review');
    setSwot(SAMPLE_SWOT);
  };

  const reportText = [
    `SWOT ANALYSIS REPORT — ${companyName || 'Untitled Business'}`,
    period ? `Period: ${period}` : '',
    'Generated via RajBusinessBox (rajbusinessbox.online)',
    '',
    'STRENGTHS (Internal Positive)',
    ...(swot.strengths.length ? swot.strengths.map((s) => `- ${s}`) : ['- (None entered)']),
    '',
    'WEAKNESSES (Internal Negative)',
    ...(swot.weaknesses.length ? swot.weaknesses.map((s) => `- ${s}`) : ['- (None entered)']),
    '',
    'OPPORTUNITIES (External Positive)',
    ...(swot.opportunities.length ? swot.opportunities.map((s) => `- ${s}`) : ['- (None entered)']),
    '',
    'THREATS (External Negative)',
    ...(swot.threats.length ? swot.threats.map((s) => `- ${s}`) : ['- (None entered)']),
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 no-print">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="swot-name" className="block text-xs font-semibold text-[#14213D] dark:text-slate-200 mb-1.5">
              Business or Project Name
            </label>
            <input
              id="swot-name"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Horizon Retail Co."
              className="w-full h-11 px-3.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#14213D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="swot-period" className="block text-xs font-semibold text-[#14213D] dark:text-slate-200 mb-1.5">
              Planning Period / Label
            </label>
            <input
              id="swot-period"
              type="text"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="e.g., Q1 2027 Review"
              className="w-full h-11 px-3.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#14213D] dark:text-white"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0] dark:border-slate-700/70">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={loadSample}
              className="h-9 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F4F7FB] dark:hover:bg-slate-800 cursor-pointer"
            >
              Load Sample
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-[#64748B] hover:text-red-600 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Matrix
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CopyResultButton text={reportText} label="Copy Report" />
            <DownloadResultButton
              filename={`swot-analysis-${(companyName || 'business').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`}
              content={reportText}
              label="Download TXT"
            />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#14213D] dark:bg-[#D4A017] text-white dark:text-[#0B1220] text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print Matrix
            </button>
          </div>
        </div>
      </div>

      {/* 2x2 Matrix */}
      <div className="print-only-area space-y-4">
        <div className="hidden print:block pb-2 border-b border-slate-300">
          <h2 className="text-xl font-bold text-[#14213D]">{companyName || 'SWOT Analysis'}</h2>
          {period && <p className="text-sm text-[#64748B]">{period}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {QUADRANTS.map((q) => (
            <div
              key={q.key}
              className={`p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 border-t-4 ${q.accent} flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold text-[#14213D] dark:text-white">{q.title}</h3>
                  <span className="text-xs text-[#64748B] dark:text-slate-400">{q.subtitle}</span>
                </div>

                {swot[q.key].length === 0 ? (
                  <p className="text-xs text-[#64748B] dark:text-slate-500 py-4">
                    No factors added yet.
                  </p>
                ) : (
                  <ul className="space-y-2 mb-4">
                    {swot[q.key].map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] text-sm text-[#14213D] dark:text-slate-200"
                      >
                        <span className="leading-snug">{item}</span>
                        <button
                          type="button"
                          onClick={() => removeItem(q.key, idx)}
                          aria-label={`Remove ${item}`}
                          className="p-0.5 text-[#64748B] hover:text-red-600 shrink-0 no-print cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex gap-2 pt-2 no-print">
                <input
                  type="text"
                  value={drafts[q.key]}
                  onChange={(e) => setDrafts((prev) => ({ ...prev, [q.key]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addItem(q.key);
                    }
                  }}
                  placeholder={q.placeholder}
                  aria-label={`Add item to ${q.title}`}
                  className="flex-1 h-9 px-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-xs text-[#14213D] dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => addItem(q.key)}
                  className="inline-flex items-center gap-1 h-9 px-3 rounded-lg bg-[#14213D] dark:bg-[#D4A017] text-white dark:text-[#0B1220] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
