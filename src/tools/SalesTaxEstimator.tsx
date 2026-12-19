import React, { useState } from 'react';
import {
  ActionButtons,
  CopyResultButton,
  CurrencySelector,
  NumberField,
  ResultMetricRow,
  ValidationBanner,
} from '../components/CalculatorPrimitives';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { formatCurrency, formatPercent, getCurrencyByCode, parseNumericInput, roundTo } from '../utils/formatters';

type TaxMode = 'add' | 'extract';

interface TaxResult {
  mode: TaxMode;
  net: number;
  tax: number;
  gross: number;
  rate: number;
}

function computeTax(mode: TaxMode, amount: number, rate: number): TaxResult {
  if (mode === 'add') {
    const net = roundTo(amount, 4);
    const tax = roundTo(net * (rate / 100), 4);
    const gross = roundTo(net + tax, 4);
    return { mode, net, tax, gross, rate };
  }
  const gross = roundTo(amount, 4);
  const net = roundTo(gross / (1 + rate / 100), 4);
  const tax = roundTo(gross - net, 4);
  return { mode, net, tax, gross, rate };
}

export const SalesTaxEstimator: React.FC = () => {
  const { preferredCurrency, preferredDecimals, countryConfig } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [mode, setMode] = useState<TaxMode>('add');
  const [taxLabel, setTaxLabel] = useState('Sales Tax / VAT / GST');
  const [amountInput, setAmountInput] = useState('100');
  const [rateInput, setRateInput] = useState('10');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TaxResult>(() => computeTax('add', 100, 10));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const amount = parseNumericInput(amountInput);
    const rate = parseNumericInput(rateInput);
    if (Number.isNaN(amount) || Number.isNaN(rate)) {
      setError('Enter valid numeric values for Amount and Tax Rate.');
      return;
    }
    if (amount < 0 || rate < 0 || rate > 100) {
      setError('Amount cannot be negative, and Tax Rate must be between 0% and 100%.');
      return;
    }
    setError(null);
    setResult(computeTax(mode, amount, rate));
  };

  const handleReset = () => {
    setMode('add');
    setTaxLabel('Sales Tax / VAT / GST');
    setAmountInput('100');
    setRateInput('10');
    setError(null);
    setResult(computeTax('add', 100, 10));
  };

  const copySummary = `${taxLabel} Estimate (RajBusinessBox)
Mode: ${result.mode === 'add' ? 'Add Tax (Exclusive -> Inclusive)' : 'Remove Tax (Inclusive -> Exclusive)'}
User-Entered Rate: ${formatPercent(result.rate)}
Net Amount (Before Tax): ${formatCurrency(result.net, currency, decimals)}
Tax Amount: ${formatCurrency(result.tax, currency, decimals)}
Gross Total (With Tax): ${formatCurrency(result.gross, currency, decimals)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 space-y-5"
      >
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700">
          <button
            type="button"
            onClick={() => setMode('add')}
            className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'add'
                ? 'bg-[#14213D] text-white dark:bg-[#D4A017] dark:text-[#0B1220]'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            Add Tax (+%)
          </button>
          <button
            type="button"
            onClick={() => setMode('extract')}
            className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'extract'
                ? 'bg-[#14213D] text-white dark:bg-[#D4A017] dark:text-[#0B1220]'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            Extract Tax
          </button>
        </div>

        <CurrencySelector
          value={currency}
          onChange={setCurrency}
          showDecimalsOption
          decimals={decimals}
          onDecimalsChange={setDecimals}
        />

        <div>
          <label htmlFor="tax-label" className="block text-xs font-semibold text-[#14213D] dark:text-slate-200 mb-1.5">
            Tax Label (Customizable)
          </label>
          <input
            id="tax-label"
            type="text"
            value={taxLabel}
            onChange={(e) => setTaxLabel(e.target.value)}
            placeholder="e.g., GST, VAT, Sales Tax, TVA, MwSt"
            className="w-full h-11 px-3.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm text-[#14213D] dark:text-white"
          />
        </div>

        <NumberField
          id="tax-amount"
          label={mode === 'add' ? 'Net Amount (Tax-Exclusive)' : 'Gross Amount (Tax-Inclusive)'}
          value={amountInput}
          onChange={setAmountInput}
          prefix={symbol}
        />

        <NumberField
          id="tax-rate"
          label="Your Applicable Tax Rate"
          value={rateInput}
          onChange={setRateInput}
          suffix="%"
          helperText={
            countryConfig
              ? `${countryConfig.taxLabelHint} — enter manually; no statutory rate is hardcoded.`
              : 'Enter your local tax percentage manually; no statutory rate is hardcoded.'
          }
        />

        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Calculate Tax" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">{taxLabel || 'Tax'} Breakdown</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              Calculated strictly from your manually entered rate ({formatPercent(result.rate)})
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Tax Amount</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#B4830E] dark:text-[#EAB308]">
              {formatCurrency(result.tax, currency, decimals)}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Gross Total</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#059669] dark:text-emerald-400">
              {formatCurrency(result.gross, currency, decimals)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Net Price (Excluding Tax)" value={formatCurrency(result.net, currency, decimals)} />
          <ResultMetricRow
            label={`Tax (${formatPercent(result.rate)})`}
            value={formatCurrency(result.tax, currency, decimals)}
            emphasis="gold"
          />
          <ResultMetricRow
            label="Gross Price (Including Tax)"
            value={formatCurrency(result.gross, currency, decimals)}
            emphasis="primary"
          />
        </div>
      </div>
    </div>
  );
};
