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
import { formatCurrency, formatPercent, parseNumericInput } from '../utils/formatters';

type Mode = 'forecast' | 'compare';

export const RevenueGrowthCalculator: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [mode, setMode] = useState<Mode>('forecast');

  // Forecast inputs
  const [baseRevenue, setBaseRevenue] = useState('100000');
  const [growthRate, setGrowthRate] = useState('15');
  const [periods, setPeriods] = useState('5');
  const [periodUnit, setPeriodUnit] = useState<'Year' | 'Quarter' | 'Month'>('Year');

  // Compare inputs
  const [priorRevenue, setPriorRevenue] = useState('85000');
  const [currentRevenue, setCurrentRevenue] = useState('112200');

  const [error, setError] = useState<string | null>(null);

  const forecast = useMemo(() => {
    const base = parseNumericInput(baseRevenue);
    const rate = parseNumericInput(growthRate);
    const n = Math.min(12, Math.max(1, Math.round(parseNumericInput(periods) || 0)));
    if (!Number.isFinite(base) || base <= 0 || !Number.isFinite(rate)) return null;

    const rows: { period: number; start: number; growthAmt: number; end: number; cumPct: number }[] = [];
    let running = base;
    for (let i = 1; i <= n; i += 1) {
      const growthAmt = running * (rate / 100);
      const end = running + growthAmt;
      const cumPct = ((end - base) / base) * 100;
      rows.push({ period: i, start: running, growthAmt, end, cumPct });
      running = end;
    }
    return {
      base,
      finalRevenue: running,
      totalChange: running - base,
      totalGrowthPct: ((running - base) / base) * 100,
      rows,
    };
  }, [baseRevenue, growthRate, periods]);

  const comparison = useMemo(() => {
    const prior = parseNumericInput(priorRevenue);
    const curr = parseNumericInput(currentRevenue);
    if (!Number.isFinite(prior) || prior <= 0 || !Number.isFinite(curr) || curr < 0) return null;
    const diff = curr - prior;
    const pct = (diff / prior) * 100;
    const multiple = curr / prior;
    return { prior, curr, diff, pct, multiple };
  }, [priorRevenue, currentRevenue]);

  const handleCalculate = () => {
    if (mode === 'forecast') {
      const base = parseNumericInput(baseRevenue);
      const rate = parseNumericInput(growthRate);
      if (!Number.isFinite(base) || base <= 0) {
        setError('Please enter a starting baseline revenue greater than zero.');
        return;
      }
      if (!Number.isFinite(rate)) {
        setError('Please enter a valid growth rate percentage.');
        return;
      }
    } else {
      const prior = parseNumericInput(priorRevenue);
      const curr = parseNumericInput(currentRevenue);
      if (!Number.isFinite(prior) || prior <= 0) {
        setError('Prior period revenue must be greater than zero.');
        return;
      }
      if (!Number.isFinite(curr) || curr < 0) {
        setError('Current period revenue must be zero or greater.');
        return;
      }
    }
    setError(null);
  };

  const handleReset = () => {
    setBaseRevenue('100000');
    setGrowthRate('15');
    setPeriods('5');
    setPriorRevenue('85000');
    setCurrentRevenue('112200');
    setError(null);
  };

  const copySummary =
    mode === 'forecast' && forecast
      ? `Revenue Growth Forecast (${periodUnit}s)\nStarting Revenue: ${formatCurrency(forecast.base, currency)}\nGrowth Rate: ${growthRate}% per ${periodUnit.toLowerCase()}\nProjected Final Revenue: ${formatCurrency(forecast.finalRevenue, currency)}\nCumulative Growth: ${formatPercent(forecast.totalGrowthPct)}\nTotal Added Revenue: ${formatCurrency(forecast.totalChange, currency)}`
      : comparison
      ? `Revenue Period Comparison\nPrior Revenue: ${formatCurrency(comparison.prior, currency)}\nCurrent Revenue: ${formatCurrency(comparison.curr, currency)}\nNet Change: ${formatCurrency(comparison.diff, currency)}\nGrowth Rate: ${formatPercent(comparison.pct)}\nMultiple: ${comparison.multiple.toFixed(2)}x`
      : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F3E8FF] dark:bg-[#0B0E1D]">
          <button
            type="button"
            onClick={() => { setMode('forecast'); setError(null); }}
            className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'forecast'
                ? 'bg-white dark:bg-[#9333EA] text-[#172554] dark:text-white shadow-sm'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            Project Growth
          </button>
          <button
            type="button"
            onClick={() => { setMode('compare'); setError(null); }}
            className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'compare'
                ? 'bg-white dark:bg-[#9333EA] text-[#172554] dark:text-white shadow-sm'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            Compare Periods
          </button>
        </div>

        <CurrencySelector value={currency} onChange={setCurrency} id="rg-currency" />

        {mode === 'forecast' ? (
          <>
            <NumberField
              id="rg-base"
              label="Starting Revenue"
              value={baseRevenue}
              onChange={setBaseRevenue}
              placeholder="100000"
            />
            <NumberField
              id="rg-rate"
              label={`Growth Rate per ${periodUnit}`}
              value={growthRate}
              onChange={setGrowthRate}
              suffix="%"
              min="-90"
              placeholder="15"
              helperText="Enter negative value to model revenue contraction."
            />
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                id="rg-periods"
                label="Periods (1–12)"
                value={periods}
                onChange={setPeriods}
                min="1"
                step="1"
                placeholder="5"
              />
              <div>
                <label htmlFor="rg-unit" className="block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5">
                  Interval
                </label>
                <select
                  id="rg-unit"
                  value={periodUnit}
                  onChange={(e) => setPeriodUnit(e.target.value as 'Year' | 'Quarter' | 'Month')}
                  className="w-full h-11 px-3 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm font-medium text-[#172554] dark:text-white"
                >
                  <option>Year</option>
                  <option>Quarter</option>
                  <option>Month</option>
                </select>
              </div>
            </div>
          </>
        ) : (
          <>
            <NumberField
              id="rg-prior"
              label="Prior Period Revenue"
              value={priorRevenue}
              onChange={setPriorRevenue}
              placeholder="85000"
            />
            <NumberField
              id="rg-curr"
              label="Current Period Revenue"
              value={currentRevenue}
              onChange={setCurrentRevenue}
              placeholder="112200"
            />
          </>
        )}

        <ValidationBanner message={error} />
        <ActionButtons onCalculate={handleCalculate} onReset={handleReset} calculateLabel="Calculate Growth" />
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <div>
            <h2 className="text-base font-bold text-[#172554] dark:text-white">
              {mode === 'forecast' ? 'Projected Revenue Results (Estimate)' : 'Period-over-Period Result'}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {mode === 'forecast'
                ? 'Compounded projection assuming constant user-entered growth.'
                : 'Exact relative change between prior and current periods.'}
            </p>
          </div>
          {copySummary && <CopyResultButton text={copySummary} />}
        </div>

        {mode === 'forecast' && forecast ? (
          <>
            <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60">
              <ResultMetricRow
                label={`Projected Final Revenue (${periodUnit} ${forecast.rows.length})`}
                value={formatCurrency(forecast.finalRevenue, currency)}
                emphasis="primary"
              />
              <ResultMetricRow
                label="Cumulative Growth"
                value={formatPercent(forecast.totalGrowthPct)}
                emphasis={forecast.totalGrowthPct >= 0 ? 'positive' : 'negative'}
              />
              <ResultMetricRow
                label="Net Change from Baseline"
                value={`${forecast.totalChange >= 0 ? '+' : ''}${formatCurrency(forecast.totalChange, currency)}`}
                emphasis={forecast.totalChange >= 0 ? 'positive' : 'negative'}
              />
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#E9D5FF] dark:border-slate-700">
              <table className="w-full text-xs sm:text-sm">
                <thead className="bg-[#F3E8FF]/70 dark:bg-[#0B0E1D] text-[#172554] dark:text-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 text-left font-semibold">{periodUnit}</th>
                    <th className="py-2.5 px-3 text-right font-semibold">Starting</th>
                    <th className="py-2.5 px-3 text-right font-semibold">Change</th>
                    <th className="py-2.5 px-3 text-right font-semibold">Ending</th>
                    <th className="py-2.5 px-3 text-right font-semibold">Cumulative</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9D5FF]/50 dark:divide-slate-700/50 font-numeric">
                  {forecast.rows.map((r) => (
                    <tr key={r.period}>
                      <td className="py-2 px-3 text-[#172554] dark:text-white font-semibold">{periodUnit} {r.period}</td>
                      <td className="py-2 px-3 text-right text-[#64748B] dark:text-slate-300">{formatCurrency(r.start, currency)}</td>
                      <td className={`py-2 px-3 text-right ${r.growthAmt >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                        {r.growthAmt >= 0 ? '+' : ''}{formatCurrency(r.growthAmt, currency)}
                      </td>
                      <td className="py-2 px-3 text-right font-semibold text-[#172554] dark:text-white">{formatCurrency(r.end, currency)}</td>
                      <td className="py-2 px-3 text-right text-[#7E22CE] dark:text-purple-300">{formatPercent(r.cumPct)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : mode === 'compare' && comparison ? (
          <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60">
            <ResultMetricRow
              label="Revenue Growth Rate"
              value={`${comparison.pct >= 0 ? '+' : ''}${formatPercent(comparison.pct)}`}
              emphasis={comparison.pct >= 0 ? 'positive' : 'negative'}
            />
            <ResultMetricRow
              label="Net Revenue Variance"
              value={`${comparison.diff >= 0 ? '+' : ''}${formatCurrency(comparison.diff, currency)}`}
              emphasis={comparison.diff >= 0 ? 'positive' : 'negative'}
            />
            <ResultMetricRow label="Revenue Multiple" value={`${comparison.multiple.toFixed(2)}x`} emphasis="primary" />
            <ResultMetricRow label="Prior Period Revenue" value={formatCurrency(comparison.prior, currency)} />
            <ResultMetricRow label="Current Period Revenue" value={formatCurrency(comparison.curr, currency)} />
          </div>
        ) : (
          <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
            Enter valid positive revenue inputs to view calculations.
          </p>
        )}
      </div>
    </div>
  );
};
