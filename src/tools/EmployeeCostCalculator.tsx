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
import { formatCurrency, parseNumericInput } from '../utils/formatters';

export const EmployeeCostCalculator: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [baseSalary, setBaseSalary] = useState('55000');
  const [bonus, setBonus] = useState('2000');
  const [payrollTaxPct, setPayrollTaxPct] = useState('12');
  const [benefits, setBenefits] = useState('4500');
  const [overhead, setOverhead] = useState('1800');
  const [productiveHours, setProductiveHours] = useState('1920');
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    const base = parseNumericInput(baseSalary);
    const bon = parseNumericInput(bonus) || 0;
    const taxRate = parseNumericInput(payrollTaxPct) || 0;
    const ben = parseNumericInput(benefits) || 0;
    const ovh = parseNumericInput(overhead) || 0;
    const hrs = parseNumericInput(productiveHours);

    if (!Number.isFinite(base) || base <= 0) return null;

    const directCash = base + bon;
    const employerTax = directCash * (taxRate / 100);
    const totalAnnual = directCash + employerTax + ben + ovh;
    const monthlyCost = totalAnnual / 12;
    const multiplier = totalAnnual / base;
    const extraBurdenPct = ((totalAnnual - base) / base) * 100;
    const hourlyCost = Number.isFinite(hrs) && hrs > 0 ? totalAnnual / hrs : null;

    return { base, bon, employerTax, ben, ovh, totalAnnual, monthlyCost, multiplier, extraBurdenPct, hourlyCost };
  }, [baseSalary, bonus, payrollTaxPct, benefits, overhead, productiveHours]);

  const handleCalculate = () => {
    const base = parseNumericInput(baseSalary);
    if (!Number.isFinite(base) || base <= 0) {
      setError('Annual base salary must be greater than zero.');
      return;
    }
    setError(null);
  };

  const handleReset = () => {
    setBaseSalary('55000');
    setBonus('2000');
    setPayrollTaxPct('12');
    setBenefits('4500');
    setOverhead('1800');
    setProductiveHours('1920');
    setError(null);
  };

  const summary = result
    ? `Total Employer Cost Summary\nAnnual Base Salary: ${formatCurrency(result.base, currency)}\nAnnual Bonus: ${formatCurrency(result.bon, currency)}\nEmployer Taxes / Contrib: ${formatCurrency(result.employerTax, currency)}\nBenefits: ${formatCurrency(result.ben, currency)}\nTools & Overhead: ${formatCurrency(result.ovh, currency)}\nTotal Annual Cost: ${formatCurrency(result.totalAnnual, currency)}\nMonthly Cost: ${formatCurrency(result.monthlyCost, currency)}\nCost Multiplier: ${result.multiplier.toFixed(2)}x${result.hourlyCost !== null ? `\nProductive Hourly Cost: ${formatCurrency(result.hourlyCost, currency)}/hr` : ''}`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <CurrencySelector value={currency} onChange={setCurrency} id="ec-currency" />
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="ec-base" label="Annual Base Salary" value={baseSalary} onChange={setBaseSalary} placeholder="55000" />
          <NumberField id="ec-bonus" label="Annual Bonus" value={bonus} onChange={setBonus} placeholder="2000" />
        </div>
        <NumberField
          id="ec-tax"
          label="Employer Payroll Tax / Statutory %"
          value={payrollTaxPct}
          onChange={setPayrollTaxPct}
          suffix="%"
          placeholder="12"
          helperText="Enter your local employer contribution percentage."
        />
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="ec-ben" label="Annual Benefits (Health/Pension)" value={benefits} onChange={setBenefits} placeholder="4500" />
          <NumberField id="ec-ovh" label="Tools / Equipment / Desk" value={overhead} onChange={setOverhead} placeholder="1800" />
        </div>
        <NumberField
          id="ec-hrs"
          label="Annual Productive Hours"
          value={productiveHours}
          onChange={setProductiveHours}
          step="1"
          placeholder="1920"
          helperText="Typical full-time range: 1,760–2,000 hrs/yr."
        />
        <ValidationBanner message={error} />
        <ActionButtons onCalculate={handleCalculate} onReset={handleReset} calculateLabel="Calculate Total Cost" />
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <h2 className="text-base font-bold text-[#172554] dark:text-white">True Employer Cost Breakdown</h2>
          {summary && <CopyResultButton text={summary} />}
        </div>

        {result ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-[#F3E8FF]/60 dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Total Annual Employer Cost</div>
                <div className="mt-1 font-numeric text-2xl font-extrabold text-[#172554] dark:text-white">
                  {formatCurrency(result.totalAnnual, currency)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#E0F2FE]/60 dark:bg-[#0B0E1D] border border-sky-200/80 dark:border-slate-700">
                <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Burden Multiplier</div>
                <div className="mt-1 font-numeric text-2xl font-extrabold text-[#2563EB] dark:text-sky-400">
                  {result.multiplier.toFixed(2)}x (+{result.extraBurdenPct.toFixed(1)}%)
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60">
              <ResultMetricRow label="Monthly Total Cost" value={formatCurrency(result.monthlyCost, currency)} emphasis="primary" />
              <ResultMetricRow label="Base Salary" value={formatCurrency(result.base, currency)} />
              <ResultMetricRow label="Annual Bonus" value={formatCurrency(result.bon, currency)} />
              <ResultMetricRow label="Employer Taxes & Statutory Contrib" value={formatCurrency(result.employerTax, currency)} />
              <ResultMetricRow label="Benefits & Allowances" value={formatCurrency(result.ben, currency)} />
              <ResultMetricRow label="Software, Tools & Workspace Overhead" value={formatCurrency(result.ovh, currency)} />
              {result.hourlyCost !== null && (
                <ResultMetricRow label="Effective Cost per Productive Hour" value={`${formatCurrency(result.hourlyCost, currency)}/hr`} emphasis="positive" />
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
            Enter a positive annual base salary to compute employer cost.
          </p>
        )}
      </div>
    </div>
  );
};
