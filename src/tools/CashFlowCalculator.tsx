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
  getCurrencyByCode,
  parseNumericInput,
  roundTo,
} from '../utils/formatters';

interface CashFlowResult {
  startingCash: number;
  totalInflows: number;
  totalOutflows: number;
  netCashFlow: number;
  endingCash: number;
  coverageRatio: number | null;
  runwayMonths: number | null;
}

function computeCashFlow(
  startingCash: number,
  salesInflow: number,
  receivablesInflow: number,
  otherInflow: number,
  inventoryOut: number,
  payrollOut: number,
  rentOpsOut: number,
  debtOtherOut: number
): CashFlowResult {
  const totalInflows = roundTo(salesInflow + receivablesInflow + otherInflow, 2);
  const totalOutflows = roundTo(inventoryOut + payrollOut + rentOpsOut + debtOtherOut, 2);
  const netCashFlow = roundTo(totalInflows - totalOutflows, 2);
  const endingCash = roundTo(startingCash + netCashFlow, 2);
  const coverageRatio = totalOutflows > 0 ? roundTo(totalInflows / totalOutflows, 2) : null;
  const runwayMonths =
    netCashFlow < 0 && startingCash > 0 ? roundTo(startingCash / Math.abs(netCashFlow), 1) : null;

  return {
    startingCash,
    totalInflows,
    totalOutflows,
    netCashFlow,
    endingCash,
    coverageRatio,
    runwayMonths,
  };
}

export const CashFlowCalculator: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [startingCash, setStartingCash] = useState('18000');
  const [salesInflow, setSalesInflow] = useState('28000');
  const [receivablesInflow, setReceivablesInflow] = useState('5500');
  const [otherInflow, setOtherInflow] = useState('1000');
  const [inventoryOut, setInventoryOut] = useState('11200');
  const [payrollOut, setPayrollOut] = useState('10500');
  const [rentOpsOut, setRentOpsOut] = useState('5000');
  const [debtOtherOut, setDebtOtherOut] = useState('2500');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CashFlowResult>(() =>
    computeCashFlow(18000, 28000, 5500, 1000, 11200, 10500, 5000, 2500)
  );

  const symbol = getCurrencyByCode(currency).symbol;

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const vals = [
      startingCash,
      salesInflow,
      receivablesInflow,
      otherInflow,
      inventoryOut,
      payrollOut,
      rentOpsOut,
      debtOtherOut,
    ].map((v) => parseNumericInput(v || '0'));

    if (vals.some((n) => Number.isNaN(n))) {
      setError('Please enter valid numeric values for all cash flow fields.');
      return;
    }
    if (vals.slice(1).some((n) => n < 0)) {
      setError('Cash inflows and outflows should be entered as zero or positive amounts.');
      return;
    }

    setError(null);
    setResult(
      computeCashFlow(vals[0], vals[1], vals[2], vals[3], vals[4], vals[5], vals[6], vals[7])
    );
  };

  const handleReset = () => {
    setStartingCash('18000');
    setSalesInflow('28000');
    setReceivablesInflow('5500');
    setOtherInflow('1000');
    setInventoryOut('11200');
    setPayrollOut('10500');
    setRentOpsOut('5000');
    setDebtOtherOut('2500');
    setError(null);
    setResult(computeCashFlow(18000, 28000, 5500, 1000, 11200, 10500, 5000, 2500));
  };

  const copySummary = `Business Cash Flow Summary (RajBusinessBox)
Starting Cash Balance: ${formatCurrency(result.startingCash, currency)}
Total Cash Inflows: ${formatCurrency(result.totalInflows, currency)}
Total Cash Outflows: ${formatCurrency(result.totalOutflows, currency)}
Net Cash Flow: ${formatCurrency(result.netCashFlow, currency)}
Ending Cash Balance: ${formatCurrency(result.endingCash, currency)}
Cash Coverage Ratio: ${result.coverageRatio !== null ? `${formatNumber(result.coverageRatio)}x` : 'N/A'}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleCalculate}
        className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CurrencySelector value={currency} onChange={setCurrency} />
          <NumberField
            id="cf-start"
            label="Starting Cash Balance"
            value={startingCash}
            onChange={setStartingCash}
            prefix={symbol}
            min="-1000000000"
          />
        </div>

        <div className="pt-2 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <h3 className="text-sm font-bold text-[#172033] dark:text-white mb-3">Cash Inflows (Receipts)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <NumberField
              id="cf-sales"
              label="Cash Sales"
              value={salesInflow}
              onChange={setSalesInflow}
              prefix={symbol}
            />
            <NumberField
              id="cf-ar"
              label="Receivables Collected"
              value={receivablesInflow}
              onChange={setReceivablesInflow}
              prefix={symbol}
            />
            <NumberField
              id="cf-other-in"
              label="Other Inflows"
              value={otherInflow}
              onChange={setOtherInflow}
              prefix={symbol}
            />
          </div>
        </div>

        <div className="pt-2 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <h3 className="text-sm font-bold text-[#172033] dark:text-white mb-3">Cash Outflows (Payments)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <NumberField
              id="cf-inv"
              label="Inventory & Suppliers"
              value={inventoryOut}
              onChange={setInventoryOut}
              prefix={symbol}
            />
            <NumberField
              id="cf-pay"
              label="Payroll & Contractors"
              value={payrollOut}
              onChange={setPayrollOut}
              prefix={symbol}
            />
            <NumberField
              id="cf-ops"
              label="Rent, Utilities & Ops"
              value={rentOpsOut}
              onChange={setRentOpsOut}
              prefix={symbol}
            />
            <NumberField
              id="cf-debt"
              label="Loans, Taxes & Other"
              value={debtOtherOut}
              onChange={setDebtOtherOut}
              prefix={symbol}
            />
          </div>
        </div>

        <ValidationBanner message={error} />

        <ActionButtons onReset={handleReset} calculateLabel="Calculate Cash Flow" />
      </form>

      <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Cash Flow Position</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              {result.netCashFlow >= 0 ? 'Cash flow positive period' : 'Net cash outflow (burn) period'}
            </p>
          </div>
          <CopyResultButton text={copySummary} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Net Cash Flow</div>
            <div
              className={`mt-1.5 text-3xl font-numeric font-bold ${
                result.netCashFlow >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {result.netCashFlow >= 0 ? '+' : ''}
              {formatCurrency(result.netCashFlow, currency)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Ending Cash Balance</div>
            <div className="mt-1.5 text-3xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              {formatCurrency(result.endingCash, currency)}
            </div>
          </div>
        </div>

        <div>
          <ResultMetricRow label="Starting Cash Balance" value={formatCurrency(result.startingCash, currency)} />
          <ResultMetricRow
            label="Total Cash Inflows"
            value={`+${formatCurrency(result.totalInflows, currency)}`}
            emphasis="positive"
          />
          <ResultMetricRow
            label="Total Cash Outflows"
            value={`-${formatCurrency(result.totalOutflows, currency)}`}
            emphasis="negative"
          />
          <ResultMetricRow
            label="Cash Coverage Ratio (Inflows / Outflows)"
            value={result.coverageRatio !== null ? `${formatNumber(result.coverageRatio)}x` : 'N/A'}
            sublabel="Values above 1.00x indicate inflows exceed outflows"
          />
          {result.runwayMonths !== null && (
            <ResultMetricRow
              label="Estimated Cash Runway (at current period burn)"
              value={`${result.runwayMonths} periods`}
              sublabel="Starting cash divided by net cash burn"
              emphasis="negative"
            />
          )}
        </div>
      </div>
    </div>
  );
};
