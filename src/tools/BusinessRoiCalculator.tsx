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

interface RoiResult {
  investment: number;
  returned: number;
  periodMonths: number;
  netGain: number;
  roiPct: number;
  annualizedRoiPct: number | null;
  multiple: number;
}

function computeRoi(investment: number, returned: number, periodMonths: number): RoiResult {
  const netGain = roundTo(returned - investment, 4);
  const roiPct = investment > 0 ? roundTo((netGain / investment) * 100, 2) : 0;
  const multiple = investment > 0 ? roundTo(returned / investment, 2) : 0;
  const years = periodMonths / 12;
  let annualizedRoiPct: number | null = null;
  if (investment > 0 && returned > 0 && years > 0) {
    annualizedRoiPct = roundTo((Math.pow(returned / investment, 1 / years) - 1) * 100, 2);
  }
  return { investment, returned, periodMonths, netGain, roiPct, annualizedRoiPct, multiple };
}

export const BusinessRoiCalculator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [investmentInput, setInvestmentInput] = useState('10000');
  const [returnedInput, setReturnedInput] = useState('14500');
  const [periodValue, setPeriodValue] = useState('18');
  const [periodUnit, setPeriodUnit] = useState<'months' | 'years'>('months');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RoiResult>(() => computeRoi(10000, 14500, 18));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const inv = parseNumericInput(investmentInput);
    const ret = parseNumericInput(returnedInput);
    const per = parseNumericInput(periodValue);

    if (Number.isNaN(inv) || Number.isNaN(ret) || Number.isNaN(per)) {
      setError('Enter valid numeric values for Investment, Return, and Period.');
      return;
    }
    if (inv <= 0 || ret < 0 || per <= 0) {
      setError('Investment and Period must be greater than zero; Return cannot be negative.');
      return;
    }
    const months = periodUnit === 'years' ? per * 12 : per;
    setError(null);
    setResult(computeRoi(inv, ret, months));
  };

  const handleReset = () => {
    setInvestmentInput('10000');
    setReturnedInput('14500');
    setPeriodValue('18');
    setPeriodUnit('months');
    setError(null);
    setResult(computeRoi(10000, 14500, 18));
  };

  const copySummary = `Business ROI Estimate (RajBusinessBox)
Investment Cost: ${formatCurrency(result.investment, currency, decimals)}
Total Return: ${formatCurrency(result.returned, currency, decimals)}
Return Period: ${roundTo(result.periodMonths, 1)} months (${roundTo(result.periodMonths / 12, 2)} years)
Net Gain / Loss: ${formatCurrency(result.netGain, currency, decimals)}
Total ROI: ${formatPercent(result.roiPct)}
Annualized ROI: ${result.annualizedRoiPct !== null ? formatPercent(result.annualizedRoiPct) : 'N/A'}
Return Multiple: ${result.multiple.toFixed(2)}x`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 space-y-5"
      >
        <CurrencySelector
          value={currency}
          onChange={setCurrency}
          showDecimalsOption
          decimals={decimals}
          onDecimalsChange={setDecimals}
        />

        <NumberField
          id="roi-inv"
          label="Total Amount Invested"
          value={investmentInput}
          onChange={setInvestmentInput}
          prefix={symbol}
          helperText="Upfront capital, campaign spend, or project cost."
        />

        <NumberField
          id="roi-ret"
          label="Total Return Received (or Projected)"
          value={returnedInput}
          onChange={setReturnedInput}
          prefix={symbol}
          helperText="Total proceeds generated (include original principal)."
        />

        <div>
          <label htmlFor="roi-period" className="block text-xs font-semibold text-[#14213D] dark:text-slate-200 mb-1.5">
            Investment / Return Period
          </label>
          <div className="flex gap-2">
            <input
              id="roi-period"
              type="number"
              min="0.1"
              step="any"
              value={periodValue}
              onChange={(e) => setPeriodValue(e.target.value)}
              className="flex-1 h-11 px-3.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm font-numeric text-[#14213D] dark:text-white"
            />
            <select
              aria-label="Period Unit"
              value={periodUnit}
              onChange={(e) => setPeriodUnit(e.target.value as 'months' | 'years')}
              className="h-11 px-3 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm font-medium text-[#14213D] dark:text-white"
            >
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </div>
        </div>

        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Calculate ROI" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">ROI Performance Breakdown</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              Illustrative estimate over {roundTo(result.periodMonths, 1)} months — returns are never guaranteed
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Total ROI</div>
            <div
              className={`mt-1.5 text-3xl font-numeric font-bold ${
                result.roiPct >= 0 ? 'text-[#059669] dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatPercent(result.roiPct)}
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              Multiple: <span className="font-numeric font-semibold text-[#14213D] dark:text-white">{result.multiple.toFixed(2)}x</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Annualized ROI</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#14213D] dark:text-[#EAB308]">
              {result.annualizedRoiPct !== null ? formatPercent(result.annualizedRoiPct) : 'N/A'}
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              Compounded yearly rate
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Investment Amount" value={formatCurrency(result.investment, currency, decimals)} />
          <ResultMetricRow label="Total Return" value={formatCurrency(result.returned, currency, decimals)} />
          <ResultMetricRow
            label="Net Gain / (Loss)"
            value={formatCurrency(result.netGain, currency, decimals)}
            emphasis={result.netGain >= 0 ? 'positive' : 'negative'}
          />
          <ResultMetricRow
            label="Time Period"
            value={`${roundTo(result.periodMonths, 1)} months (${roundTo(result.periodMonths / 12, 2)} yrs)`}
          />
        </div>
      </div>
    </div>
  );
};
