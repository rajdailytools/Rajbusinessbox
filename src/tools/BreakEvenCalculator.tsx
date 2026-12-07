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
  formatNumber,
  formatPercent,
  getCurrencyByCode,
  parseNumericInput,
  roundTo,
} from '../utils/formatters';

interface BreakEvenResult {
  fixedCosts: number;
  pricePerUnit: number;
  variableCost: number;
  targetProfit: number;
  contributionMargin: number;
  contributionRatio: number;
  breakEvenUnitsExact: number;
  breakEvenUnitsWhole: number;
  breakEvenRevenue: number;
  targetUnitsWhole: number;
  targetRevenue: number;
}

function computeBreakEven(
  fixedCosts: number,
  pricePerUnit: number,
  variableCost: number,
  targetProfit: number
): BreakEvenResult {
  const contributionMargin = roundTo(pricePerUnit - variableCost, 4);
  const contributionRatio = roundTo((contributionMargin / pricePerUnit) * 100, 2);
  const breakEvenUnitsExact = roundTo(fixedCosts / contributionMargin, 2);
  const breakEvenUnitsWhole = Math.ceil(fixedCosts / contributionMargin);
  const breakEvenRevenue = roundTo(breakEvenUnitsExact * pricePerUnit, 2);
  const targetUnitsWhole = Math.ceil((fixedCosts + targetProfit) / contributionMargin);
  const targetRevenue = roundTo(targetUnitsWhole * pricePerUnit, 2);

  return {
    fixedCosts,
    pricePerUnit,
    variableCost,
    targetProfit,
    contributionMargin,
    contributionRatio,
    breakEvenUnitsExact,
    breakEvenUnitsWhole,
    breakEvenRevenue,
    targetUnitsWhole,
    targetRevenue,
  };
}

export const BreakEvenCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [fixedInput, setFixedInput] = useState('12000');
  const [priceInput, setPriceInput] = useState('80');
  const [variableInput, setVariableInput] = useState('32');
  const [targetProfitInput, setTargetProfitInput] = useState('5000');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BreakEvenResult>(() => computeBreakEven(12000, 80, 32, 5000));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const fixed = parseNumericInput(fixedInput);
    const price = parseNumericInput(priceInput);
    const variable = parseNumericInput(variableInput);
    const target = parseNumericInput(targetProfitInput || '0');

    if ([fixed, price, variable, target].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values for all fields.');
      return;
    }
    if (fixed < 0 || variable < 0 || target < 0 || price <= 0) {
      setError('Costs and target profit cannot be negative, and Selling Price must be greater than zero.');
      return;
    }
    if (price <= variable) {
      setError('Selling Price per Unit must exceed Variable Cost per Unit to reach break-even.');
      return;
    }

    setError(null);
    setResult(computeBreakEven(fixed, price, variable, target));
  };

  const handleReset = () => {
    setFixedInput('12000');
    setPriceInput('80');
    setVariableInput('32');
    setTargetProfitInput('5000');
    setError(null);
    setResult(computeBreakEven(12000, 80, 32, 5000));
  };

  const copySummary = `Break-Even Analysis (RajBusinessBox)
Fixed Costs: ${formatCurrency(result.fixedCosts, currency)}
Selling Price / Unit: ${formatCurrency(result.pricePerUnit, currency)}
Variable Cost / Unit: ${formatCurrency(result.variableCost, currency)}
Contribution Margin: ${formatCurrency(result.contributionMargin, currency)} (${formatPercent(result.contributionRatio)})
Break-Even Point: ${result.breakEvenUnitsWhole} units (${formatNumber(result.breakEvenUnitsExact)} exact)
Break-Even Revenue: ${formatCurrency(result.breakEvenRevenue, currency)}
Units for ${formatCurrency(result.targetProfit, currency)} Target Profit: ${result.targetUnitsWhole} units (${formatCurrency(result.targetRevenue, currency)})`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
      >
        <h2 className="text-base font-bold text-[#172033] dark:text-white">Cost &amp; Unit Price Inputs</h2>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <NumberField
          id="be-fixed"
          label="Total Fixed Costs (Period)"
          value={fixedInput}
          onChange={setFixedInput}
          prefix={symbol}
          placeholder="12000"
          helperText="Rent, fixed salaries, insurance, equipment leases."
        />

        <NumberField
          id="be-price"
          label="Selling Price per Unit"
          value={priceInput}
          onChange={setPriceInput}
          prefix={symbol}
          placeholder="80"
        />

        <NumberField
          id="be-variable"
          label="Variable Cost per Unit"
          value={variableInput}
          onChange={setVariableInput}
          prefix={symbol}
          placeholder="32"
          helperText="Direct material, packaging, shipping, commissions per unit."
        />

        <NumberField
          id="be-target"
          label="Optional Target Profit"
          value={targetProfitInput}
          onChange={setTargetProfitInput}
          prefix={symbol}
          placeholder="5000"
          helperText="See units required to earn a specific profit beyond break-even."
        />

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Break-Even" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Break-Even Threshold</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Minimum sales volume and revenue required to cover all costs
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Break-Even Units</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {result.breakEvenUnitsWhole.toLocaleString('en-US')} units
            </div>
            <div className="mt-1 text-xs font-numeric text-[#68758A] dark:text-slate-400">
              Exact mathematical value: {formatNumber(result.breakEvenUnitsExact)} units
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Break-Even Revenue</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#172033] dark:text-white">
              {formatCurrency(result.breakEvenRevenue, currency)}
            </div>
            <div className="mt-1 text-xs text-[#68758A] dark:text-slate-400">
              Zero profit, zero loss threshold
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow
            label="Contribution Margin per Unit"
            value={formatCurrency(result.contributionMargin, currency)}
            sublabel="Selling price minus variable unit cost"
            emphasis="positive"
          />
          <ResultMetricRow
            label="Contribution Margin Ratio"
            value={formatPercent(result.contributionRatio)}
            sublabel="Share of each sale available to pay fixed costs"
          />
          {result.targetProfit > 0 && (
            <>
              <ResultMetricRow
                label={`Units Needed for ${formatCurrency(result.targetProfit, currency)} Profit`}
                value={`${result.targetUnitsWhole.toLocaleString('en-US')} units`}
                emphasis="primary"
              />
              <ResultMetricRow
                label="Target Profit Sales Revenue"
                value={formatCurrency(result.targetRevenue, currency)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
