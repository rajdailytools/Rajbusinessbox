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

interface PnLResult {
  revenue: number;
  cogs: number;
  grossProfit: number;
  grossMargin: number;
  opex: number;
  operatingProfit: number;
  operatingMargin: number;
  taxRate: number;
  taxAmount: number;
  netProfit: number;
  netMargin: number;
}

function computePnL(revenue: number, cogs: number, opex: number, taxRate: number): PnLResult {
  const grossProfit = roundTo(revenue - cogs, 2);
  const grossMargin = revenue > 0 ? roundTo((grossProfit / revenue) * 100, 2) : 0;
  const operatingProfit = roundTo(grossProfit - opex, 2);
  const operatingMargin = revenue > 0 ? roundTo((operatingProfit / revenue) * 100, 2) : 0;
  const taxAmount = operatingProfit > 0 ? roundTo((operatingProfit * taxRate) / 100, 2) : 0;
  const netProfit = roundTo(operatingProfit - taxAmount, 2);
  const netMargin = revenue > 0 ? roundTo((netProfit / revenue) * 100, 2) : 0;
  return {
    revenue,
    cogs,
    grossProfit,
    grossMargin,
    opex,
    operatingProfit,
    operatingMargin,
    taxRate,
    taxAmount,
    netProfit,
    netMargin,
  };
}

export const ProfitLossCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [revenueInput, setRevenueInput] = useState('25000');
  const [cogsInput, setCogsInput] = useState('12000');
  const [opexInput, setOpexInput] = useState('7500');
  const [taxInput, setTaxInput] = useState('20');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PnLResult>(() => computePnL(25000, 12000, 7500, 20));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const revenue = parseNumericInput(revenueInput);
    const cogs = parseNumericInput(cogsInput);
    const opex = parseNumericInput(opexInput);
    const taxRate = parseNumericInput(taxInput || '0');

    if ([revenue, cogs, opex, taxRate].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numbers in all fields.');
      return;
    }
    if (revenue < 0 || cogs < 0 || opex < 0) {
      setError('Revenue, COGS, and Operating Expenses cannot be negative.');
      return;
    }
    if (taxRate < 0 || taxRate > 100) {
      setError('Tax Rate must be between 0% and 100%.');
      return;
    }

    setError(null);
    setResult(computePnL(revenue, cogs, opex, taxRate));
  };

  const handleReset = () => {
    setRevenueInput('25000');
    setCogsInput('12000');
    setOpexInput('7500');
    setTaxInput('20');
    setError(null);
    setResult(computePnL(25000, 12000, 7500, 20));
  };

  const statusLabel = result.netProfit > 0 ? 'Net Profit' : result.netProfit < 0 ? 'Net Loss' : 'Break-Even';

  const copySummary = `Profit & Loss Statement (RajBusinessBox)
Total Revenue: ${formatCurrency(result.revenue, currency)}
Cost of Goods Sold: ${formatCurrency(result.cogs, currency)}
Gross Profit: ${formatCurrency(result.grossProfit, currency)} (${formatPercent(result.grossMargin)})
Operating Expenses: ${formatCurrency(result.opex, currency)}
Operating Profit (Pre-Tax): ${formatCurrency(result.operatingProfit, currency)}
Estimated Tax (${result.taxRate}%): ${formatCurrency(result.taxAmount, currency)}
${statusLabel}: ${formatCurrency(result.netProfit, currency)} (${formatPercent(result.netMargin)} Net Margin)`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
      >
        <h2 className="text-base font-bold text-[#172033] dark:text-white">Period Income &amp; Costs</h2>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <NumberField
          id="pl-rev"
          label="Total Revenue / Sales"
          value={revenueInput}
          onChange={setRevenueInput}
          prefix={symbol}
          placeholder="25000"
        />

        <NumberField
          id="pl-cogs"
          label="Cost of Goods Sold (COGS)"
          value={cogsInput}
          onChange={setCogsInput}
          prefix={symbol}
          placeholder="12000"
          helperText="Inventory, raw materials, packaging, direct labor."
        />

        <NumberField
          id="pl-opex"
          label="Operating Expenses"
          value={opexInput}
          onChange={setOpexInput}
          prefix={symbol}
          placeholder="7500"
          helperText="Rent, salaries, utilities, marketing, software."
        />

        <NumberField
          id="pl-tax"
          label="Effective Tax Rate"
          value={taxInput}
          onChange={setTaxInput}
          suffix="%"
          placeholder="20"
          helperText="Applied only when pre-tax operating profit is positive."
        />

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate P&L" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Income Statement Summary</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Status: {statusLabel} &middot; Net Margin {formatPercent(result.netMargin)}
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">{statusLabel}</div>
            <div
              className={`mt-1.5 text-2xl font-numeric font-bold ${
                result.netProfit >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatCurrency(result.netProfit, currency)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Net Margin</div>
            <div className="mt-1.5 text-2xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {formatPercent(result.netMargin)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Gross Margin</div>
            <div className="mt-1.5 text-2xl font-numeric font-bold text-[#172033] dark:text-white">
              {formatPercent(result.grossMargin)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Total Revenue" value={formatCurrency(result.revenue, currency)} />
          <ResultMetricRow label="Less: Cost of Goods Sold (COGS)" value={`-${formatCurrency(result.cogs, currency)}`} />
          <ResultMetricRow
            label="Gross Profit"
            value={formatCurrency(result.grossProfit, currency)}
            sublabel={`Gross Margin: ${formatPercent(result.grossMargin)}`}
            emphasis={result.grossProfit >= 0 ? 'default' : 'negative'}
          />
          <ResultMetricRow label="Less: Operating Expenses" value={`-${formatCurrency(result.opex, currency)}`} />
          <ResultMetricRow
            label="Operating Profit (Pre-Tax)"
            value={formatCurrency(result.operatingProfit, currency)}
            sublabel={`Operating Margin: ${formatPercent(result.operatingMargin)}`}
          />
          <ResultMetricRow
            label={`Estimated Income Tax (${result.taxRate}%)`}
            value={`-${formatCurrency(result.taxAmount, currency)}`}
          />
          <ResultMetricRow
            label={statusLabel}
            value={formatCurrency(result.netProfit, currency)}
            emphasis={result.netProfit >= 0 ? 'positive' : 'negative'}
          />
        </div>
      </div>
    </div>
  );
};
