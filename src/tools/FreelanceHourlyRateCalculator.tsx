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

interface FreelanceRateResult {
  workingWeeks: number;
  annualBillableHours: number;
  preTaxIncomeNeeded: number;
  requiredGrossRevenue: number;
  minimumHourlyRate: number;
  recommendedHourlyRate: number;
  dayRate8h: number;
  weeklyRetainer: number;
  monthlyRevenueTarget: number;
}

function computeFreelanceRate(
  targetNet: number,
  annualOverhead: number,
  taxRatePct: number,
  profitBufferPct: number,
  weeklyBillableHours: number,
  weeksOff: number
): FreelanceRateResult {
  const workingWeeks = Math.max(1, 52 - weeksOff);
  const annualBillableHours = roundTo(workingWeeks * weeklyBillableHours, 1);
  const preTaxIncomeNeeded = roundTo(targetNet / (1 - taxRatePct / 100), 2);
  const baseGrossRevenue = roundTo(preTaxIncomeNeeded + annualOverhead, 2);
  const requiredGrossRevenue = roundTo(baseGrossRevenue * (1 + profitBufferPct / 100), 2);

  const minimumHourlyRate = roundTo(baseGrossRevenue / annualBillableHours, 2);
  const recommendedHourlyRate = roundTo(requiredGrossRevenue / annualBillableHours, 2);
  const dayRate8h = roundTo(recommendedHourlyRate * 8, 2);
  const weeklyRetainer = roundTo(recommendedHourlyRate * weeklyBillableHours, 2);
  const monthlyRevenueTarget = roundTo(requiredGrossRevenue / 12, 2);

  return {
    workingWeeks,
    annualBillableHours,
    preTaxIncomeNeeded,
    requiredGrossRevenue,
    minimumHourlyRate,
    recommendedHourlyRate,
    dayRate8h,
    weeklyRetainer,
    monthlyRevenueTarget,
  };
}

export const FreelanceHourlyRateCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [targetNetInput, setTargetNetInput] = useState('75000');
  const [overheadInput, setOverheadInput] = useState('8000');
  const [taxInput, setTaxInput] = useState('25');
  const [bufferInput, setBufferInput] = useState('10');
  const [hoursInput, setHoursInput] = useState('28');
  const [weeksOffInput, setWeeksOffInput] = useState('4');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FreelanceRateResult>(() =>
    computeFreelanceRate(75000, 8000, 25, 10, 28, 4)
  );

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const targetNet = parseNumericInput(targetNetInput);
    const overhead = parseNumericInput(overheadInput || '0');
    const tax = parseNumericInput(taxInput || '0');
    const buffer = parseNumericInput(bufferInput || '0');
    const hours = parseNumericInput(hoursInput);
    const weeksOff = parseNumericInput(weeksOffInput || '0');

    if ([targetNet, overhead, tax, buffer, hours, weeksOff].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values across all inputs.');
      return;
    }
    if (targetNet <= 0 || overhead < 0 || buffer < 0) {
      setError('Desired net income must be positive; expenses and profit buffer cannot be negative.');
      return;
    }
    if (tax < 0 || tax >= 85) {
      setError('Effective tax rate must be between 0% and 84%.');
      return;
    }
    if (hours <= 0 || hours > 80) {
      setError('Weekly billable hours must be between 1 and 80.');
      return;
    }
    if (weeksOff < 0 || weeksOff >= 52) {
      setError('Weeks off per year must be between 0 and 51.');
      return;
    }

    setError(null);
    setResult(computeFreelanceRate(targetNet, overhead, tax, buffer, hours, weeksOff));
  };

  const handleReset = () => {
    setTargetNetInput('75000');
    setOverheadInput('8000');
    setTaxInput('25');
    setBufferInput('10');
    setHoursInput('28');
    setWeeksOffInput('4');
    setError(null);
    setResult(computeFreelanceRate(75000, 8000, 25, 10, 28, 4));
  };

  const copySummary = `Freelance Rate Calculation (RajBusinessBox)
Recommended Hourly Rate: ${formatCurrency(result.recommendedHourlyRate, currency)}/hr
Minimum Break-Even Rate (no buffer): ${formatCurrency(result.minimumHourlyRate, currency)}/hr
Suggested Day Rate (8 hrs): ${formatCurrency(result.dayRate8h, currency)}/day
Weekly Retainer Rate: ${formatCurrency(result.weeklyRetainer, currency)}/week
Annual Billable Hours: ${result.annualBillableHours} hrs (${result.workingWeeks} working weeks)
Annual Gross Revenue Target: ${formatCurrency(result.requiredGrossRevenue, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
      >
        <h2 className="text-base font-bold text-[#172033] dark:text-white">Income Goals &amp; Billable Schedule</h2>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <NumberField
          id="fl-net"
          label="Desired Annual Net Take-Home Income"
          value={targetNetInput}
          onChange={setTargetNetInput}
          prefix={symbol}
          placeholder="75000"
        />

        <NumberField
          id="fl-overhead"
          label="Annual Business Expenses / Overhead"
          value={overheadInput}
          onChange={setOverheadInput}
          prefix={symbol}
          placeholder="8000"
          helperText="Software, hardware, insurance, coworking, accounting."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="fl-tax"
            label="Effective Tax Rate"
            value={taxInput}
            onChange={setTaxInput}
            suffix="%"
            placeholder="25"
          />
          <NumberField
            id="fl-buffer"
            label="Profit / Risk Buffer"
            value={bufferInput}
            onChange={setBufferInput}
            suffix="%"
            placeholder="10"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="fl-hours"
            label="Billable Hours / Week"
            value={hoursInput}
            onChange={setHoursInput}
            suffix="hrs"
            placeholder="28"
          />
          <NumberField
            id="fl-weeks"
            label="Weeks Off / Year"
            value={weeksOffInput}
            onChange={setWeeksOffInput}
            suffix="wks"
            placeholder="4"
          />
        </div>

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Hourly Rate" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Recommended Billing Rates</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Based on {result.annualBillableHours.toLocaleString('en-US')} billable hours across {result.workingWeeks} working weeks
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Recommended Hourly Rate</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {formatCurrency(result.recommendedHourlyRate, currency)}
              <span className="text-sm font-medium text-[#68758A] dark:text-slate-400">/hr</span>
            </div>
            <div className="mt-1 text-xs font-numeric text-[#68758A] dark:text-slate-400">
              Minimum floor: {formatCurrency(result.minimumHourlyRate, currency)}/hr
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Day Rate (8 Billable Hrs)</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-emerald-700 dark:text-emerald-400">
              {formatCurrency(result.dayRate8h, currency)}
            </div>
            <div className="mt-1 text-xs font-numeric text-[#68758A] dark:text-slate-400">
              Weekly retainer: {formatCurrency(result.weeklyRetainer, currency)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow
            label="Annual Billable Hours"
            value={`${result.annualBillableHours.toLocaleString('en-US')} hrs`}
            sublabel={`${result.workingWeeks} working weeks per year`}
          />
          <ResultMetricRow
            label="Pre-Tax Personal Income Needed"
            value={formatCurrency(result.preTaxIncomeNeeded, currency)}
          />
          <ResultMetricRow
            label="Required Annual Gross Billing"
            value={formatCurrency(result.requiredGrossRevenue, currency)}
            emphasis="primary"
          />
          <ResultMetricRow
            label="Average Monthly Revenue Target"
            value={formatCurrency(result.monthlyRevenueTarget, currency)}
          />
        </div>
      </div>
    </div>
  );
};
