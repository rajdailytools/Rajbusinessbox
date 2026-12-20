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

export const MarketingRoiCalculator: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [revenue, setRevenue] = useState('20000');
  const [grossMargin, setGrossMargin] = useState('60');
  const [spend, setSpend] = useState('4000');
  const [conversions, setConversions] = useState('160');
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    const rev = parseNumericInput(revenue);
    const gm = parseNumericInput(grossMargin);
    const cost = parseNumericInput(spend);
    const conv = parseNumericInput(conversions);
    if (!Number.isFinite(rev) || rev < 0 || !Number.isFinite(cost) || cost <= 0 || !Number.isFinite(gm) || gm <= 0 || gm > 100) {
      return null;
    }

    const grossProfit = rev * (gm / 100);
    const netReturn = grossProfit - cost;
    const romi = (netReturn / cost) * 100;
    const roas = rev / cost;
    const breakEvenRoas = 100 / gm;
    const costPerConversion = Number.isFinite(conv) && conv > 0 ? cost / conv : null;
    const revenuePerConversion = Number.isFinite(conv) && conv > 0 ? rev / conv : null;

    return { grossProfit, netReturn, romi, roas, breakEvenRoas, costPerConversion, revenuePerConversion };
  }, [revenue, grossMargin, spend, conversions]);

  const handleCalculate = () => {
    const cost = parseNumericInput(spend);
    const gm = parseNumericInput(grossMargin);
    if (!Number.isFinite(cost) || cost <= 0) {
      setError('Total marketing cost must be greater than zero.');
      return;
    }
    if (!Number.isFinite(gm) || gm <= 0 || gm > 100) {
      setError('Gross margin percentage must be between 1% and 100%.');
      return;
    }
    setError(null);
  };

  const handleReset = () => {
    setRevenue('20000');
    setGrossMargin('60');
    setSpend('4000');
    setConversions('160');
    setError(null);
  };

  const summary = result
    ? `Marketing ROI (ROMI) Summary\nROAS: ${result.roas.toFixed(2)}x (Break-Even: ${result.breakEvenRoas.toFixed(2)}x)\nAttributed Gross Profit: ${formatCurrency(result.grossProfit, currency)}\nNet Marketing Return: ${formatCurrency(result.netReturn, currency)}\nProfit-Adjusted ROMI: ${formatPercent(result.romi)}${result.costPerConversion !== null ? `\nCost per Conversion: ${formatCurrency(result.costPerConversion, currency)}` : ''}`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <CurrencySelector value={currency} onChange={setCurrency} id="mroi-currency" />
        <NumberField id="mroi-rev" label="Attributed Campaign Revenue" value={revenue} onChange={setRevenue} placeholder="20000" />
        <NumberField
          id="mroi-gm"
          label="Product / Service Gross Margin"
          value={grossMargin}
          onChange={setGrossMargin}
          suffix="%"
          placeholder="60"
          helperText="Use 100% if measuring pure revenue minus ad cost."
        />
        <NumberField id="mroi-spend" label="Total Marketing Cost (Spend + Fees)" value={spend} onChange={setSpend} placeholder="4000" />
        <NumberField id="mroi-conv" label="Total Conversions / Orders (Optional)" value={conversions} onChange={setConversions} step="1" placeholder="160" />
        <ValidationBanner message={error} />
        <ActionButtons onCalculate={handleCalculate} onReset={handleReset} calculateLabel="Calculate ROMI" />
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <h2 className="text-base font-bold text-[#172554] dark:text-white">Campaign Performance Summary</h2>
          {summary && <CopyResultButton text={summary} />}
        </div>

        {result ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-[#FCE7F3]/60 dark:bg-[#0B0E1D] border border-pink-200 dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Profit-Adjusted ROMI</div>
                <div className={`mt-1 font-numeric text-2xl font-extrabold ${result.romi >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                  {formatPercent(result.romi)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F3E8FF]/60 dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Return on Ad Spend (ROAS)</div>
                <div className="mt-1 font-numeric text-2xl font-extrabold text-[#7E22CE] dark:text-purple-300">
                  {result.roas.toFixed(2)}x
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60">
              <ResultMetricRow
                label="Net Profit After Marketing Cost"
                value={formatCurrency(result.netReturn, currency)}
                emphasis={result.netReturn >= 0 ? 'positive' : 'negative'}
              />
              <ResultMetricRow label="Attributed Gross Profit" value={formatCurrency(result.grossProfit, currency)} emphasis="primary" />
              <ResultMetricRow
                label="Break-Even ROAS"
                value={`${result.breakEvenRoas.toFixed(2)}x`}
                sublabel="Minimum ROAS required to cover COGS + ad cost"
              />
              {result.costPerConversion !== null && (
                <ResultMetricRow label="Cost per Conversion (CPA)" value={formatCurrency(result.costPerConversion, currency)} />
              )}
              {result.revenuePerConversion !== null && (
                <ResultMetricRow label="Revenue per Conversion" value={formatCurrency(result.revenuePerConversion, currency)} />
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
            Enter a positive marketing cost and gross margin between 1% and 100%.
          </p>
        )}
      </div>
    </div>
  );
};
