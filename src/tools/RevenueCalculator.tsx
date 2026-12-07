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
  getCurrencyByCode,
  parseNumericInput,
  roundTo,
} from '../utils/formatters';

interface MonthProjection {
  month: number;
  units: number;
  netRevenue: number;
}

interface RevenueResult {
  monthlyUnits: number;
  unitPrice: number;
  deductionRate: number;
  monthlyGrowth: number;
  grossMonthly: number;
  deductionsMonthly: number;
  netMonthly: number;
  annualizedRunRate: number;
  projected12MonthTotal: number;
  month12NetRevenue: number;
  projections: MonthProjection[];
}

function computeRevenue(
  units: number,
  price: number,
  deductionRate: number,
  monthlyGrowth: number
): RevenueResult {
  const grossMonthly = roundTo(units * price, 2);
  const deductionsMonthly = roundTo((grossMonthly * deductionRate) / 100, 2);
  const netMonthly = roundTo(grossMonthly - deductionsMonthly, 2);
  const annualizedRunRate = roundTo(netMonthly * 12, 2);

  const projections: MonthProjection[] = [];
  let cumulative = 0;
  for (let m = 1; m <= 12; m++) {
    const growthMultiplier = Math.pow(1 + monthlyGrowth / 100, m - 1);
    const projectedUnits = roundTo(units * growthMultiplier, 1);
    const mNet = roundTo(projectedUnits * price * (1 - deductionRate / 100), 2);
    cumulative += mNet;
    projections.push({ month: m, units: projectedUnits, netRevenue: mNet });
  }

  return {
    monthlyUnits: units,
    unitPrice: price,
    deductionRate,
    monthlyGrowth,
    grossMonthly,
    deductionsMonthly,
    netMonthly,
    annualizedRunRate,
    projected12MonthTotal: roundTo(cumulative, 2),
    month12NetRevenue: projections[11].netRevenue,
    projections,
  };
}

export const RevenueCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [unitsInput, setUnitsInput] = useState('420');
  const [priceInput, setPriceInput] = useState('49');
  const [deductionInput, setDeductionInput] = useState('3');
  const [growthInput, setGrowthInput] = useState('5');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RevenueResult>(() => computeRevenue(420, 49, 3, 5));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const units = parseNumericInput(unitsInput);
    const price = parseNumericInput(priceInput);
    const deduction = parseNumericInput(deductionInput || '0');
    const growth = parseNumericInput(growthInput || '0');

    if ([units, price, deduction, growth].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values.');
      return;
    }
    if (units < 0 || price < 0) {
      setError('Monthly units and unit price cannot be negative.');
      return;
    }
    if (deduction < 0 || deduction > 100) {
      setError('Refund / discount allowance must be between 0% and 100%.');
      return;
    }
    if (growth < -50 || growth > 200) {
      setError('Monthly growth rate must be between -50% and 200%.');
      return;
    }

    setError(null);
    setResult(computeRevenue(units, price, deduction, growth));
  };

  const handleReset = () => {
    setUnitsInput('420');
    setPriceInput('49');
    setDeductionInput('3');
    setGrowthInput('5');
    setError(null);
    setResult(computeRevenue(420, 49, 3, 5));
  };

  const maxRev = Math.max(...result.projections.map((p) => p.netRevenue), 1);

  const copySummary = `Revenue Forecast (RajBusinessBox)
Monthly Units / Subscribers: ${result.monthlyUnits}
Average Unit Price: ${formatCurrency(result.unitPrice, currency)}
Month 1 Gross Revenue: ${formatCurrency(result.grossMonthly, currency)}
Month 1 Net Revenue: ${formatCurrency(result.netMonthly, currency)}
Annualized Run Rate (ARR): ${formatCurrency(result.annualizedRunRate, currency)}
Projected 12-Month Cumulative (${result.monthlyGrowth}% MoM): ${formatCurrency(result.projected12MonthTotal, currency)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleCalculate}
          className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
        >
          <h2 className="text-base font-bold text-[#172033] dark:text-white">Sales &amp; Growth Inputs</h2>

          <CurrencySelector value={currency} onChange={setCurrency} />

          <NumberField
            id="rev-units"
            label="Monthly Units Sold / Active Customers"
            value={unitsInput}
            onChange={setUnitsInput}
            placeholder="420"
          />

          <NumberField
            id="rev-price"
            label="Average Selling Price per Unit"
            value={priceInput}
            onChange={setPriceInput}
            prefix={symbol}
            placeholder="49.00"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NumberField
              id="rev-deduction"
              label="Refund / Discount Rate"
              value={deductionInput}
              onChange={setDeductionInput}
              suffix="%"
              placeholder="3"
            />
            <NumberField
              id="rev-growth"
              label="Monthly Growth Rate"
              value={growthInput}
              onChange={setGrowthInput}
              suffix="%"
              min="-50"
              placeholder="5"
            />
          </div>

          <ValidationBanner message={error} />

          <ActionButtons onReset={handleReset} calculateLabel="Calculate Revenue" />
        </form>

        <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
            <div>
              <h2 className="text-base font-bold text-[#172033] dark:text-white">Revenue Projection</h2>
              <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
                Baseline net revenue and 12-month compounded forecast
              </p>
            </div>
            <CopyResultButton text={copySummary} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Month 1 Net Revenue</div>
              <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                {formatCurrency(result.netMonthly, currency)}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">
                12-Month Cumulative Projection
              </div>
              <div className="mt-1.5 text-3xl font-numeric font-bold text-emerald-700 dark:text-emerald-400">
                {formatCurrency(result.projected12MonthTotal, currency)}
              </div>
            </div>
          </div>

          <div>
            <ResultMetricRow label="Month 1 Gross Revenue" value={formatCurrency(result.grossMonthly, currency)} />
            <ResultMetricRow
              label={`Returns & Discounts (${result.deductionRate}%)`}
              value={`-${formatCurrency(result.deductionsMonthly, currency)}`}
            />
            <ResultMetricRow
              label="Annualized Run Rate (Month 1 × 12)"
              value={formatCurrency(result.annualizedRunRate, currency)}
            />
            <ResultMetricRow
              label={`Projected Month 12 Net Revenue (${result.monthlyGrowth}% MoM)`}
              value={formatCurrency(result.month12NetRevenue, currency)}
              emphasis="primary"
            />
          </div>
        </div>
      </div>

      {/* 12-Month Visual Trajectory Bar Chart */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h3 className="text-base font-bold text-[#172033] dark:text-white">
            12-Month Net Revenue Trajectory
          </h3>
          <span className="font-numeric text-xs text-[#68758A] dark:text-slate-400">
            Growth rate: {result.monthlyGrowth}% / month
          </span>
        </div>
        <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 items-end h-44 pt-4">
          {result.projections.map((p) => {
            const heightPct = Math.max(8, Math.round((p.netRevenue / maxRev) * 100));
            return (
              <div key={p.month} className="flex flex-col items-center justify-end h-full group">
                <div className="w-full flex items-end justify-center flex-1">
                  <div
                    style={{ height: `${heightPct}%` }}
                    title={`Month ${p.month}: ${formatCurrency(p.netRevenue, currency)}`}
                    className="w-full max-w-[34px] rounded-t-lg bg-[#1D4ED8] dark:bg-[#3B82F6] group-hover:bg-[#F59E0B] transition-colors"
                  />
                </div>
                <span className="mt-2 font-numeric text-[11px] text-[#68758A] dark:text-slate-400">
                  M{p.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
