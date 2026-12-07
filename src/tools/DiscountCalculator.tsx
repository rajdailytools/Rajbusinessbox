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

type DiscountType = 'percent' | 'fixed';

interface DiscountResult {
  originalPrice: number;
  primarySavings: number;
  afterPrimary: number;
  secondarySavings: number;
  subtotalAfterDiscounts: number;
  totalSavings: number;
  effectiveDiscountPercent: number;
  taxAmount: number;
  finalPayable: number;
}

function computeDiscount(
  originalPrice: number,
  discountType: DiscountType,
  primaryDiscount: number,
  extraPercent: number,
  taxPercent: number
): DiscountResult {
  const primarySavings =
    discountType === 'percent'
      ? roundTo((originalPrice * primaryDiscount) / 100, 2)
      : roundTo(Math.min(originalPrice, primaryDiscount), 2);
  const afterPrimary = roundTo(Math.max(0, originalPrice - primarySavings), 2);
  const secondarySavings = roundTo((afterPrimary * extraPercent) / 100, 2);
  const subtotalAfterDiscounts = roundTo(Math.max(0, afterPrimary - secondarySavings), 2);
  const totalSavings = roundTo(originalPrice - subtotalAfterDiscounts, 2);
  const effectiveDiscountPercent =
    originalPrice > 0 ? roundTo((totalSavings / originalPrice) * 100, 2) : 0;
  const taxAmount = roundTo((subtotalAfterDiscounts * taxPercent) / 100, 2);
  const finalPayable = roundTo(subtotalAfterDiscounts + taxAmount, 2);

  return {
    originalPrice,
    primarySavings,
    afterPrimary,
    secondarySavings,
    subtotalAfterDiscounts,
    totalSavings,
    effectiveDiscountPercent,
    taxAmount,
    finalPayable,
  };
}

export const DiscountCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [discountType, setDiscountType] = useState<DiscountType>('percent');
  const [priceInput, setPriceInput] = useState('250');
  const [primaryInput, setPrimaryInput] = useState('20');
  const [extraInput, setExtraInput] = useState('10');
  const [taxInput, setTaxInput] = useState('0');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiscountResult>(() => computeDiscount(250, 'percent', 20, 10, 0));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const price = parseNumericInput(priceInput);
    const primary = parseNumericInput(primaryInput);
    const extra = parseNumericInput(extraInput || '0');
    const tax = parseNumericInput(taxInput || '0');

    if ([price, primary, extra, tax].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values.');
      return;
    }
    if (price <= 0) {
      setError('Original Price must be greater than zero.');
      return;
    }
    if (primary < 0 || extra < 0 || tax < 0) {
      setError('Discount and tax rates cannot be negative.');
      return;
    }
    if (discountType === 'percent' && primary > 100) {
      setError('Primary discount percentage cannot exceed 100%.');
      return;
    }
    if (discountType === 'fixed' && primary > price) {
      setError('Fixed discount amount cannot exceed Original Price.');
      return;
    }
    if (extra > 100) {
      setError('Additional stacked discount cannot exceed 100%.');
      return;
    }

    setError(null);
    setResult(computeDiscount(price, discountType, primary, extra, tax));
  };

  const handleReset = () => {
    setDiscountType('percent');
    setPriceInput('250');
    setPrimaryInput('20');
    setExtraInput('10');
    setTaxInput('0');
    setError(null);
    setResult(computeDiscount(250, 'percent', 20, 10, 0));
  };

  const copySummary = `Discount Calculation (RajBusinessBox)
Original Price: ${formatCurrency(result.originalPrice, currency)}
Total Savings: ${formatCurrency(result.totalSavings, currency)} (${formatPercent(result.effectiveDiscountPercent)} off)
Discounted Price (Pre-Tax): ${formatCurrency(result.subtotalAfterDiscounts, currency)}
Tax: ${formatCurrency(result.taxAmount, currency)}
Final Payable Price: ${formatCurrency(result.finalPayable, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
      >
        <h2 className="text-base font-bold text-[#172033] dark:text-white">Discount Configuration</h2>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <NumberField
          id="dc-price"
          label="Original List Price"
          value={priceInput}
          onChange={setPriceInput}
          prefix={symbol}
          placeholder="250.00"
        />

        <div>
          <span className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
            Primary Discount Type
          </span>
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700">
            <button
              type="button"
              onClick={() => setDiscountType('percent')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                discountType === 'percent'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
              }`}
            >
              Percentage (%)
            </button>
            <button
              type="button"
              onClick={() => setDiscountType('fixed')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                discountType === 'fixed'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
              }`}
            >
              Fixed Amount ({symbol})
            </button>
          </div>
        </div>

        <NumberField
          id="dc-primary"
          label={discountType === 'percent' ? 'Primary Discount (%)' : 'Primary Discount Amount'}
          value={primaryInput}
          onChange={setPrimaryInput}
          prefix={discountType === 'fixed' ? symbol : undefined}
          suffix={discountType === 'percent' ? '%' : undefined}
          placeholder="20"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="dc-extra"
            label="Extra Stacked Discount"
            value={extraInput}
            onChange={setExtraInput}
            suffix="%"
            placeholder="10"
            helperText="Applied sequentially."
          />
          <NumberField
            id="dc-tax"
            label="Sales Tax / GST"
            value={taxInput}
            onChange={setTaxInput}
            suffix="%"
            placeholder="0"
          />
        </div>

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Sale Price" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Final Sale Price Summary</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Effective combined discount: {formatPercent(result.effectiveDiscountPercent)}
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Final Payable Price</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {formatCurrency(result.finalPayable, currency)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Total Customer Savings</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-emerald-700 dark:text-emerald-400">
              {formatCurrency(result.totalSavings, currency)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Original Price" value={formatCurrency(result.originalPrice, currency)} />
          <ResultMetricRow label="Primary Discount Saved" value={`-${formatCurrency(result.primarySavings, currency)}`} />
          {result.secondarySavings > 0 && (
            <ResultMetricRow
              label="Additional Stacked Savings"
              value={`-${formatCurrency(result.secondarySavings, currency)}`}
              sublabel={`Applied on ${formatCurrency(result.afterPrimary, currency)}`}
            />
          )}
          <ResultMetricRow
            label="Discounted Subtotal"
            value={formatCurrency(result.subtotalAfterDiscounts, currency)}
          />
          <ResultMetricRow label="Estimated Tax" value={formatCurrency(result.taxAmount, currency)} />
          <ResultMetricRow
            label="Final Payable Total"
            value={formatCurrency(result.finalPayable, currency)}
            emphasis="primary"
          />
        </div>
      </div>
    </div>
  );
};
