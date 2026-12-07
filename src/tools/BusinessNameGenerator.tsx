import React, { useState } from 'react';
import { Check, Copy, Download, RefreshCw, RotateCcw, Star } from 'lucide-react';
import { ValidationBanner } from '../components/CalculatorPrimitives';
import { copyToClipboard, downloadTextFile } from '../utils/formatters';

type IndustryKey =
  | 'general'
  | 'finance'
  | 'ecommerce'
  | 'tech'
  | 'agency'
  | 'retail'
  | 'logistics';

type StyleKey = 'all' | 'modern' | 'corporate' | 'short' | 'classic';

interface GeneratedName {
  name: string;
  style: Exclude<StyleKey, 'all'>;
  domainPreview: string;
}

const INDUSTRY_WORDS: Record<IndustryKey, { suffixes: string[]; descriptors: string[]; prefixes: string[] }> = {
  general: {
    suffixes: ['Works', 'Co', 'Group', 'Ventures', 'Partners', 'Bridge', 'Edge', 'Labs'],
    descriptors: ['Solutions', 'Enterprises', 'Collective', 'Advisory', 'Holdings'],
    prefixes: ['Prime', 'Clear', 'True', 'North', 'Apex', 'Core'],
  },
  finance: {
    suffixes: ['Capital', 'Ledger', 'Advisory', 'Financial', 'Wealth', 'Metrics', 'Trust'],
    descriptors: ['Partners', 'Associates', 'Group', 'Analytics', 'Consultants'],
    prefixes: ['Summit', 'Vanguard', 'Meridian', 'Crest', 'Sterling', 'Harbor'],
  },
  ecommerce: {
    suffixes: ['Cart', 'Supply', 'Market', 'Goods', 'Direct', 'Mart', 'Store', 'Trade'],
    descriptors: ['Commerce', 'Retail', 'Merchants', 'Outlet', 'Collective'],
    prefixes: ['Swift', 'Urban', 'Bright', 'Select', 'Fresh', 'Nova'],
  },
  tech: {
    suffixes: ['Stack', 'Cloud', 'Systems', 'Flow', 'Grid', 'Sync', 'Logic', 'HQ'],
    descriptors: ['Technologies', 'Software', 'Digital', 'Labs', 'Platform'],
    prefixes: ['Vector', 'Pulse', 'Data', 'Metric', 'Scale', 'Apex'],
  },
  agency: {
    suffixes: ['Studio', 'Craft', 'Media', 'Brand', 'House', 'Foundry', 'Agency'],
    descriptors: ['Creative', 'Consulting', 'Strategy', 'Interactive', 'Communications'],
    prefixes: ['Bold', 'Canvas', 'Signal', 'North', 'Civic', 'Studio'],
  },
  retail: {
    suffixes: ['Emporium', 'House', 'Corner', 'Shop', 'Bazaar', 'Depot', 'Supply'],
    descriptors: ['Trading', 'Merchants', 'Essentials', 'Mart', 'Collection'],
    prefixes: ['Royal', 'City', 'Crown', 'Grand', 'Daily', 'Metro'],
  },
  logistics: {
    suffixes: ['Freight', 'Transit', 'Express', 'Link', 'Route', 'Cargo', 'Line'],
    descriptors: ['Logistics', 'Distribution', 'Supply Chain', 'Fulfillment', 'Carriers'],
    prefixes: ['Rapid', 'Atlas', 'Global', 'Direct', 'Axis', 'Port'],
  },
};

const MODERN_TAILS = ['ly', 'ify', 'io', 'ix', 'ora', 'hub', 'box'];

function cleanWord(input: string): string {
  const cleaned = input.replace(/[^a-zA-Z0-9\s]/g, '').trim();
  if (!cleaned) return '';
  return cleaned
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
}

