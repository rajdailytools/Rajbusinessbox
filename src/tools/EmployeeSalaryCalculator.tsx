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

interface SalaryResult {
  annualGross: number;
  monthlyGross: number;
  annualBonus: number;
  totalGrossComp: number;
  annualTax: number;
  annualBenefitsDeduction: number;
  annualNetSalary: number;
  monthlyNetSalary: number;
  biweeklyNetSalary: number;
  hourlyGrossEquivalent: number;
  employerContribAmount: number;
  totalEmployerCost: number;
  monthlyEmployerCost: number;
}

function computeSalary(
  baseInput: number,
  inputPeriod: 'annual' | 'monthly',
  taxPct: number,
  deductionPct: number,
  annualBonus: number,
  employerContribPct: number
): SalaryResult {
  const annualGross = inputPeriod === 'annual' ? baseInput : roundTo(baseInput * 12, 2);
  const monthlyGross = roundTo(annualGross / 12, 2);
  const totalGrossComp = roundTo(annualGross + annualBonus, 2);
  const annualTax = roundTo((totalGrossComp * taxPct) / 100, 2);
  const annualBenefitsDeduction = roundTo((annualGross * deductionPct) / 100, 2);
  const annualNetSalary = roundTo(Math.max(0, totalGrossComp - annualTax - annualBenefitsDeduction), 2);
  const monthlyNetSalary = roundTo(annualNetSalary / 12, 2);
  const biweeklyNetSalary = roundTo(annualNetSalary / 26, 2);
  const hourlyGrossEquivalent = roundTo(annualGross / 2080, 2);
  const employerContribAmount = roundTo((annualGross * employerContribPct) / 100, 2);
  const totalEmployerCost = roundTo(totalGrossComp + employerContribAmount, 2);
  const monthlyEmployerCost = roundTo(totalEmployerCost / 12, 2);

  return {
    annualGross,
    monthlyGross,
    annualBonus,
    totalGrossComp,
    annualTax,
    annualBenefitsDeduction,
    annualNetSalary,
    monthlyNetSalary,
    biweeklyNetSalary,
    hourlyGrossEquivalent,
    employerContribAmount,
    totalEmployerCost,
    monthlyEmployerCost,
  };
}

