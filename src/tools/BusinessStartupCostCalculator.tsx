import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  ActionButtons,
  CopyResultButton,
  CurrencySelector,
  DownloadResultButton,
  NumberField,
  ResultMetricRow,
  ValidationBanner,
} from '../components/CalculatorPrimitives';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { formatCurrency, formatPercent, getCurrencyByCode, parseNumericInput, roundTo } from '../utils/formatters';

interface CostLine {
  id: string;
  label: string;
  amount: string;
}

const DEFAULT_ONE_TIME: CostLine[] = [
  { id: 'ot-1', label: 'Business Registration & Licenses', amount: '1200' },
  { id: 'ot-2', label: 'Equipment, Hardware & Setup', amount: '3500' },
  { id: 'ot-3', label: 'Branding, Website & Launch Setup', amount: '1800' },
  { id: 'ot-4', label: 'Initial Inventory / Deposits', amount: '2000' },
];

const DEFAULT_MONTHLY: CostLine[] = [
  { id: 'mo-1', label: 'Rent / Workspace', amount: '900' },
  { id: 'mo-2', label: 'Software & Subscriptions', amount: '250' },
  { id: 'mo-3', label: 'Marketing & Advertising', amount: '800' },
  { id: 'mo-4', label: 'Utilities, Admin & Misc', amount: '850' },
];

