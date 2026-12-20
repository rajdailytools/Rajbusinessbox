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

export const SalesGrowthCalculator: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [priorSales, setPriorSales] = useState('80000');
  const [currentSales, setCurrentSales] = useState('104000');
  const [periods, setPeriods] = useState('1');
  const [label, setLabel] = useState<'Year' | 'Quarter' | 'Month'>('Quarter');
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    const start = parseNumericInput(priorSales);
    const end = parseNumericInput(currentSales);
    const n = Math.max(1, parseNumericInput(periods) || 1);
    if (!Number.isFinite(start) || start <= 0 || !Number.isFinite(end) || end < 0) return null;

    const variance = end - start;
    const growthPct = (variance / start) * 100;
    const multiple = end / start;
    const cagr = (Math.pow(end / start, 1 / n) - 1) * 100;
    const avgAddedPerPeriod = variance / n;

    return { start, end, variance, growthPct, multiple, cagr, n, avgAddedPerPeriod };
  }, [priorSales, currentSales, periods]);

  const handleCalculate = () => {
    const start = parseNumericInput(priorSales);
    const end = parseNumericInput(currentSales);
    if (!Number.isFinite(start) || start <= 0) {
      setError('Prior period sales must be greater than zero.');
      return;
    }
    if (!Number.isFinite(end) || end < 0) {
      setError('Current period sales must be zero or greater.');
      return;
    }
    setError(null);
  };

  const handleReset = () => {
    setPriorSales('80000');
    setCurrentSales('104000');
    setPeriods('1');
    setError(null);
  };

  const summaryText = result
    ? `Sales Growth Analysis (${label})\nPrior Sales: ${formatCurrency(result.start, currency)}\nCurrent Sales: ${formatCurrency(result.end, currency)}\nVariance: ${formatCurrency(result.variance, currency)}\nTotal Growth Rate: ${formatPercent(result.growthPct)}\nPer-${label} Compounded Growth: ${formatPercent(result.cagr)}\nMultiple: ${result.multiple.toFixed(2)}x`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <CurrencySelector value={currency} onChange={setCurrency} id="sg-currency" />
        <NumberField id="sg-prior" label="Prior Period Sales" value={priorSales} onChange={setPriorSales} placeholder="80000" />
        <NumberField id="sg-curr" label="Current Period Sales" value={currentSales} onChange={setCurrentSales} placeholder="104000" />
        <div className="grid grid-cols-2 gap-3">
          <NumberField
            id="sg-n"
            label="Elapsed Periods"
            value={periods}
            onChange={setPeriods}
            min="1"
            step="1"
            placeholder="1"
            helperText="Set >1 to compute CAGR."
          />
          <div>
            <label htmlFor="sg-label" className="block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5">
              Period Label
            </label>
            <select
              id="sg-label"
              value={label}
              onChange={(e) => setLabel(e.target.value as 'Year' | 'Quarter' | 'Month')}
              className="w-full h-11 px-3 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm font-medium text-[#172554] dark:text-white"
            >
              <option>Month</option>
              <option>Quarter</option>
              <option>Year</option>
            </select>
          </div>
        </div>
        <ValidationBanner message={error} />
        <ActionButtons onCalculate={handleCalculate} onReset={handleReset} calculateLabel="Calculate Sales Growth" />
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <h2 className="text-base font-bold text-[#172554] dark:text-white">Sales Growth Metrics</h2>
          {summaryText && <CopyResultButton text={summaryText} />}
        </div>

        {result ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-[#F3E8FF]/60 dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Total Sales Growth</div>
                <div className={`mt-1 font-numeric text-2xl font-extrabold ${result.growthPct >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                  {result.growthPct >= 0 ? '+' : ''}{formatPercent(result.growthPct)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#E0F2FE]/60 dark:bg-[#0B0E1D] border border-sky-200/80 dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Net Variance</div>
                <div className="mt-1 font-numeric text-2xl font-extrabold text-[#172554] dark:text-white">
                  {result.variance >= 0 ? '+' : ''}{formatCurrency(result.variance, currency)}
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60">
              <ResultMetricRow label="Sales Multiple" value={`${result.multiple.toFixed(2)}x`} emphasis="primary" />
              <ResultMetricRow
                label={`Compounded Growth per ${label} (${result.n > 1 ? 'CAGR / CMGR' : 'Single Period'})`}
                value={`${result.cagr >= 0 ? '+' : ''}${formatPercent(result.cagr)}`}
                emphasis={result.cagr >= 0 ? 'positive' : 'negative'}
              />
              <ResultMetricRow
                label={`Average Change per ${label}`}
                value={`${result.avgAddedPerPeriod >= 0 ? '+' : ''}${formatCurrency(result.avgAddedPerPeriod, currency)}`}
              />
              <ResultMetricRow label="Prior Period Sales" value={formatCurrency(result.start, currency)} />
              <ResultMetricRow label="Current Period Sales" value={formatCurrency(result.end, currency)} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
            Enter a prior sales amount greater than zero to view results.
          </p>
        )}
      </div>
    </div>
  );
};
