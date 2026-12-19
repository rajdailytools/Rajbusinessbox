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

interface CacResult {
  totalSpend: number;
  customers: number;
  cac: number;
  monthlyGrossProfit: number;
  paybackMonths: number | null;
}

function computeCac(
  adSpend: number,
  salaries: number,
  tools: number,
  customers: number,
  monthlyRev: number,
  grossMarginPct: number
): CacResult {
  const totalSpend = roundTo(adSpend + salaries + tools, 4);
  const cac = customers > 0 ? roundTo(totalSpend / customers, 4) : 0;
  const monthlyGrossProfit = roundTo(monthlyRev * (grossMarginPct / 100), 4);
  const paybackMonths = monthlyGrossProfit > 0 ? roundTo(cac / monthlyGrossProfit, 1) : null;
  return { totalSpend, customers, cac, monthlyGrossProfit, paybackMonths };
}

export const CacCalculator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [adSpend, setAdSpend] = useState('8000');
  const [salaries, setSalaries] = useState('3000');
  const [tools, setTools] = useState('1000');
  const [customers, setCustomers] = useState('120');
  const [monthlyRev, setMonthlyRev] = useState('50');
  const [grossMargin, setGrossMargin] = useState('50');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CacResult>(() => computeCac(8000, 3000, 1000, 120, 50, 50));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const vals = [adSpend, salaries, tools, customers, monthlyRev, grossMargin].map((v) =>
      parseNumericInput(v || '0')
    );
    if (vals.some(Number.isNaN)) {
      setError('Enter valid numbers across all acquisition inputs.');
      return;
    }
    const [ad, sal, tl, cust, rev, gm] = vals;
    if (ad < 0 || sal < 0 || tl < 0 || cust <= 0 || rev < 0 || gm < 0 || gm > 100) {
      setError('New Customers must be greater than zero, costs non-negative, and Gross Margin 0%–100%.');
      return;
    }
    setError(null);
    setResult(computeCac(ad, sal, tl, cust, rev, gm));
  };

  const handleReset = () => {
    setAdSpend('8000');
    setSalaries('3000');
    setTools('1000');
    setCustomers('120');
    setMonthlyRev('50');
    setGrossMargin('50');
    setError(null);
    setResult(computeCac(8000, 3000, 1000, 120, 50, 50));
  };

  const copySummary = `Customer Acquisition Cost (CAC) (RajBusinessBox)
Total Acquisition Spend: ${formatCurrency(result.totalSpend, currency, decimals)}
New Paying Customers: ${result.customers}
Blended CAC: ${formatCurrency(result.cac, currency, decimals)}
Monthly Gross Profit / Customer: ${formatCurrency(result.monthlyGrossProfit, currency, decimals)}
Estimated CAC Payback: ${result.paybackMonths !== null ? `${result.paybackMonths} months` : 'N/A'}`;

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
        <NumberField id="cac-ad" label="Paid Media & Ad Spend" value={adSpend} onChange={setAdSpend} prefix={symbol} />
        <NumberField id="cac-sal" label="Sales & Marketing Salaries" value={salaries} onChange={setSalaries} prefix={symbol} />
        <NumberField id="cac-tools" label="Software, Agency & Creative Costs" value={tools} onChange={setTools} prefix={symbol} />
        <NumberField id="cac-cust" label="New Paying Customers Acquired" value={customers} onChange={setCustomers} step="1" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <NumberField id="cac-rev" label="Monthly Rev / Customer" value={monthlyRev} onChange={setMonthlyRev} prefix={symbol} />
          <NumberField id="cac-gm" label="Gross Margin" value={grossMargin} onChange={setGrossMargin} suffix="%" />
        </div>
        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Calculate CAC" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">CAC &amp; Payback Summary</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              Fully loaded blended acquisition cost per customer
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Blended CAC</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#14213D] dark:text-[#EAB308]">
              {formatCurrency(result.cac, currency, decimals)}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Est. Payback Period</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#059669] dark:text-emerald-400">
              {result.paybackMonths !== null ? `${result.paybackMonths} mo` : 'N/A'}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Total Acquisition Spend" value={formatCurrency(result.totalSpend, currency, decimals)} />
          <ResultMetricRow label="New Customers Acquired" value={String(result.customers)} />
          <ResultMetricRow
            label="Cost Per Customer (CAC)"
            value={formatCurrency(result.cac, currency, decimals)}
            emphasis="primary"
          />
          <ResultMetricRow
            label="Monthly Gross Profit / Customer"
            value={formatCurrency(result.monthlyGrossProfit, currency, decimals)}
            emphasis="positive"
          />
        </div>
      </div>
    </div>
  );
};
