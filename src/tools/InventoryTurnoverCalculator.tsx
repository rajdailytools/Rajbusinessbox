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

interface InvResult {
  averageInventory: number;
  turnoverRatio: number;
  dsiDays: number;
  periodDays: number;
  cogs: number;
}

function computeInventory(cogs: number, startInv: number, endInv: number, days: number): InvResult {
  const averageInventory = roundTo((startInv + endInv) / 2, 4);
  const turnoverRatio = averageInventory > 0 ? roundTo(cogs / averageInventory, 2) : 0;
  const dsiDays = turnoverRatio > 0 ? roundTo(days / turnoverRatio, 1) : 0;
  return { averageInventory, turnoverRatio, dsiDays, periodDays: days, cogs };
}

export const InventoryTurnoverCalculator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [cogs, setCogs] = useState('180000');
  const [startInv, setStartInv] = useState('32000');
  const [endInv, setEndInv] = useState('28000');
  const [days, setDays] = useState('365');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<InvResult>(() => computeInventory(180000, 32000, 28000, 365));

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const c = parseNumericInput(cogs);
    const s = parseNumericInput(startInv);
    const en = parseNumericInput(endInv);
    const d = parseNumericInput(days);
    if ([c, s, en, d].some(Number.isNaN)) {
      setError('Enter valid numbers across all inventory fields.');
      return;
    }
    if (c < 0 || s < 0 || en < 0 || s + en <= 0 || d <= 0) {
      setError('Average Inventory and Period Days must be greater than zero.');
      return;
    }
    setError(null);
    setResult(computeInventory(c, s, en, d));
  };

  const handleReset = () => {
    setCogs('180000');
    setStartInv('32000');
    setEndInv('28000');
    setDays('365');
    setError(null);
    setResult(computeInventory(180000, 32000, 28000, 365));
  };

  const copySummary = `Inventory Turnover Summary (RajBusinessBox)
COGS: ${formatCurrency(result.cogs, currency, decimals)}
Average Inventory: ${formatCurrency(result.averageInventory, currency, decimals)}
Inventory Turnover Ratio: ${result.turnoverRatio.toFixed(2)}x
Days Sales of Inventory (DSI): ${result.dsiDays.toFixed(1)} days (based on ${result.periodDays}-day period)`;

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
        <NumberField id="inv-cogs" label="Cost of Goods Sold (COGS)" value={cogs} onChange={setCogs} prefix={symbol} />
        <NumberField id="inv-start" label="Beginning Inventory (at Cost)" value={startInv} onChange={setStartInv} prefix={symbol} />
        <NumberField id="inv-end" label="Ending Inventory (at Cost)" value={endInv} onChange={setEndInv} prefix={symbol} />
        <NumberField
          id="inv-days"
          label="Measurement Period"
          value={days}
          onChange={setDays}
          suffix="days"
          step="1"
          helperText="365 = annual, 90 = quarter, 30 = month."
        />
        <ValidationBanner message={error} />
        <ActionButtons onReset={handleReset} calculateLabel="Calculate Turnover" />
      </form>

      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">Stock Velocity Metrics</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              How fast inventory sells and converts back into cash
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Turnover Ratio</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#14213D] dark:text-[#EAB308]">
              {result.turnoverRatio.toFixed(2)}x
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">Cycles per {result.periodDays} days</div>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">Days Sales of Inventory</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#059669] dark:text-emerald-400">
              {result.dsiDays.toFixed(1)} days
            </div>
            <div className="mt-1 text-xs text-[#64748B] dark:text-slate-400">Average stock holding duration</div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="COGS (Period Total)" value={formatCurrency(result.cogs, currency, decimals)} />
          <ResultMetricRow label="Average Inventory Value" value={formatCurrency(result.averageInventory, currency, decimals)} />
          <ResultMetricRow label="Inventory Turnover Ratio" value={`${result.turnoverRatio.toFixed(2)}x`} emphasis="primary" />
        </div>
      </div>
    </div>
  );
};
