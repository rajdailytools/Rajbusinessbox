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
  formatPercent,
  getCurrencyByCode,
  parseNumericInput,
  roundTo,
} from '../utils/formatters';

interface YearlyRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  endingBalance: number;
}

interface LoanResult {
  principal: number;
  annualRate: number;
  totalMonths: number;
  monthlyEmi: number;
  totalPayment: number;
  totalInterest: number;
  interestShare: number;
  schedule: YearlyRow[];
}

function computeLoanEmi(principal: number, annualRate: number, totalMonths: number): LoanResult {
  const monthlyRate = annualRate / 12 / 100;
  let monthlyEmi: number;

  if (monthlyRate === 0) {
    monthlyEmi = principal / totalMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, totalMonths);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  let balance = principal;
  const schedule: YearlyRow[] = [];
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let m = 1; m <= totalMonths; m++) {
    const interest = balance * monthlyRate;
    let principalPortion = monthlyEmi - interest;
    if (m === totalMonths || principalPortion > balance) {
      principalPortion = balance;
    }
    balance = Math.max(0, balance - principalPortion);
    yearPrincipal += principalPortion;
    yearInterest += interest;

    if (m % 12 === 0 || m === totalMonths) {
      schedule.push({
        year: Math.ceil(m / 12),
        principalPaid: roundTo(yearPrincipal, 2),
        interestPaid: roundTo(yearInterest, 2),
        totalPaid: roundTo(yearPrincipal + yearInterest, 2),
        endingBalance: roundTo(balance, 2),
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  const totalPayment = roundTo(monthlyEmi * totalMonths, 2);
  const totalInterest = roundTo(Math.max(0, totalPayment - principal), 2);
  const interestShare = totalPayment > 0 ? roundTo((totalInterest / totalPayment) * 100, 2) : 0;

  return {
    principal,
    annualRate,
    totalMonths,
    monthlyEmi: roundTo(monthlyEmi, 2),
    totalPayment,
    totalInterest,
    interestShare,
    schedule,
  };
}

export const BusinessLoanEmiCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [principalInput, setPrincipalInput] = useState('50000');
  const [rateInput, setRateInput] = useState('10.5');
  const [tenureInput, setTenureInput] = useState('3');
  const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LoanResult>(() => computeLoanEmi(50000, 10.5, 36));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const principal = parseNumericInput(principalInput);
    const rate = parseNumericInput(rateInput);
    const tenure = parseNumericInput(tenureInput);

    if ([principal, rate, tenure].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values for loan amount, interest rate, and tenure.');
      return;
    }
    if (principal <= 0) {
      setError('Loan Principal must be greater than zero.');
      return;
    }
    if (rate < 0 || rate > 100) {
      setError('Annual Interest Rate must be between 0% and 100%.');
      return;
    }
    const months = tenureUnit === 'years' ? Math.round(tenure * 12) : Math.round(tenure);
    if (months < 1 || months > 480) {
      setError('Loan tenure must be between 1 month and 480 months (40 years).');
      return;
    }

    setError(null);
    setResult(computeLoanEmi(principal, rate, months));
  };

  const handleReset = () => {
    setPrincipalInput('50000');
    setRateInput('10.5');
    setTenureInput('3');
    setTenureUnit('years');
    setError(null);
    setResult(computeLoanEmi(50000, 10.5, 36));
  };

  const copySummary = `Business Loan EMI Summary (RajBusinessBox)
Loan Principal: ${formatCurrency(result.principal, currency)}
Annual Interest Rate: ${result.annualRate}%
Tenure: ${result.totalMonths} months
Monthly EMI: ${formatCurrency(result.monthlyEmi, currency)}
Total Interest Payable: ${formatCurrency(result.totalInterest, currency)}
Total Repayment Amount: ${formatCurrency(result.totalPayment, currency)}`;

  const principalBarPct = Math.max(0, Math.min(100, 100 - result.interestShare));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleCalculate}
          className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
        >
          <h2 className="text-base font-bold text-[#172033] dark:text-white">Loan Parameters</h2>

          <CurrencySelector value={currency} onChange={setCurrency} />

          <NumberField
            id="emi-principal"
            label="Loan Principal Amount"
            value={principalInput}
            onChange={setPrincipalInput}
            prefix={symbol}
            placeholder="50000"
          />

          <NumberField
            id="emi-rate"
            label="Annual Interest Rate"
            value={rateInput}
            onChange={setRateInput}
            suffix="% p.a."
            placeholder="10.5"
          />

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="emi-tenure" className="text-xs font-semibold text-[#172033] dark:text-slate-200">
                Loan Tenure
              </label>
              <div className="inline-flex rounded-lg bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 p-0.5">
                <button
                  type="button"
                  onClick={() => setTenureUnit('years')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                    tenureUnit === 'years'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#68758A] dark:text-slate-400'
                  }`}
                >
                  Years
                </button>
                <button
                  type="button"
                  onClick={() => setTenureUnit('months')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                    tenureUnit === 'months'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#68758A] dark:text-slate-400'
                  }`}
                >
                  Months
                </button>
              </div>
            </div>
            <input
              id="emi-tenure"
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              value={tenureInput}
              onChange={(e) => setTenureInput(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-numeric text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
          </div>

          <ValidationBanner message={error} />

          <ActionButtons onReset={handleReset} calculateLabel="Calculate EMI" />
        </form>

        <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
            <div>
              <h2 className="text-base font-bold text-[#172033] dark:text-white">Repayment Summary</h2>
              <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
                {result.totalMonths} monthly installments at {result.annualRate}% p.a.
              </p>
            </div>
            <CopyResultButton text={copySummary} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Monthly EMI</div>
              <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                {formatCurrency(result.monthlyEmi, currency)}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Total Interest Cost</div>
              <div className="mt-1.5 text-3xl font-numeric font-bold text-[#F59E0B] dark:text-[#FCD34D]">
                {formatCurrency(result.totalInterest, currency)}
              </div>
            </div>
          </div>

          <div className="my-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#68758A] dark:text-slate-400 mb-2">
              <span>Principal ({formatPercent(principalBarPct)})</span>
              <span>Interest ({formatPercent(result.interestShare)})</span>
            </div>
            <div className="h-3 w-full rounded-full bg-[#E3EAF4] dark:bg-slate-800 overflow-hidden flex">
              <div style={{ width: `${principalBarPct}%` }} className="h-full bg-[#1D4ED8]" />
              <div style={{ width: `${result.interestShare}%` }} className="h-full bg-[#F59E0B]" />
            </div>
          </div>

          <div>
            <ResultMetricRow label="Principal Loan Amount" value={formatCurrency(result.principal, currency)} />
            <ResultMetricRow label="Total Interest Payable" value={formatCurrency(result.totalInterest, currency)} />
            <ResultMetricRow
              label="Total Repayment (Principal + Interest)"
              value={formatCurrency(result.totalPayment, currency)}
              emphasis="primary"
            />
          </div>
        </div>
      </div>

      {/* Yearly Amortization Schedule */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <h3 className="text-base font-bold text-[#172033] dark:text-white mb-4">
          Yearly Amortization Schedule
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E3EAF4] dark:border-slate-700 text-xs font-semibold text-[#68758A] dark:text-slate-400">
                <th className="py-2.5 pr-4">Year</th>
                <th className="py-2.5 px-4 text-right">Principal Paid</th>
                <th className="py-2.5 px-4 text-right">Interest Paid</th>
                <th className="py-2.5 px-4 text-right">Total Paid</th>
                <th className="py-2.5 pl-4 text-right">Ending Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EAF4]/70 dark:divide-slate-700/60 text-sm font-numeric">
              {result.schedule.map((row) => (
                <tr key={row.year} className="hover:bg-[#F5F8FF]/60 dark:hover:bg-[#101827]/40">
                  <td className="py-2.5 pr-4 font-sans font-semibold text-[#172033] dark:text-white">
                    Year {row.year}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#172033] dark:text-slate-200">
                    {formatCurrency(row.principalPaid, currency)}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#F59E0B] dark:text-[#FCD34D]">
                    {formatCurrency(row.interestPaid, currency)}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#172033] dark:text-slate-200">
                    {formatCurrency(row.totalPaid, currency)}
                  </td>
                  <td className="py-2.5 pl-4 text-right font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    {formatCurrency(row.endingBalance, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
