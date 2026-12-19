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

interface CommissionResult {
  mode: 'flat' | 'tiered';
  sales: number;
  baseSalary: number;
  baseCommission: number;
  acceleratorCommission: number;
  totalCommission: number;
  totalPay: number;
  effectiveRate: number;
}

function computeCommission(
  mode: 'flat' | 'tiered',
  sales: number,
  rate: number,
  baseSalary: number,
  quota: number,
  accelRate: number
): CommissionResult {
  let baseCommission = 0;
  let acceleratorCommission = 0;
  if (mode === 'flat') {
    baseCommission = roundTo(sales * (rate / 100), 4);
  } else {
    const baseSales = Math.min(sales, quota);
    const excessSales = Math.max(0, sales - quota);
    baseCommission = roundTo(baseSales * (rate / 100), 4);
    acceleratorCommission = roundTo(excessSales * (accelRate / 100), 4);
  }
  const totalCommission = roundTo(baseCommission + acceleratorCommission, 4);
  const totalPay = roundTo(baseSalary + totalCommission, 4);
  const effectiveRate = sales > 0 ? roundTo((totalCommission / sales) * 100, 2) : 0;
  return {
    mode,
    sales,
    baseSalary,
    baseCommission,
    acceleratorCommission,
    totalCommission,
    totalPay,
    effectiveRate,
  };
}

export const SalesCommissionCalculator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [mode, setMode] = useState<'flat' | 'tiered'>('tiered');
  const [salesInput, setSalesInput] = useState('45000');
  const [rateInput, setRateInput] = useState('6');
  const [baseSalaryInput, setBaseSalaryInput] = useState('3000');
  const [quotaInput, setQuotaInput] = useState('30000');
  const [accelRateInput, setAccelRateInput] = useState('10');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CommissionResult>(() =>
    computeCommission('tiered', 45000, 6, 3000, 30000, 10)
  );

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const sales = parseNumericInput(salesInput);
    const rate = parseNumericInput(rateInput);
    const base = parseNumericInput(baseSalaryInput || '0');
    const quota = parseNumericInput(quotaInput || '0');
    const accel = parseNumericInput(accelRateInput || '0');
    if ([sales, rate, base, quota, accel].some(Number.isNaN)) {
      setError('Enter valid numeric values across all visible fields.');
      return;
    }
    if (sales < 0 || base < 0 || quota < 0 || rate < 0 || rate > 100 || accel < 0 || accel > 100) {
      setError('Amounts cannot be negative and commission rates must stay between 0% and 100%.');
      return;
    }
    setError(null);
    setResult(computeCommission(mode, sales, rate, base, quota, accel));
  };

  const handleReset = () => {
    setMode('tiered');
    setSalesInput('45000');
    setRateInput('6');
    setBaseSalaryInput('3000');
    setQuotaInput('30000');
    setAccelRateInput('10');
    setError(null);
    setResult(computeCommission('tiered', 45000, 6, 3000, 30000, 10));
  };

  const copySummary = `Sales Commission Summary (RajBusinessBox)
Closed Sales: ${formatCurrency(result.sales, currency, decimals)}
Base Commission: ${formatCurrency(result.baseCommission, currency, decimals)}
Accelerator Commission: ${formatCurrency(result.acceleratorCommission, currency, decimals)}
Total Commission Earned: ${formatCurrency(result.totalCommission, currency, decimals)}
Base Salary: ${formatCurrency(result.baseSalary, currency, decimals)}
Total Gross Compensation: ${formatCurrency(result.totalPay, currency, decimals)}
Effective Commission Rate: ${formatPercent(result.effectiveRate)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 space-y-5"
      >
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700">
          <button
            type="button"
            onClick={() => setMode('flat')}
            className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              mode === 'flat'
                ? 'bg-[#14213D] text-white dark:bg-[#D4A017] dark:text-[#0B1220]'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            Flat Rate
          </button>
          <button
            type="button"
            onClick={() => setMode('tiered')}
            className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              mode === 'tiered'
                ? 'bg-[#14213D] text-white dark:bg-[#D4A017] dark:text-[#0B1220]'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            Quota Tiered
          </button>
        </div>

        <CurrencySelector
          value={currency}
          onChange={setCurrency}
          showDecimalsOption
          decimals={decimals}
          onDecimalsChange={setDecimals}
        />

        <NumberField id="com-sales" label="Eligible Closed Sales" value={salesInput} onChange={setSalesInput} prefix={symbol} />
        <NumberField id="com-rate" label="Base Commission Rate" value={rateInput} onChange={setRateInput} suffix="%" />

        {mode === 'tiered' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NumberField id="com-quota" label="Sales Quota Threshold" value={quotaInput} onChange={setQuotaInput} prefix={symbol} />
            <NumberField id="com-accel" label="Over-Quota Rate" value={accelRateInput} onChange={setAccelRateInput} suffix="%" />
          </div>
        )}

        <NumberField
          id="com-base"
          label="Fixed Base Salary (Optional)"
          value={baseSalaryInput}
          onChange={setBaseSalaryInput}
          prefix={symbol}
        />

        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Calculate Commission" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">Commission Payout Summary</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              Gross pre-tax sales compensation estimate
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Total Commission</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#059669] dark:text-emerald-400">
              {formatCurrency(result.totalCommission, currency, decimals)}
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              Effective rate: <span className="font-numeric font-semibold">{formatPercent(result.effectiveRate)}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Total Gross Pay</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#14213D] dark:text-[#EAB308]">
              {formatCurrency(result.totalPay, currency, decimals)}
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">Base salary + commission</div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Closed Sales" value={formatCurrency(result.sales, currency, decimals)} />
          <ResultMetricRow label="Base Tier Commission" value={formatCurrency(result.baseCommission, currency, decimals)} />
          {result.mode === 'tiered' && (
            <ResultMetricRow
              label="Accelerator Commission (Over Quota)"
              value={formatCurrency(result.acceleratorCommission, currency, decimals)}
              emphasis="gold"
            />
          )}
          <ResultMetricRow label="Fixed Base Salary" value={formatCurrency(result.baseSalary, currency, decimals)} />
          <ResultMetricRow
            label="Total Payout"
            value={formatCurrency(result.totalPay, currency, decimals)}
            emphasis="positive"
          />
        </div>
      </div>
    </div>
  );
};
