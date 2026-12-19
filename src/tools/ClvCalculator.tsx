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

interface ClvResult {
  annualRevenue: number;
  lifetimeRevenue: number;
  grossMarginClv: number;
  ratio: number | null;
}

function computeClv(
  aov: number,
  ordersPerYear: number,
  lifespanYears: number,
  grossMarginPct: number,
  cac: number
): ClvResult {
  const annualRevenue = roundTo(aov * ordersPerYear, 4);
  const lifetimeRevenue = roundTo(annualRevenue * lifespanYears, 4);
  const grossMarginClv = roundTo(lifetimeRevenue * (grossMarginPct / 100), 4);
  const ratio = cac > 0 ? roundTo(grossMarginClv / cac, 2) : null;
  return { annualRevenue, lifetimeRevenue, grossMarginClv, ratio };
}

export const ClvCalculator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [aov, setAov] = useState('75');
  const [freq, setFreq] = useState('4');
  const [years, setYears] = useState('3');
  const [margin, setMargin] = useState('55');
  const [cac, setCac] = useState('110');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ClvResult>(() => computeClv(75, 4, 3, 55, 110));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const vals = [aov, freq, years, margin, cac].map((v) => parseNumericInput(v || '0'));
    if (vals.some(Number.isNaN)) {
      setError('Enter valid numeric values across all fields.');
      return;
    }
    const [a, f, y, m, c] = vals;
    if (a < 0 || f <= 0 || y <= 0 || m < 0 || m > 100 || c < 0) {
      setError('Frequency and Lifespan must be positive; Gross Margin must stay between 0% and 100%.');
      return;
    }
    setError(null);
    setResult(computeClv(a, f, y, m, c));
  };

  const handleReset = () => {
    setAov('75');
    setFreq('4');
    setYears('3');
    setMargin('55');
    setCac('110');
    setError(null);
    setResult(computeClv(75, 4, 3, 55, 110));
  };

  const copySummary = `Customer Lifetime Value (CLV) (RajBusinessBox)
Annual Customer Revenue: ${formatCurrency(result.annualRevenue, currency, decimals)}
Lifetime Gross Revenue: ${formatCurrency(result.lifetimeRevenue, currency, decimals)}
Gross-Margin CLV: ${formatCurrency(result.grossMarginClv, currency, decimals)}
CLV:CAC Ratio: ${result.ratio !== null ? `${result.ratio.toFixed(2)}:1` : 'N/A'}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 space-y-4"
      >
        <CurrencySelector
          value={currency}
          onChange={setCurrency}
          showDecimalsOption
          decimals={decimals}
          onDecimalsChange={setDecimals}
        />
        <NumberField id="clv-aov" label="Average Order / Purchase Value" value={aov} onChange={setAov} prefix={symbol} />
        <NumberField id="clv-freq" label="Purchases per Year" value={freq} onChange={setFreq} suffix="orders" />
        <NumberField id="clv-years" label="Average Customer Lifespan" value={years} onChange={setYears} suffix="years" />
        <NumberField id="clv-margin" label="Gross Profit Margin" value={margin} onChange={setMargin} suffix="%" />
        <NumberField id="clv-cac" label="Customer Acquisition Cost (Optional)" value={cac} onChange={setCac} prefix={symbol} />
        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Calculate CLV" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">Lifetime Value Summary</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              Revenue-based vs. gross-profit customer value estimate
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Gross-Margin CLV</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#059669] dark:text-emerald-400">
              {formatCurrency(result.grossMarginClv, currency, decimals)}
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              At {formatPercent(parseNumericInput(margin) || 0)} gross margin
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">CLV : CAC Ratio</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#14213D] dark:text-[#EAB308]">
              {result.ratio !== null ? `${result.ratio.toFixed(2)}:1` : 'N/A'}
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              {result.ratio !== null && result.ratio >= 3 ? 'Strong unit economics benchmark' : 'Monitor acquisition spend'}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Annual Revenue per Customer" value={formatCurrency(result.annualRevenue, currency, decimals)} />
          <ResultMetricRow label="Lifetime Gross Revenue" value={formatCurrency(result.lifetimeRevenue, currency, decimals)} />
          <ResultMetricRow
            label="Gross-Margin CLV (Profit Value)"
            value={formatCurrency(result.grossMarginClv, currency, decimals)}
            emphasis="positive"
          />
        </div>
      </div>
    </div>
  );
};
