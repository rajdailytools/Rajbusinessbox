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

export const ProjectCostCalculator: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [laborHours, setLaborHours] = useState('60');
  const [hourlyRate, setHourlyRate] = useState('65');
  const [materials, setMaterials] = useState('400');
  const [overhead, setOverhead] = useState('300');
  const [contingencyPct, setContingencyPct] = useState('10');
  const [targetMarginPct, setTargetMarginPct] = useState('25');
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    const hrs = parseNumericInput(laborHours);
    const rate = parseNumericInput(hourlyRate);
    const mat = parseNumericInput(materials) || 0;
    const ovh = parseNumericInput(overhead) || 0;
    const cont = parseNumericInput(contingencyPct) || 0;
    const margin = parseNumericInput(targetMarginPct) || 0;

    if (!Number.isFinite(hrs) || hrs < 0 || !Number.isFinite(rate) || rate < 0 || margin >= 100 || margin < 0) {
      return null;
    }

    const laborCost = hrs * rate;
    const baseCost = laborCost + mat + ovh;
    const contingencyAmt = baseCost * (cont / 100);
    const totalCost = baseCost + contingencyAmt;
    const quotePrice = totalCost / (1 - margin / 100);
    const grossProfit = quotePrice - totalCost;
    const effectiveRate = hrs > 0 ? quotePrice / hrs : 0;

    return { laborCost, mat, ovh, baseCost, contingencyAmt, totalCost, quotePrice, grossProfit, margin, effectiveRate };
  }, [laborHours, hourlyRate, materials, overhead, contingencyPct, targetMarginPct]);

  const handleCalculate = () => {
    const margin = parseNumericInput(targetMarginPct);
    if (!Number.isFinite(margin) || margin < 0 || margin >= 100) {
      setError('Target profit margin must be between 0% and 99.9%.');
      return;
    }
    setError(null);
  };

  const handleReset = () => {
    setLaborHours('60');
    setHourlyRate('65');
    setMaterials('400');
    setOverhead('300');
    setContingencyPct('10');
    setTargetMarginPct('25');
    setError(null);
  };

  const summary = result
    ? `Project Cost & Client Quote Estimate\nLabor Cost: ${formatCurrency(result.laborCost, currency)}\nMaterials / Tools: ${formatCurrency(result.mat, currency)}\nOverhead: ${formatCurrency(result.ovh, currency)}\nContingency: ${formatCurrency(result.contingencyAmt, currency)}\nTotal Internal Cost: ${formatCurrency(result.totalCost, currency)}\nSuggested Client Quote (${formatPercent(result.margin)} margin): ${formatCurrency(result.quotePrice, currency)}\nEstimated Profit: ${formatCurrency(result.grossProfit, currency)}`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <CurrencySelector value={currency} onChange={setCurrency} id="pc-currency" />
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="pc-hrs" label="Estimated Labor Hours" value={laborHours} onChange={setLaborHours} placeholder="60" />
          <NumberField id="pc-rate" label="Hourly Labor Cost" value={hourlyRate} onChange={setHourlyRate} placeholder="65" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="pc-mat" label="Materials / Subcontractors" value={materials} onChange={setMaterials} placeholder="400" />
          <NumberField id="pc-ovh" label="Allocated Overhead" value={overhead} onChange={setOverhead} placeholder="300" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="pc-cont" label="Contingency Buffer" value={contingencyPct} onChange={setContingencyPct} suffix="%" placeholder="10" />
          <NumberField id="pc-margin" label="Target Profit Margin" value={targetMarginPct} onChange={setTargetMarginPct} suffix="%" placeholder="25" />
        </div>
        <ValidationBanner message={error} />
        <ActionButtons onCalculate={handleCalculate} onReset={handleReset} calculateLabel="Estimate Project" />
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <h2 className="text-base font-bold text-[#172554] dark:text-white">Cost &amp; Suggested Quote</h2>
          {summary && <CopyResultButton text={summary} />}
        </div>

        {result ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-[#F3E8FF]/60 dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Suggested Client Quote</div>
                <div className="mt-1 font-numeric text-2xl font-extrabold text-[#7E22CE] dark:text-purple-300">
                  {formatCurrency(result.quotePrice, currency)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-[#0B0E1D] border border-emerald-200 dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Estimated Project Profit</div>
                <div className="mt-1 font-numeric text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {formatCurrency(result.grossProfit, currency)}
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60">
              <ResultMetricRow label="Direct Labor Cost" value={formatCurrency(result.laborCost, currency)} />
              <ResultMetricRow label="Materials & Subcontractors" value={formatCurrency(result.mat, currency)} />
              <ResultMetricRow label="Fixed Project Overhead" value={formatCurrency(result.ovh, currency)} />
              <ResultMetricRow label="Base Cost Subtotal" value={formatCurrency(result.baseCost, currency)} />
              <ResultMetricRow label="Contingency Reserve" value={formatCurrency(result.contingencyAmt, currency)} />
              <ResultMetricRow label="Total Internal Delivery Cost" value={formatCurrency(result.totalCost, currency)} emphasis="primary" />
              <ResultMetricRow label="Effective Quoted Hourly Rate" value={`${formatCurrency(result.effectiveRate, currency)}/hr`} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
            Ensure target profit margin is below 100% to compute a valid client quote.
          </p>
        )}
      </div>
    </div>
  );
};
