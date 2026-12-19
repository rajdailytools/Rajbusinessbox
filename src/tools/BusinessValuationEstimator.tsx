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
import { formatCurrency, getCurrencyByCode, parseNumericInput, roundTo } from '../utils/formatters';

interface ValResult {
  basis: 'earnings' | 'revenue';
  metric: number;
  multiple: number;
  enterpriseLow: number;
  enterpriseBase: number;
  enterpriseHigh: number;
  equityLow: number;
  equityBase: number;
  equityHigh: number;
}

function computeValuation(
  basis: 'earnings' | 'revenue',
  metric: number,
  multiple: number,
  cash: number,
  debt: number
): ValResult {
  const enterpriseBase = roundTo(metric * multiple, 2);
  const enterpriseLow = roundTo(metric * (multiple * 0.85), 2);
  const enterpriseHigh = roundTo(metric * (multiple * 1.15), 2);
  const adj = cash - debt;
  return {
    basis,
    metric,
    multiple,
    enterpriseLow,
    enterpriseBase,
    enterpriseHigh,
    equityLow: roundTo(enterpriseLow + adj, 2),
    equityBase: roundTo(enterpriseBase + adj, 2),
    equityHigh: roundTo(enterpriseHigh + adj, 2),
  };
}

export const BusinessValuationEstimator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [basis, setBasis] = useState<'earnings' | 'revenue'>('earnings');
  const [metric, setMetric] = useState('180000');
  const [multiple, setMultiple] = useState('3.5');
  const [cash, setCash] = useState('40000');
  const [debt, setDebt] = useState('60000');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ValResult>(() =>
    computeValuation('earnings', 180000, 3.5, 40000, 60000)
  );

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const m = parseNumericInput(metric);
    const mult = parseNumericInput(multiple);
    const c = parseNumericInput(cash || '0');
    const d = parseNumericInput(debt || '0');
    if ([m, mult, c, d].some(Number.isNaN)) {
      setError('Enter valid numeric values for metric, multiple, cash, and debt.');
      return;
    }
    if (m <= 0 || mult <= 0 || c < 0 || d < 0) {
      setError('Financial Metric and Multiple must be positive; Cash and Debt cannot be negative.');
      return;
    }
    setError(null);
    setResult(computeValuation(basis, m, mult, c, d));
  };

  const handleReset = () => {
    setBasis('earnings');
    setMetric('180000');
    setMultiple('3.5');
    setCash('40000');
    setDebt('60000');
    setError(null);
    setResult(computeValuation('earnings', 180000, 3.5, 40000, 60000));
  };

  const copySummary = `Indicative Business Valuation Estimate (NOT a certified appraisal)
Method: ${result.basis === 'earnings' ? 'EBITDA / SDE Multiple' : 'Annual Revenue Multiple'}
Base Multiple: ${result.multiple}x
Enterprise Value Estimate: ${formatCurrency(result.enterpriseBase, currency, decimals)}
Indicative Equity Value: ${formatCurrency(result.equityBase, currency, decimals)}
Sensitivity Range (±15%): ${formatCurrency(result.equityLow, currency, decimals)} – ${formatCurrency(result.equityHigh, currency, decimals)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 space-y-4"
      >
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700">
          <button
            type="button"
            onClick={() => setBasis('earnings')}
            className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              basis === 'earnings'
                ? 'bg-[#14213D] text-white dark:bg-[#D4A017] dark:text-[#0B1220]'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            EBITDA / SDE
          </button>
          <button
            type="button"
            onClick={() => setBasis('revenue')}
            className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              basis === 'revenue'
                ? 'bg-[#14213D] text-white dark:bg-[#D4A017] dark:text-[#0B1220]'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            Annual Revenue
          </button>
        </div>

        <CurrencySelector
          value={currency}
          onChange={setCurrency}
          showDecimalsOption
          decimals={decimals}
          onDecimalsChange={setDecimals}
        />

        <NumberField
          id="val-metric"
          label={basis === 'earnings' ? 'Annual EBITDA / SDE' : 'Trailing 12-Month Revenue'}
          value={metric}
          onChange={setMetric}
          prefix={symbol}
        />
        <NumberField
          id="val-mult"
          label="User-Entered Valuation Multiple"
          value={multiple}
          onChange={setMultiple}
          suffix="x"
          helperText="Enter a multiple from your own research; no certified default is assumed."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberField id="val-cash" label="Excess Cash" value={cash} onChange={setCash} prefix={symbol} />
          <NumberField id="val-debt" label="Total Debt" value={debt} onChange={setDebt} prefix={symbol} />
        </div>
        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Estimate Value" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">
              Indicative Valuation Estimate
            </h2>
            <p className="text-xs text-[#B4830E] dark:text-[#EAB308] font-medium mt-0.5">
              Planning estimate only — not a certified or audited valuation
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="my-5 p-5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
          <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
            Estimated Equity Value (Base Case)
          </div>
          <div className="mt-1.5 text-3xl sm:text-4xl font-numeric font-bold text-[#14213D] dark:text-[#EAB308]">
            {formatCurrency(result.equityBase, currency, decimals)}
          </div>
          <div className="mt-2 text-xs text-[#64748B] dark:text-slate-400 font-numeric">
            Indicative Range (±15% multiple): {formatCurrency(result.equityLow, currency, decimals)} –{' '}
            {formatCurrency(result.equityHigh, currency, decimals)}
          </div>
        </div>

        <div>
          <ResultMetricRow
            label="Enterprise Value (Low / -15%)"
            value={formatCurrency(result.enterpriseLow, currency, decimals)}
          />
          <ResultMetricRow
            label={`Enterprise Value (${result.multiple}x)`}
            value={formatCurrency(result.enterpriseBase, currency, decimals)}
            emphasis="primary"
          />
          <ResultMetricRow
            label="Enterprise Value (High / +15%)"
            value={formatCurrency(result.enterpriseHigh, currency, decimals)}
          />
          <ResultMetricRow
            label="Net Debt / Cash Adjustment"
            value={formatCurrency(
              (parseNumericInput(cash || '0') || 0) - (parseNumericInput(debt || '0') || 0),
              currency,
              decimals
            )}
          />
        </div>
      </div>
    </div>
  );
};
