import React, { useState } from 'react';
import {
  ActionButtons,
  CopyResultButton,
  CurrencySelector,
  NumberField,
  ResultMetricRow,
  ValidationBanner,
} from '../components/CalculatorPrimitives';
import {
  formatCurrency,
  formatPercent,
  getCurrencyByCode,
  parseNumericInput,
  roundTo,
} from '../utils/formatters';

interface MarginResult {
  cost: number;
  revenue: number;
  grossProfit: number;
  marginPercent: number;
  markupPercent: number;
  costRatioPercent: number;
}

function computeMargin(cost: number, revenue: number): MarginResult {
  const grossProfit = roundTo(revenue - cost, 4);
  const marginPercent = revenue > 0 ? roundTo((grossProfit / revenue) * 100, 2) : 0;
  const markupPercent = cost > 0 ? roundTo((grossProfit / cost) * 100, 2) : 0;
  const costRatioPercent = revenue > 0 ? roundTo((cost / revenue) * 100, 2) : 0;
  return { cost, revenue, grossProfit, marginPercent, markupPercent, costRatioPercent };
}

export const ProfitMarginCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [costInput, setCostInput] = useState('60');
  const [revenueInput, setRevenueInput] = useState('100');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MarginResult>(() => computeMargin(60, 100));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const cost = parseNumericInput(costInput);
    const revenue = parseNumericInput(revenueInput);

    if (Number.isNaN(cost) || Number.isNaN(revenue)) {
      setError('Please enter valid numeric values for both Cost Price and Selling Price.');
      return;
    }
    if (cost < 0 || revenue <= 0) {
      setError('Cost Price cannot be negative, and Selling Price must be greater than zero.');
      return;
    }
    setError(null);
    setResult(computeMargin(cost, revenue));
  };

  const handleReset = () => {
    setCostInput('60');
    setRevenueInput('100');
    setError(null);
    setResult(computeMargin(60, 100));
  };

  const copySummary = `Profit Margin Calculation (RajBusinessBox)
Cost Price: ${formatCurrency(result.cost, currency)}
Selling Price: ${formatCurrency(result.revenue, currency)}
Gross Profit: ${formatCurrency(result.grossProfit, currency)}
Gross Profit Margin: ${formatPercent(result.marginPercent)}
Markup Percentage: ${formatPercent(result.markupPercent)}`;

  const profitShareWidth = Math.max(0, Math.min(100, result.marginPercent));
  const costShareWidth = Math.max(0, Math.min(100, result.costRatioPercent));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-white">Enter Pricing Figures</h2>
          <span className="text-xs text-[#68758A] dark:text-slate-400">Decimals supported</span>
        </div>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <NumberField
          id="pm-cost"
          label="Cost Price (COGS)"
          value={costInput}
          onChange={setCostInput}
          prefix={symbol}
          placeholder="60.00"
          helperText="Direct manufacturing, wholesale, or acquisition cost."
        />

        <NumberField
          id="pm-revenue"
          label="Selling Price (Revenue)"
          value={revenueInput}
          onChange={setRevenueInput}
          prefix={symbol}
          placeholder="100.00"
          helperText="Final unit or total selling price before sales tax."
        />

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Margin" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Margin Breakdown</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Gross profit, revenue share, and markup comparison
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Gross Profit Margin</div>
            <div
              className={`mt-1.5 text-3xl font-numeric font-bold ${
                result.marginPercent >= 0
                  ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatPercent(result.marginPercent)}
            </div>
            <div className="mt-1 text-xs text-[#68758A] dark:text-slate-400">
              {result.grossProfit >= 0 ? 'Profitable unit economics' : 'Selling below cost'}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Gross Profit</div>
            <div
              className={`mt-1.5 text-3xl font-numeric font-bold ${
                result.grossProfit >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatCurrency(result.grossProfit, currency)}
            </div>
            <div className="mt-1 text-xs text-[#68758A] dark:text-slate-400">
              Markup equivalent:{' '}
              <span className="font-numeric font-semibold text-[#172033] dark:text-slate-200">
                {result.cost > 0 ? formatPercent(result.markupPercent) : 'N/A (zero cost)'}
              </span>
            </div>
          </div>
        </div>

        {/* Visual Split Bar */}
        <div className="my-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#68758A] dark:text-slate-400 mb-2">
            <span>Cost Share ({formatPercent(result.costRatioPercent)})</span>
            <span>Gross Margin ({formatPercent(result.marginPercent)})</span>
          </div>
          <div className="h-3 w-full rounded-full bg-[#E3EAF4] dark:bg-slate-800 overflow-hidden flex">
            <div
              style={{ width: `${costShareWidth}%` }}
              className="h-full bg-[#64748B] dark:bg-slate-500 transition-all duration-200"
            />
            {result.marginPercent > 0 && (
              <div
                style={{ width: `${profitShareWidth}%` }}
                className="h-full bg-[#1D4ED8] dark:bg-[#F59E0B] transition-all duration-200"
              />
            )}
          </div>
        </div>

        <div className="mt-2">
          <ResultMetricRow label="Selling Price (Revenue)" value={formatCurrency(result.revenue, currency)} />
          <ResultMetricRow label="Cost Price (COGS)" value={formatCurrency(result.cost, currency)} />
          <ResultMetricRow
            label="Gross Profit"
            value={formatCurrency(result.grossProfit, currency)}
            emphasis={result.grossProfit >= 0 ? 'positive' : 'negative'}
          />
          <ResultMetricRow
            label="Markup Percentage"
            value={result.cost > 0 ? formatPercent(result.markupPercent) : 'N/A'}
            sublabel="Profit divided by cost price"
          />
        </div>
      </div>
    </div>
  );
};