export const EmployeeSalaryCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [inputPeriod, setInputPeriod] = useState<'annual' | 'monthly'>('annual');
  const [grossInput, setGrossInput] = useState('60000');
  const [taxInput, setTaxInput] = useState('18');
  const [deductionInput, setDeductionInput] = useState('4');
  const [bonusInput, setBonusInput] = useState('3000');
  const [employerPctInput, setEmployerPctInput] = useState('12');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SalaryResult>(() =>
    computeSalary(60000, 'annual', 18, 4, 3000, 12)
  );

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const gross = parseNumericInput(grossInput);
    const tax = parseNumericInput(taxInput || '0');
    const ded = parseNumericInput(deductionInput || '0');
    const bonus = parseNumericInput(bonusInput || '0');
    const empPct = parseNumericInput(employerPctInput || '0');

    if ([gross, tax, ded, bonus, empPct].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values in all fields.');
      return;
    }
    if (gross <= 0 || bonus < 0 || empPct < 0) {
      setError('Gross salary must be greater than zero, and bonus / employer contribution cannot be negative.');
      return;
    }
    if (tax < 0 || ded < 0 || tax + ded > 100) {
      setError('Employee tax plus deductions must be between 0% and 100%.');
      return;
    }

    setError(null);
    setResult(computeSalary(gross, inputPeriod, tax, ded, bonus, empPct));
  };

  const handleReset = () => {
    setInputPeriod('annual');
    setGrossInput('60000');
    setTaxInput('18');
    setDeductionInput('4');
    setBonusInput('3000');
    setEmployerPctInput('12');
    setError(null);
    setResult(computeSalary(60000, 'annual', 18, 4, 3000, 12));
  };

  const copySummary = `Employee Salary & Employer Cost Breakdown (RajBusinessBox)
Annual Gross Base Salary: ${formatCurrency(result.annualGross, currency)}
Annual Bonus: ${formatCurrency(result.annualBonus, currency)}
Estimated Annual Net Take-Home: ${formatCurrency(result.annualNetSalary, currency)}
Estimated Monthly Net Take-Home: ${formatCurrency(result.monthlyNetSalary, currency)}
Total Annual Employer Cost (CTC): ${formatCurrency(result.totalEmployerCost, currency)}
Monthly Employer Payroll Cost: ${formatCurrency(result.monthlyEmployerCost, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
      >
        <h2 className="text-base font-bold text-[#172033] dark:text-white">Compensation &amp; Payroll Inputs</h2>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <div>
          <span className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
            Salary Input Basis
          </span>
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700">
            <button
              type="button"
              onClick={() => setInputPeriod('annual')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                inputPeriod === 'annual' ? 'bg-[#1D4ED8] text-white' : 'text-[#68758A] dark:text-slate-300'
              }`}
            >
              Annual Gross
            </button>
            <button
              type="button"
              onClick={() => setInputPeriod('monthly')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                inputPeriod === 'monthly' ? 'bg-[#1D4ED8] text-white' : 'text-[#68758A] dark:text-slate-300'
              }`}
            >
              Monthly Gross
            </button>
          </div>
        </div>

        <NumberField
          id="sal-gross"
          label={inputPeriod === 'annual' ? 'Annual Gross Base Salary' : 'Monthly Gross Base Salary'}
          value={grossInput}
          onChange={setGrossInput}
          prefix={symbol}
          placeholder={inputPeriod === 'annual' ? '60000' : '5000'}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="sal-tax"
            label="Effective Income Tax"
            value={taxInput}
            onChange={setTaxInput}
            suffix="%"
            placeholder="18"
          />
          <NumberField
            id="sal-ded"
            label="Pension / Benefit Ded."
            value={deductionInput}
            onChange={setDeductionInput}
            suffix="%"
            placeholder="4"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="sal-bonus"
            label="Annual Bonus"
            value={bonusInput}
            onChange={setBonusInput}
            prefix={symbol}
            placeholder="3000"
          />
          <NumberField
            id="sal-emp"
            label="Employer Payroll Cost"
            value={employerPctInput}
            onChange={setEmployerPctInput}
            suffix="%"
            placeholder="12"
            helperText="Statutory tax & benefits."
          />
        </div>

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Payroll" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Take-Home &amp; Employer Cost</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Employee net pay paired with employer Cost-to-Company (CTC)
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Monthly Net Take-Home</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-emerald-700 dark:text-emerald-400">
              {formatCurrency(result.monthlyNetSalary, currency)}
            </div>
            <div className="mt-1 text-xs font-numeric text-[#68758A] dark:text-slate-400">
              Annual Net: {formatCurrency(result.annualNetSalary, currency)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Total Employer Cost (Annual)</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {formatCurrency(result.totalEmployerCost, currency)}
            </div>
            <div className="mt-1 text-xs font-numeric text-[#68758A] dark:text-slate-400">
              Monthly CTC: {formatCurrency(result.monthlyEmployerCost, currency)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Annual Gross Base + Bonus" value={formatCurrency(result.totalGrossComp, currency)} />
          <ResultMetricRow label="Monthly Gross Base" value={formatCurrency(result.monthlyGross, currency)} />
          <ResultMetricRow label="Estimated Annual Tax Withholding" value={`-${formatCurrency(result.annualTax, currency)}`} />
          <ResultMetricRow
            label="Employee Pension & Benefit Deductions"
            value={`-${formatCurrency(result.annualBenefitsDeduction, currency)}`}
          />
          <ResultMetricRow
            label="Bi-Weekly Net Pay (26 pay periods)"
            value={formatCurrency(result.biweeklyNetSalary, currency)}
          />
          <ResultMetricRow
            label="Equivalent Hourly Gross Rate (2,080 hrs/yr)"
            value={`${formatCurrency(result.hourlyGrossEquivalent, currency)}/hr`}
          />
          <ResultMetricRow
            label="Employer Statutory Contributions & Benefits"
            value={`+${formatCurrency(result.employerContribAmount, currency)}`}
          />
        </div>
      </div>
    </div>
  );
};
