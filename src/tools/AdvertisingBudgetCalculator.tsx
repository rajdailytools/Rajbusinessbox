import React, { useMemo, useState } from 'react';
import {
  ActionButtons,
  CopyResultButton,
  CurrencySelector,
  NumberField,
  ResultMetricRow,
  ValidationBanner,
} from '../components/CalculatorPrimitives';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { formatCurrency, formatNumber, parseNumericInput } from '../utils/formatters';

interface Channel {
  name: string;
  share: string;
}

const DEFAULT_CHANNELS: Channel[] = [
  { name: 'Paid Search Ads', share: '40' },
  { name: 'Social Media Ads', share: '35' },
  { name: 'Display / Video Ads', share: '15' },
  { name: 'Partnerships / Influencers', share: '10' },
];

export const AdvertisingBudgetCalculator: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [totalBudget, setTotalBudget] = useState('5000');
  const [avgCpc, setAvgCpc] = useState('1.25');
  const [convRate, setConvRate] = useState('3.0');
  const [avgOrderValue, setAvgOrderValue] = useState('85');
  const [channels, setChannels] = useState<Channel[]>(DEFAULT_CHANNELS);
  const [error, setError] = useState<string | null>(null);

  const updateChannel = (index: number, share: string) => {
    setChannels((prev) => prev.map((ch, idx) => (idx === index ? { ...ch, share } : ch)));
  };

  const result = useMemo(() => {
    const budget = parseNumericInput(totalBudget);
    const cpc = parseNumericInput(avgCpc);
    const cr = parseNumericInput(convRate);
    const aov = parseNumericInput(avgOrderValue);
    const totalShare = channels.reduce((sum, ch) => sum + (parseNumericInput(ch.share) || 0), 0);
    if (!Number.isFinite(budget) || budget <= 0) return null;

    const rows = channels.map((ch) => {
      const pct = parseNumericInput(ch.share) || 0;
      const spend = budget * (pct / 100);
      return { name: ch.name, pct, spend };
    });

    const estClicks = Number.isFinite(cpc) && cpc > 0 ? budget / cpc : 0;
    const estConversions = Number.isFinite(cr) && cr >= 0 ? estClicks * (cr / 100) : 0;
    const impliedCpa = estConversions > 0 ? budget / estConversions : null;
    const estRevenue = Number.isFinite(aov) && aov > 0 ? estConversions * aov : null;

    return { budget, totalShare, rows, estClicks, estConversions, impliedCpa, estRevenue };
  }, [totalBudget, avgCpc, convRate, avgOrderValue, channels]);

  const handleCalculate = () => {
    const budget = parseNumericInput(totalBudget);
    if (!Number.isFinite(budget) || budget <= 0) {
      setError('Please enter a total advertising budget greater than zero.');
      return;
    }
    setError(null);
  };

  const handleReset = () => {
    setTotalBudget('5000');
    setAvgCpc('1.25');
    setConvRate('3.0');
    setAvgOrderValue('85');
    setChannels(DEFAULT_CHANNELS);
    setError(null);
  };

  const summary = result
    ? `Advertising Budget Plan (User-Entered Estimates)\nTotal Budget: ${formatCurrency(result.budget, currency)}\n${result.rows
        .map((r) => `- ${r.name}: ${r.pct}% (${formatCurrency(r.spend, currency)})`)
        .join('\n')}\nEstimated Clicks: ${Math.round(result.estClicks)}\nEstimated Conversions: ${result.estConversions.toFixed(1)}${result.impliedCpa !== null ? `\nImplied CPA: ${formatCurrency(result.impliedCpa, currency)}` : ''}`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <CurrencySelector value={currency} onChange={setCurrency} id="ab-currency" />
        <NumberField id="ab-total" label="Total Monthly Ad Budget" value={totalBudget} onChange={setTotalBudget} placeholder="5000" />
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="ab-cpc" label="Your Assumed Avg CPC" value={avgCpc} onChange={setAvgCpc} placeholder="1.25" />
          <NumberField id="ab-cr" label="Assumed Conversion Rate" value={convRate} onChange={setConvRate} suffix="%" placeholder="3.0" />
        </div>
        <NumberField id="ab-aov" label="Avg Order / Deal Value (Optional)" value={avgOrderValue} onChange={setAvgOrderValue} placeholder="85" />

        <div className="pt-2 border-t border-[#E9D5FF]/70 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#172554] dark:text-white">Channel Allocation Split (%)</span>
            <span className={`font-numeric ${result && Math.abs(result.totalShare - 100) < 0.01 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              Total: {result ? result.totalShare.toFixed(0) : 0}%
            </span>
          </div>
          {channels.map((ch, idx) => (
            <div key={ch.name} className="flex items-center justify-between gap-3">
              <label htmlFor={`ab-ch-${idx}`} className="text-xs text-[#64748B] dark:text-slate-300 flex-1">
                {ch.name}
              </label>
              <input
                id={`ab-ch-${idx}`}
                type="number"
                min="0"
                max="100"
                value={ch.share}
                onChange={(e) => updateChannel(idx, e.target.value)}
                className="w-20 h-9 px-2.5 rounded-lg bg-[#FAF8FF] dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700 text-right text-xs font-numeric text-[#172554] dark:text-white"
              />
            </div>
          ))}
        </div>

        <ValidationBanner message={error} />
        <ActionButtons onCalculate={handleCalculate} onReset={handleReset} calculateLabel="Update Budget Plan" />
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <div>
            <h2 className="text-base font-bold text-[#172554] dark:text-white">Channel Breakdown &amp; Funnel Estimate</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Illustrative estimate calculated purely from your entered CPC &amp; conversion assumptions.
            </p>
          </div>
          {summary && <CopyResultButton text={summary} />}
        </div>

        {result ? (
          <>
            {Math.abs(result.totalShare - 100) >= 0.01 && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-medium text-amber-800 dark:text-amber-300">
                Channel allocations currently sum to {result.totalShare.toFixed(1)}%. Adjust percentages to total 100%.
              </div>
            )}

            <div className="space-y-3">
              {result.rows.map((r) => (
                <div key={r.name}>
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                    <span className="font-semibold text-[#172554] dark:text-white">{r.name}</span>
                    <span className="font-numeric text-[#7E22CE] dark:text-purple-300">
                      {r.pct.toFixed(0)}% &middot; {formatCurrency(r.spend, currency)}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F3E8FF] dark:bg-[#0B0E1D] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#9333EA] to-[#EC4899]"
                      style={{ width: `${Math.min(100, Math.max(0, r.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60 pt-2">
              <ResultMetricRow label="Estimated Clicks" value={formatNumber(Math.round(result.estClicks), 0)} emphasis="primary" />
              <ResultMetricRow label="Estimated Conversions" value={formatNumber(result.estConversions, 1)} emphasis="positive" />
              {result.impliedCpa !== null && (
                <ResultMetricRow label="Implied Cost per Conversion (CPA)" value={formatCurrency(result.impliedCpa, currency)} />
              )}
              {result.estRevenue !== null && (
                <ResultMetricRow
                  label="Illustrative Estimated Revenue"
                  value={formatCurrency(result.estRevenue, currency)}
                  sublabel="Not guaranteed; reflects entered AOV × estimated conversions"
                />
              )}
            </div>
          </>
        ) : (
          <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
            Enter a positive advertising budget to calculate channel allocation.
          </p>
        )}
      </div>
    </div>
  );
};
