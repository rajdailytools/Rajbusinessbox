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
import { formatCurrency, formatNumber, parseNumericInput } from '../utils/formatters';

export const StockReorderCalculator: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [dailyUsage, setDailyUsage] = useState('12');
  const [leadTimeDays, setLeadTimeDays] = useState('10');
  const [safetyStock, setSafetyStock] = useState('40');
  const [currentStock, setCurrentStock] = useState('110');
  const [targetCoverDays, setTargetCoverDays] = useState('30');
  const [unitCost, setUnitCost] = useState('18');
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    const usage = parseNumericInput(dailyUsage);
    const lead = parseNumericInput(leadTimeDays);
    const safety = parseNumericInput(safetyStock);
    const current = parseNumericInput(currentStock);
    const targetDays = parseNumericInput(targetCoverDays);
    const cost = parseNumericInput(unitCost);

    if (!Number.isFinite(usage) || usage <= 0 || !Number.isFinite(lead) || lead < 0) return null;

    const safeUnits = Number.isFinite(safety) && safety >= 0 ? safety : 0;
    const leadTimeDemand = usage * lead;
    const rop = leadTimeDemand + safeUnits;
    const onHand = Number.isFinite(current) && current >= 0 ? current : 0;
    const daysRemaining = onHand / usage;
    const needsReorder = onHand <= rop;
    const targetUnits = Number.isFinite(targetDays) && targetDays > 0 ? usage * targetDays + safeUnits : rop;
    const suggestedOrderQty = Math.max(0, Math.ceil(targetUnits - onHand + leadTimeDemand));
    const estOrderValue = Number.isFinite(cost) && cost > 0 ? suggestedOrderQty * cost : null;

    return { leadTimeDemand, rop, onHand, daysRemaining, needsReorder, suggestedOrderQty, estOrderValue };
  }, [dailyUsage, leadTimeDays, safetyStock, currentStock, targetCoverDays, unitCost]);

  const handleCalculate = () => {
    const usage = parseNumericInput(dailyUsage);
    const lead = parseNumericInput(leadTimeDays);
    if (!Number.isFinite(usage) || usage <= 0) {
      setError('Average daily unit sales must be greater than zero.');
      return;
    }
    if (!Number.isFinite(lead) || lead < 0) {
      setError('Supplier lead time must be zero or greater.');
      return;
    }
    setError(null);
  };

  const handleReset = () => {
    setDailyUsage('12');
    setLeadTimeDays('10');
    setSafetyStock('40');
    setCurrentStock('110');
    setTargetCoverDays('30');
    setUnitCost('18');
    setError(null);
  };

  const summary = result
    ? `Stock Reorder Point Summary\nLead Time Demand: ${Math.ceil(result.leadTimeDemand)} units\nReorder Point (ROP): ${Math.ceil(result.rop)} units\nCurrent Stock Cover: ${result.daysRemaining.toFixed(1)} days\nStatus: ${result.needsReorder ? 'Reorder Now' : 'Stock Healthy'}\nSuggested Reorder Qty: ${result.suggestedOrderQty} units${result.estOrderValue !== null ? `\nEst. Restock Value: ${formatCurrency(result.estOrderValue, currency)}` : ''}`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <CurrencySelector value={currency} onChange={setCurrency} id="sr-currency" />
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="sr-usage" label="Avg Daily Sales (Units)" value={dailyUsage} onChange={setDailyUsage} placeholder="12" />
          <NumberField id="sr-lead" label="Lead Time (Days)" value={leadTimeDays} onChange={setLeadTimeDays} step="1" placeholder="10" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="sr-safety" label="Safety Stock (Units)" value={safetyStock} onChange={setSafetyStock} step="1" placeholder="40" />
          <NumberField id="sr-curr" label="Current On-Hand Stock" value={currentStock} onChange={setCurrentStock} step="1" placeholder="110" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <NumberField id="sr-target" label="Target Stock Cover (Days)" value={targetCoverDays} onChange={setTargetCoverDays} step="1" placeholder="30" />
          <NumberField id="sr-cost" label="Unit Cost (Optional)" value={unitCost} onChange={setUnitCost} placeholder="18" />
        </div>
        <ValidationBanner message={error} />
        <ActionButtons onCalculate={handleCalculate} onReset={handleReset} calculateLabel="Calculate ROP" />
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <h2 className="text-base font-bold text-[#172554] dark:text-white">Reorder Trigger &amp; Quantity</h2>
          {summary && <CopyResultButton text={summary} />}
        </div>

        {result ? (
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border text-sm font-semibold ${
              result.needsReorder
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
            }`}>
              {result.needsReorder
                ? `Reorder Alert: Current stock (${Math.round(result.onHand)} units) is at or below your Reorder Point (${Math.ceil(result.rop)} units).`
                : `Stock Healthy: You have ${Math.round(result.onHand - result.rop)} units of buffer above your Reorder Point.`}
            </div>

            <div className="divide-y divide-[#E9D5FF]/60 dark:divide-slate-700/60">
              <ResultMetricRow label="Reorder Point (ROP)" value={`${formatNumber(Math.ceil(result.rop), 0)} units`} emphasis="primary" />
              <ResultMetricRow label="Lead Time Demand" value={`${formatNumber(Math.ceil(result.leadTimeDemand), 0)} units`} />
              <ResultMetricRow label="Estimated Days of Stock Remaining" value={`${result.daysRemaining.toFixed(1)} days`} />
              <ResultMetricRow
                label="Suggested Restock Order Quantity"
                value={`${formatNumber(result.suggestedOrderQty, 0)} units`}
                sublabel="Covers lead time demand plus target coverage"
                emphasis="positive"
              />
              {result.estOrderValue !== null && (
                <ResultMetricRow label="Estimated Purchase Order Cost" value={formatCurrency(result.estOrderValue, currency)} />
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
            Enter positive daily unit sales to calculate reorder triggers.
          </p>
        )}
      </div>
    </div>
  );
};