export const BusinessStartupCostCalculator: React.FC = () => {
  const { preferredCurrency, preferredDecimals } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency);
  const [decimals, setDecimals] = useState(preferredDecimals);
  const [oneTime, setOneTime] = useState<CostLine[]>(DEFAULT_ONE_TIME);
  const [monthly, setMonthly] = useState<CostLine[]>(DEFAULT_MONTHLY);
  const [runwayMonths, setRunwayMonths] = useState('6');
  const [contingencyPct, setContingencyPct] = useState('15');
  const [error, setError] = useState<string | null>(null);
  const [newOneTimeLabel, setNewOneTimeLabel] = useState('');
  const [newMonthlyLabel, setNewMonthlyLabel] = useState('');

  const symbol = getCurrencyByCode(currency).symbol;

  const sumLines = (lines: CostLine[]) =>
    roundTo(
      lines.reduce((acc, item) => {
        const val = parseNumericInput(item.amount);
        return acc + (Number.isFinite(val) && val >= 0 ? val : 0);
      }, 0),
      4
    );

  const [snapshot, setSnapshot] = useState(() => ({
    oneTimeTotal: 8500,
    monthlyTotal: 2800,
    runwayTotal: 16800,
    baseCapital: 25300,
    contingency: 3795,
    totalNeeded: 29095,
    runwayMonths: 6,
    contingencyPct: 15,
  }));

  const calculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const months = parseNumericInput(runwayMonths);
    const cont = parseNumericInput(contingencyPct);
    if (Number.isNaN(months) || months < 0 || months > 60) {
      setError('Enter a valid runway period between 0 and 60 months.');
      return;
    }
    if (Number.isNaN(cont) || cont < 0 || cont > 100) {
      setError('Enter a contingency reserve between 0% and 100%.');
      return;
    }
    const oneTimeTotal = sumLines(oneTime);
    const monthlyTotal = sumLines(monthly);
    const runwayTotal = roundTo(monthlyTotal * months, 4);
    const baseCapital = roundTo(oneTimeTotal + runwayTotal, 4);
    const contingency = roundTo(baseCapital * (cont / 100), 4);
    const totalNeeded = roundTo(baseCapital + contingency, 4);
    setError(null);
    setSnapshot({
      oneTimeTotal,
      monthlyTotal,
      runwayTotal,
      baseCapital,
      contingency,
      totalNeeded,
      runwayMonths: months,
      contingencyPct: cont,
    });
  };

  const reset = () => {
    setOneTime(DEFAULT_ONE_TIME);
    setMonthly(DEFAULT_MONTHLY);
    setRunwayMonths('6');
    setContingencyPct('15');
    setError(null);
    setSnapshot({
      oneTimeTotal: 8500,
      monthlyTotal: 2800,
      runwayTotal: 16800,
      baseCapital: 25300,
      contingency: 3795,
      totalNeeded: 29095,
      runwayMonths: 6,
      contingencyPct: 15,
    });
  };

  const addLine = (type: 'oneTime' | 'monthly') => {
    const label = (type === 'oneTime' ? newOneTimeLabel : newMonthlyLabel).trim();
    if (!label) return;
    const item: CostLine = { id: `${type}-${Date.now()}`, label, amount: '0' };
    if (type === 'oneTime') {
      setOneTime((prev) => [...prev, item]);
      setNewOneTimeLabel('');
    } else {
      setMonthly((prev) => [...prev, item]);
      setNewMonthlyLabel('');
    }
  };

  const csvContent = [
    'Type,Line Item,Amount',
    ...oneTime.map((l) => `One-Time,"${l.label.replace(/"/g, '""')}",${parseNumericInput(l.amount) || 0}`),
    ...monthly.map((l) => `Monthly Recurring,"${l.label.replace(/"/g, '""')}",${parseNumericInput(l.amount) || 0}`),
    `Summary,Runway Months,${snapshot.runwayMonths}`,
    `Summary,Base Capital Needed,${snapshot.baseCapital}`,
    `Summary,Contingency (${snapshot.contingencyPct}%),${snapshot.contingency}`,
    `Summary,Total Startup Capital Needed,${snapshot.totalNeeded}`,
  ].join('\n');

  const copyText = `Business Startup Cost Estimate (RajBusinessBox)
Currency: ${currency}
One-Time Launch Costs: ${formatCurrency(snapshot.oneTimeTotal, currency, decimals)}
Monthly Recurring Costs: ${formatCurrency(snapshot.monthlyTotal, currency, decimals)}
Working Capital Runway (${snapshot.runwayMonths} mo): ${formatCurrency(snapshot.runwayTotal, currency, decimals)}
Base Capital Subtotal: ${formatCurrency(snapshot.baseCapital, currency, decimals)}
Contingency Reserve (${formatPercent(snapshot.contingencyPct)}): ${formatCurrency(snapshot.contingency, currency, decimals)}
Total Estimated Capital Needed: ${formatCurrency(snapshot.totalNeeded, currency, decimals)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={calculate}
        className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 space-y-6"
      >
        <CurrencySelector
          value={currency}
          onChange={setCurrency}
          showDecimalsOption
          decimals={decimals}
          onDecimalsChange={setDecimals}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="sc-runway"
            label="Operating Runway"
            value={runwayMonths}
            onChange={setRunwayMonths}
            suffix="months"
            step="1"
            helperText="Months covered before revenue."
          />
          <NumberField
            id="sc-contingency"
            label="Contingency Buffer"
            value={contingencyPct}
            onChange={setContingencyPct}
            suffix="%"
            helperText="Typical safety buffer: 10%–20%."
          />
        </div>

        {/* One-time costs */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-[#14213D] dark:text-white">One-Time Launch Costs</h3>
          {oneTime.map((item) => (
            <div key={item.id} className="flex items-center gap-2">
              <span className="flex-1 text-xs sm:text-sm text-[#14213D] dark:text-slate-200 truncate">
                {item.label}
              </span>
              <div className="relative w-32 shrink-0">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-[#64748B] font-numeric">
                  {symbol}
                </span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={item.amount}
                  aria-label={item.label}
                  onChange={(e) =>
                    setOneTime((prev) =>
                      prev.map((row) => (row.id === item.id ? { ...row, amount: e.target.value } : row))
                    )
                  }
                  className="w-full h-9 pl-7 pr-2.5 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-xs font-numeric text-[#14213D] dark:text-white"
                />
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.label}`}
                onClick={() => setOneTime((prev) => prev.filter((r) => r.id !== item.id))}
                className="p-1.5 text-[#64748B] hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={newOneTimeLabel}
              onChange={(e) => setNewOneTimeLabel(e.target.value)}
              placeholder="Add one-time item..."
              className="flex-1 h-9 px-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-xs text-[#14213D] dark:text-white"
            />
            <button
              type="button"
              onClick={() => addLine('oneTime')}
              className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#1D3557] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>

        {/* Monthly costs */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-[#14213D] dark:text-white">Monthly Recurring Costs</h3>
          {monthly.map((item) => (
            <div key={item.id} className="flex items-center gap-2">
              <span className="flex-1 text-xs sm:text-sm text-[#14213D] dark:text-slate-200 truncate">
                {item.label}
              </span>
              <div className="relative w-32 shrink-0">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-[#64748B] font-numeric">
                  {symbol}
                </span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={item.amount}
                  aria-label={item.label}
                  onChange={(e) =>
                    setMonthly((prev) =>
                      prev.map((row) => (row.id === item.id ? { ...row, amount: e.target.value } : row))
                    )
                  }
                  className="w-full h-9 pl-7 pr-2.5 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-xs font-numeric text-[#14213D] dark:text-white"
                />
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.label}`}
                onClick={() => setMonthly((prev) => prev.filter((r) => r.id !== item.id))}
                className="p-1.5 text-[#64748B] hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={newMonthlyLabel}
              onChange={(e) => setNewMonthlyLabel(e.target.value)}
              placeholder="Add monthly cost item..."
              className="flex-1 h-9 px-3 rounded-lg bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-xs text-[#14213D] dark:text-white"
            />
            <button
              type="button"
              onClick={() => addLine('monthly')}
              className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#1D3557] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>

        <ValidationBanner message={error} />
        <ActionButtons onReset={reset} calculateLabel="Calculate Startup Costs" />
      </form>

      <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#14213D] dark:text-white">Startup Funding Estimate</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
              Planning estimate including {snapshot.runwayMonths}-month runway &amp; {snapshot.contingencyPct}% buffer
            </p>
          </div>
          <div className="flex items-center gap-2">
            <CopyResultButton text={copyText} />
            <DownloadResultButton
              filename="startup-cost-estimate.csv"
              content={csvContent}
              mimeType="text/csv;charset=utf-8"
              label="CSV"
            />
          </div>
        </div>

        <div className="my-5 p-5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700/80">
          <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
            Total Estimated Startup Capital Needed
          </div>
          <div className="mt-1.5 text-3xl sm:text-4xl font-numeric font-bold text-[#14213D] dark:text-[#EAB308]">
            {formatCurrency(snapshot.totalNeeded, currency, decimals)}
          </div>
        </div>

        <div>
          <ResultMetricRow
            label="One-Time Launch Expenses"
            value={formatCurrency(snapshot.oneTimeTotal, currency, decimals)}
          />
          <ResultMetricRow
            label="Monthly Recurring Burn"
            value={formatCurrency(snapshot.monthlyTotal, currency, decimals)}
          />
          <ResultMetricRow
            label={`Working Capital Runway (${snapshot.runwayMonths} mo)`}
            value={formatCurrency(snapshot.runwayTotal, currency, decimals)}
          />
          <ResultMetricRow
            label="Base Capital Subtotal"
            value={formatCurrency(snapshot.baseCapital, currency, decimals)}
          />
          <ResultMetricRow
            label={`Contingency Reserve (${formatPercent(snapshot.contingencyPct)})`}
            value={formatCurrency(snapshot.contingency, currency, decimals)}
            emphasis="gold"
          />
        </div>
      </div>
    </div>
  );
};
