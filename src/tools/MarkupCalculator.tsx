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

type MarkupMode = 'find-price' | 'find-markup';

interface MarkupResult {
  cost: number;
  sellingPrice: number;
  grossProfit: number;
  markupPercent: number;
  marginPercent: number;
}

function computeFromMarkup(cost: number, markupPercent: number): MarkupResult {
  const sellingPrice = roundTo(cost * (1 + markupPercent / 100), 2);
  const grossProfit = roundTo(sellingPrice - cost, 2);
  const marginPercent = sellingPrice > 0 ? roundTo((grossProfit / sellingPrice) * 100, 2) : 0;
  return { cost, sellingPrice, grossProfit, markupPercent, marginPercent };
}

function computeFromPrice(cost: number, sellingPrice: number): MarkupResult {
  const grossProfit = roundTo(sellingPrice - cost, 2);
  const markupPercent = cost > 0 ? roundTo((grossProfit / cost) * 100, 2) : 0;
  const marginPercent = sellingPrice > 0 ? roundTo((grossProfit / sellingPrice) * 100, 2) : 0;
  return { cost, sellingPrice, grossProfit, markupPercent, marginPercent };
}

export const MarkupCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [mode, setMode] = useState<MarkupMode>('find-price');
  const [costInput, setCostInput] = useState('45');
  const [markupInput, setMarkupInput] = useState('100');
  const [priceInput, setPriceInput] = useState('90');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MarkupResult>(() => computeFromMarkup(45, 100));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const cost = parseNumericInput(costInput);

    if (Number.isNaN(cost) || cost <= 0) {
      setError('Cost Price must be a valid number greater than zero.');
      return;
    }

    if (mode === 'find-price') {
      const markup = parseNumericInput(markupInput);
      if (Number.isNaN(markup) || markup < 0) {
        setError('Markup percentage must be zero or positive.');
        return;
      }
      setError(null);
      setResult(computeFromMarkup(cost, markup));
    } else {
      const price = parseNumericInput(priceInput);
      if (Number.isNaN(price) || price <= 0) {
        setError('Selling Price must be a valid number greater than zero.');
        return;
      }
      setError(null);
      setResult(computeFromPrice(cost, price));
    }
  };

  const handleReset = () => {
    setMode('find-price');
    setCostInput('45');
    setMarkupInput('100');
    setPriceInput('90');
    setError(null);
    setResult(computeFromMarkup(45, 100));
  };

  const copySummary = `Markup Calculation (RajBusinessBox)
Cost Price: ${formatCurrency(result.cost, currency)}
Selling Price: ${formatCurrency(result.sellingPrice, currency)}
Gross Profit: ${formatCurrency(result.grossProfit, currency)}
Markup Percentage: ${formatPercent(result.markupPercent)}
Equivalent Gross Profit Margin: ${formatPercent(result.marginPercent)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
      >
        <h2 className="text-base font-bold text-[#172033] dark:text-white">Markup Mode &amp; Inputs</h2>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700">
          <button
            type="button"
            onClick={() => {
              setMode('find-price');
              setError(null);
            }}
            className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'find-price'
                ? 'bg-[#1D4ED8] text-white'
                : 'text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
            }`}
          >
            Calculate Price
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('find-markup');
              setError(null);
            }}
            className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'find-markup'
                ? 'bg-[#1D4ED8] text-white'
                : 'text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
            }`}
          >
            Find Markup %
          </button>
        </div>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <NumberField
          id="mk-cost"
          label="Cost Price"
          value={costInput}
          onChange={setCostInput}
          prefix={symbol}
          placeholder="45.00"
        />

        {mode === 'find-price' ? (
          <NumberField
            id="mk-percent"
            label="Markup Percentage"
            value={markupInput}
            onChange={setMarkupInput}
            suffix="%"
            placeholder="100"
            helperText="100% markup doubles your cost (keystone pricing)."
          />
        ) : (
          <NumberField
            id="mk-price"
            label="Selling Price"
            value={priceInput}
            onChange={setPriceInput}
            prefix={symbol}
            placeholder="90.00"
          />
        )}

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Markup" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Markup &amp; Margin Results</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Side-by-side comparison of cost-based markup and revenue-based margin
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">
              {mode === 'find-price' ? 'Calculated Selling Price' : 'Calculated Markup %'}
            </div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {mode === 'find-price'
                ? formatCurrency(result.sellingPrice, currency)
                : formatPercent(result.markupPercent)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Equivalent Profit Margin</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#172033] dark:text-white">
              {formatPercent(result.marginPercent)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Cost Price" value={formatCurrency(result.cost, currency)} />
          <ResultMetricRow label="Selling Price" value={formatCurrency(result.sellingPrice, currency)} />
          <ResultMetricRow
            label="Gross Profit"
            value={formatCurrency(result.grossProfit, currency)}
            emphasis={result.grossProfit >= 0 ? 'positive' : 'negative'}
          />
          <ResultMetricRow label="Markup Percentage" value={formatPercent(result.markupPercent)} />
          <ResultMetricRow label="Gross Profit Margin" value={formatPercent(result.marginPercent)} />
        </div>
      </div>
    </div>
  );
};