function buildNames(keywordRaw: string, industry: IndustryKey, style: StyleKey, seedOffset: number): GeneratedName[] {
  const base = cleanWord(keywordRaw) || 'Apex';
  const lex = INDUSTRY_WORDS[industry];
  const candidates: GeneratedName[] = [];
  const seen = new Set<string>();

  const pushUnique = (name: string, nameStyle: Exclude<StyleKey, 'all'>) => {
    const key = name.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    const domain = `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
    candidates.push({ name, style: nameStyle, domainPreview: domain });
  };

  // Corporate combinations
  lex.descriptors.forEach((desc, idx) => {
    const rot = (idx + seedOffset) % lex.descriptors.length;
    pushUnique(`${base} ${lex.descriptors[rot]}`, 'corporate');
  });
  lex.prefixes.slice(0, 4).forEach((pref, idx) => {
    const suf = lex.suffixes[(idx + seedOffset) % lex.suffixes.length];
    pushUnique(`${pref} ${base} ${suf}`, 'corporate');
  });

  // Modern compound combinations
  lex.suffixes.forEach((suf, idx) => {
    const rot = (idx + seedOffset) % lex.suffixes.length;
    pushUnique(`${base}${lex.suffixes[rot]}`, 'modern');
  });
  lex.prefixes.forEach((pref, idx) => {
    const rot = (idx + seedOffset) % lex.prefixes.length;
    pushUnique(`${lex.prefixes[rot]}${base}`, 'modern');
  });

  // Short & punchy
  MODERN_TAILS.forEach((tail, idx) => {
    const rot = (idx + seedOffset) % MODERN_TAILS.length;
    const stem = base.length > 7 ? base.slice(0, 6) : base;
    pushUnique(`${stem}${MODERN_TAILS[rot]}`, 'short');
  });

  // Classic / descriptive
  pushUnique(`${base} & Co.`, 'classic');
  pushUnique(`The ${base} Group`, 'classic');
  pushUnique(`${base} Global`, 'classic');
  pushUnique(`${base} International`, 'classic');
  pushUnique(`${base} Trading Co.`, 'classic');

  const filtered = style === 'all' ? candidates : candidates.filter((c) => c.style === style);
  return filtered.slice(0, 24);
}

export const BusinessNameGenerator: React.FC = () => {
  const [keyword, setKeyword] = useState('Apex');
  const [industry, setIndustry] = useState<IndustryKey>('general');
  const [style, setStyle] = useState<StyleKey>('all');
  const [seed, setSeed] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<GeneratedName[]>(() => buildNames('Apex', 'general', 'all', 0));
  const [savedNames, setSavedNames] = useState<string[]>([]);
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const handleGenerate = (e?: React.FormEvent, nextSeed?: number) => {
    e?.preventDefault();
    if (!keyword.trim()) {
      setError('Enter a seed keyword (e.g., Apex, Summit, Horizon, Craft) to generate business names.');
      return;
    }
    setError(null);
    const s = nextSeed ?? seed;
    setResults(buildNames(keyword, industry, style, s));
  };

  const handleShuffle = () => {
    const next = seed + 1;
    setSeed(next);
    handleGenerate(undefined, next);
  };

  const handleReset = () => {
    setKeyword('Apex');
    setIndustry('general');
    setStyle('all');
    setSeed(0);
    setError(null);
    setResults(buildNames('Apex', 'general', 'all', 0));
  };

  const toggleSave = (name: string) => {
    setSavedNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const handleCopyOne = async (name: string) => {
    const ok = await copyToClipboard(name);
    if (ok) {
      setCopiedName(name);
      setTimeout(() => setCopiedName(null), 1500);
    }
  };

  const handleExportShortlist = () => {
    const list = savedNames.length > 0 ? savedNames : results.map((r) => r.name);
    const content = `RajBusinessBox — Business Name Shortlist\nKeyword: ${keyword}\nIndustry: ${industry}\n\n${list
      .map((n, i) => `${i + 1}. ${n}`)
      .join('\n')}`;
    downloadTextFile('business-name-ideas.txt', content);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => handleGenerate(e)}
        className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <label htmlFor="bn-keyword" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Core Business Keyword
            </label>
            <input
              id="bn-keyword"
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g., Apex, Horizon, Metro, Craft"
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="bn-industry" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Industry Focus
            </label>
            <select
              id="bn-industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value as IndustryKey)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="general">General Business &amp; Consulting</option>
              <option value="finance">Finance &amp; Advisory</option>
              <option value="ecommerce">E-Commerce &amp; Online Store</option>
              <option value="tech">Software &amp; SaaS</option>
              <option value="agency">Marketing &amp; Creative Agency</option>
              <option value="retail">Retail &amp; Local Shop</option>
              <option value="logistics">Logistics &amp; Supply Chain</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="bn-style" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Naming Style
            </label>
            <select
              id="bn-style"
              value={style}
              onChange={(e) => setStyle(e.target.value as StyleKey)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all">All Styles</option>
              <option value="modern">Modern Compound</option>
              <option value="corporate">Corporate &amp; Executive</option>
              <option value="short">Short &amp; Brandable</option>
              <option value="classic">Classic &amp; Descriptive</option>
            </select>
          </div>
        </div>

        <ValidationBanner message={error} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Generate Names</span>
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#101827] text-sm font-semibold text-[#172033] dark:text-slate-200 hover:bg-[#F5F8FF] dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              <span>More Variations</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#101827] text-sm font-semibold text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportShortlist}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-[#F5F8FF] dark:bg-[#101827] text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:border-[#1D4ED8] cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {savedNames.length > 0
                ? `Export Shortlist (${savedNames.length})`
                : 'Export All Results (.txt)'}
            </span>
          </button>
        </div>
      </form>

      {/* Shortlist Bar */}
      {savedNames.length > 0 && (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
          <div className="flex items-center justify-between gap-4 mb-3">
            <h3 className="text-sm font-bold text-[#172033] dark:text-white">
              Saved Shortlist ({savedNames.length})
            </h3>
            <button
              type="button"
              onClick={() => setSavedNames([])}
              className="text-xs font-semibold text-[#68758A] hover:text-red-600 cursor-pointer"
            >
              Clear Shortlist
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {savedNames.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => handleCopyOne(name)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-white hover:border-[#1D4ED8] cursor-pointer"
              >
                <span>{name}</span>
                <Copy className="w-3 h-3 text-[#68758A]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Generated Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((item) => {
          const isSaved = savedNames.includes(item.name);
          const isCopied = copiedName === item.name;
          return (
            <div
              key={item.name}
              className="p-5 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-[#172033] dark:text-white">{item.name}</h3>
                  <button
                    type="button"
                    onClick={() => toggleSave(item.name)}
                    aria-label={isSaved ? `Remove ${item.name} from shortlist` : `Save ${item.name} to shortlist`}
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      isSaved
                        ? 'text-[#F59E0B] bg-[#F59E0B]/10'
                        : 'text-[#68758A] hover:text-[#F59E0B] hover:bg-[#F5F8FF] dark:hover:bg-[#101827]'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <p className="mt-1 font-numeric text-xs text-[#68758A] dark:text-slate-400">
                  {item.domainPreview} &middot; {item.style}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#E3EAF4]/70 dark:border-slate-700/60">
                <span className="text-xs text-[#68758A] dark:text-slate-400">Verify trademark before use</span>
                <button
                  type="button"
                  onClick={() => handleCopyOne(item.name)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline cursor-pointer"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
