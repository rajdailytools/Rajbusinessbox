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

interface EcomResult {
  grossRevenue: number;
  feeAmount: number;
  returnAmount: number;
  totalCosts: number;
  contributionBeforeAds: number;
  netProfit: number;
  netMargin: number;
  breakEvenRoas: number | null;
}

function computeEcom(
  price: number,
  shipCharged: number,
  cogs: number,
  shipPaid: number,
  feePct: number,
  adCost: number,
  returnPct: number
): EcomResult {
  const grossRevenue = roundTo(price + shipCharged, 4);
  const feeAmount = roundTo(grossRevenue * (feePct / 100), 4);
  const returnAmount = roundTo(grossRevenue * (returnPct / 100), 4);
  const contributionBeforeAds = roundTo(grossRevenue - cogs - shipPaid - feeAmount - returnAmount, 4);
  const totalCosts = roundTo(cogs + shipPaid + feeAmount + returnAmount + adCost, 4);
  const netProfit = roundTo(grossRevenue - totalCosts, 4);
  const netMargin = grossRevenue > 0 ? roundTo((netProfit / grossRevenue) * 100, 2) : 0;
  const breakEvenRoas = contributionBeforeAds > 0 ? roundTo(grossRevenue / contributionBeforeAds, 2) : null;
  return {
    grossRevenue,
    feeAmount,
    returnAmount,
    totalCosts,
    contributionBeforeAds,
    netProfit,
    netMargin,
    breakEvenRoas,
  };
}

export const EcommerceProfitCalculator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [price, setPrice] = useState('59');
  const [shipCharged, setShipCharged] = useState('5');
  const [cogs, setCogs] = useState('18');
  const [shipPaid, setShipPaid] = useState('7.5');
  const [feePct, setFeePct] = useState('12');
  const [adCost, setAdCost] = useState('11');
  const [returnPct, setReturnPct] = useState('4');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EcomResult>(() => computeEcom(59, 5, 18, 7.5, 12, 11, 4));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const vals = [price, shipCharged, cogs, shipPaid, feePct, adCost, returnPct].map((v) =>
      parseNumericInput(v || '0')
    );
    if (vals.some(Number.isNaN)) {
      setError('Enter valid numbers across all order economics fields.');
      return;
    }
    const [p, sc, c, sp, fp, ad, rp] = vals;
    if (p <= 0 || sc < 0 || c < 0 || sp < 0 || ad < 0 || fp < 0 || fp >= 100 || rp < 0 || rp >= 100) {
      setError('Selling price must be positive; percentages must stay between 0% and 99.9%.');
      return;
    }
    setError(null);
    setResult(computeEcom(p, sc, c, sp, fp, ad, rp));
  };

  const handleReset = () => {
    setPrice('59');
    setShipCharged('5');
    setCogs('18');
    setShipPaid('7.5');
    setFeePct('12');
    setAdCost('11');
    setReturnPct('4');
    setError(null);
    setResult(computeEcom(59, 5, 18, 7.5, 12, 11, 4));
  };

  const copySummary = `E-Commerce Order Profit (RajBusinessBox)
Gross Order Revenue: ${formatCurrency(result.grossRevenue, currency, decimals)}
Total Costs (COGS + Fulfillment + Fees + Returns + Ads): ${formatCurrency(result.totalCosts, currency, decimals)}
Net Profit / Order: ${formatCurrency(result.netProfit, currency, decimals)}
Net Order Margin: ${formatPercent(result.netMargin)}
Break-Even ROAS: ${result.breakEvenRoas !== null ? `${result.breakEvenRoas.toFixed(2)}x` : 'N/A'}`;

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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberField id="ec-price" label="Product Price" value={price} onChange={setPrice} prefix={symbol} />
          <NumberField id="ec-shipc" label="Shipping Charged" value={shipCharged} onChange={setShipCharged} prefix={symbol} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberField id="ec-cogs" label="Unit COGS" value={cogs} onChange={setCogs} prefix={symbol} />
          <NumberField id="ec-shipp" label="Shipping & Pack Cost" value={shipPaid} onChange={setShipPaid} prefix={symbol} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberField id="ec-fee" label="Platform + Gateway Fee" value={feePct} onChange={setFeePct} suffix="%" />
          <NumberField id="ec-ret" label="Return Allowance" value={returnPct} onChange={setReturnPct} suffix="%" />
        </div>
        <NumberField id="ec-ad" label="Ad Cost per Order (CPA)" value={adCost} onChange={setAdCost} prefix={symbol} />
        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Calculate Order Profit" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">Per-Order Unit Economics</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              Net profit after fulfillment, fees, ads, and return drag
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Net Profit / Order</div>
            <div
              className={`mt-1.5 text-2xl font-numeric font-bold ${
                result.netProfit >= 0 ? 'text-[#059669] dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatCurrency(result.netProfit, currency, decimals)}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Net Margin</div>
            <div className="mt-1.5 text-2xl font-numeric font-bold text-[#14213D] dark:text-white">
              {formatPercent(result.netMargin)}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Break-Even ROAS</div>
            <div className="mt-1.5 text-2xl font-numeric font-bold text-[#B4830E] dark:text-[#EAB308]">
              {result.breakEvenRoas !== null ? `${result.breakEvenRoas.toFixed(2)}x` : 'N/A'}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Gross Order Revenue" value={formatCurrency(result.grossRevenue, currency, decimals)} />
          <ResultMetricRow label="Marketplace & Payment Fees" value={formatCurrency(result.feeAmount, currency, decimals)} />
          <ResultMetricRow label="Return / Refund Allowance" value={formatCurrency(result.returnAmount, currency, decimals)} />
          <ResultMetricRow
            label="Contribution Before Ads"
            value={formatCurrency(result.contributionBeforeAds, currency, decimals)}
          />
          <ResultMetricRow
            label="Total All-In Order Costs"
            value={formatCurrency(result.totalCosts, currency, decimals)}
          />
          <ResultMetricRow
            label="Net Profit per Order"
            value={formatCurrency(result.netProfit, currency, decimals)}
            emphasis={result.netProfit >= 0 ? 'positive' : 'negative'}
          />
        </div>
      </div>
    </div>
  );
};
