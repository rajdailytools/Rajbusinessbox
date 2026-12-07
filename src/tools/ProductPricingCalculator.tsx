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

interface PricingResult {
  landedCost: number;
  baseSellingPrice: number;
  platformFeeAmount: number;
  taxAmount: number;
  finalCustomerPrice: number;
  netProfitPerUnit: number;
  effectiveMarkup: number;
  targetMargin: number;
  feePercent: number;
  taxPercent: number;
}

function computePricing(
  unitCost: number,
  shipping: number,
  feePercent: number,
  targetMargin: number,
  taxPercent: number
): PricingResult {
  const landedCost = roundTo(unitCost + shipping, 4);
  const denominator = 1 - (targetMargin + feePercent) / 100;
  const baseSellingPrice = roundTo(landedCost / denominator, 2);
  const platformFeeAmount = roundTo((baseSellingPrice * feePercent) / 100, 2);
  const taxAmount = roundTo((baseSellingPrice * taxPercent) / 100, 2);
  const finalCustomerPrice = roundTo(baseSellingPrice + taxAmount, 2);
  const netProfitPerUnit = roundTo(baseSellingPrice - landedCost - platformFeeAmount, 2);
  const effectiveMarkup = landedCost > 0 ? roundTo(((baseSellingPrice - landedCost) / landedCost) * 100, 2) : 0;

  return {
    landedCost,
    baseSellingPrice,
    platformFeeAmount,
    taxAmount,
    finalCustomerPrice,
    netProfitPerUnit,
    effectiveMarkup,
    targetMargin,
    feePercent,
    taxPercent,
  };
}

export const ProductPricingCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [unitCostInput, setUnitCostInput] = useState('18');
  const [shippingInput, setShippingInput] = useState('4');
  const [feeInput, setFeeInput] = useState('10');
  const [marginInput, setMarginInput] = useState('35');
  const [taxInput, setTaxInput] = useState('8');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PricingResult>(() => computePricing(18, 4, 10, 35, 8));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const unitCost = parseNumericInput(unitCostInput);
    const shipping = parseNumericInput(shippingInput || '0');
    const fee = parseNumericInput(feeInput || '0');
    const margin = parseNumericInput(marginInput);
    const tax = parseNumericInput(taxInput || '0');

    if ([unitCost, shipping, fee, margin, tax].some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values for all fields.');
      return;
    }
    if (unitCost < 0 || shipping < 0 || fee < 0 || margin < 0 || tax < 0) {
      setError('Values cannot be negative.');
      return;
    }
    if (unitCost + shipping <= 0) {
      setError('Total product + shipping cost must be greater than zero.');
      return;
    }
    if (margin + fee >= 100) {
      setError('Target Profit Margin (%) plus Marketplace Fee (%) must be strictly less than 100%.');
      return;
    }

    setError(null);
    setResult(computePricing(unitCost, shipping, fee, margin, tax));
  };

  const handleReset = () => {
    setUnitCostInput('18');
    setShippingInput('4');
    setFeeInput('10');
    setMarginInput('35');
    setTaxInput('8');
    setError(null);
    setResult(computePricing(18, 4, 10, 35, 8));
  };

  const copySummary = `Product Pricing Summary (RajBusinessBox)
Total Landed Cost: ${formatCurrency(result.landedCost, currency)}
Pre-Tax Selling Price: ${formatCurrency(result.baseSellingPrice, currency)}
Marketplace / Payment Fee (${result.feePercent}%): ${formatCurrency(result.platformFeeAmount, currency)}
Sales Tax / GST (${result.taxPercent}%): ${formatCurrency(result.taxAmount, currency)}
Final Customer Price: ${formatCurrency(result.finalCustomerPrice, currency)}
Net Profit per Unit: ${formatCurrency(result.netProfitPerUnit, currency)} (${formatPercent(result.targetMargin)} Margin)`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
      >
        <h2 className="text-base font-bold text-[#172033] dark:text-white">Product Cost &amp; Margin Targets</h2>

        <CurrencySelector value={currency} onChange={setCurrency} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="pp-cost"
            label="Product Unit Cost"
            value={unitCostInput}
            onChange={setUnitCostInput}
            prefix={symbol}
            placeholder="18.00"
          />
          <NumberField
            id="pp-ship"
            label="Shipping & Packaging"
            value={shippingInput}
            onChange={setShippingInput}
            prefix={symbol}
            placeholder="4.00"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="pp-margin"
            label="Target Net Margin"
            value={marginInput}
            onChange={setMarginInput}
            suffix="%"
            placeholder="35"
          />
          <NumberField
            id="pp-fee"
            label="Platform / Gateway Fee"
            value={feeInput}
            onChange={setFeeInput}
            suffix="%"
            placeholder="10"
          />
        </div>

        <NumberField
          id="pp-tax"
          label="Sales Tax / VAT / GST"
          value={taxInput}
          onChange={setTaxInput}
          suffix="%"
          placeholder="8"
          helperText="Added on top of the pre-tax selling price."
        />

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Price" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Recommended Selling Price</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Protects target net margin after commissions and fees
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">
              Final Customer Price (Incl. Tax)
            </div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {formatCurrency(result.finalCustomerPrice, currency)}
            </div>
            <div className="mt-1 text-xs font-numeric text-[#68758A] dark:text-slate-400">
              Pre-tax list price: {formatCurrency(result.baseSellingPrice, currency)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Net Profit per Unit</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-emerald-700 dark:text-emerald-400">
              {formatCurrency(result.netProfitPerUnit, currency)}
            </div>
            <div className="mt-1 text-xs font-numeric text-[#68758A] dark:text-slate-400">
              Effective markup on cost: {formatPercent(result.effectiveMarkup)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Total Landed Cost (Product + Shipping)" value={formatCurrency(result.landedCost, currency)} />
          <ResultMetricRow
            label={`Platform & Payment Fees (${result.feePercent}%)`}
            value={formatCurrency(result.platformFeeAmount, currency)}
          />
          <ResultMetricRow
            label="Pre-Tax Selling Price"
            value={formatCurrency(result.baseSellingPrice, currency)}
            emphasis="primary"
          />
          <ResultMetricRow
            label={`Tax / GST / VAT (${result.taxPercent}%)`}
            value={formatCurrency(result.taxAmount, currency)}
          />
          <ResultMetricRow
            label="Final Checkout Price"
            value={formatCurrency(result.finalCustomerPrice, currency)}
          />
        </div>
      </div>
    </div>
  );
};
