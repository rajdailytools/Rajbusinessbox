import React, { useMemo, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  CopyResultButton,
  CurrencySelector,
  NumberField,
  ValidationBanner,
} from '../components/CalculatorPrimitives';
import {
  downloadTextFile,
  formatCurrency,
  formatPercent,
  getCurrencyByCode,
  parseNumericInput,
  roundTo,
} from '../utils/formatters';

interface BudgetRow {
  id: string;
  category: string;
  amount: string;
}

const DEFAULT_ROWS: BudgetRow[] = [
  { id: '1', category: 'Payroll & Contractors', amount: '14000' },
  { id: '2', category: 'Office Rent & Utilities', amount: '3500' },
  { id: '3', category: 'Marketing & Advertising', amount: '4000' },
  { id: '4', category: 'Software & Subscriptions', amount: '1500' },
  { id: '5', category: 'Inventory / Operations', amount: '2000' },
  { id: '6', category: 'Tax & Compliance Reserve', amount: '1000' },
];

export const BusinessBudgetPlanner: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [period, setPeriod] = useState<'Monthly' | 'Quarterly' | 'Annual'>('Monthly');
  const [incomeInput, setIncomeInput] = useState('30000');
  const [rows, setRows] = useState<BudgetRow[]>(DEFAULT_ROWS);
  const [newCategory, setNewCategory] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const symbol = getCurrencyByCode(currency).symbol;

  const summary = useMemo(() => {
    const income = Math.max(0, parseNumericInput(incomeInput || '0') || 0);
    const parsedRows = rows.map((row) => {
      const val = Math.max(0, parseNumericInput(row.amount || '0') || 0);
      return { ...row, numericAmount: roundTo(val, 2) };
    });
    const totalAllocated = roundTo(
      parsedRows.reduce((sum, r) => sum + r.numericAmount, 0),
      2
    );
    const netBalance = roundTo(income - totalAllocated, 2);
    const utilizationPct = income > 0 ? roundTo((totalAllocated / income) * 100, 2) : 0;

    return { income, parsedRows, totalAllocated, netBalance, utilizationPct };
  }, [incomeInput, rows]);

  const handleRowChange = (id: string, field: 'category' | 'amount', value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newCategory.trim();
    const amt = parseNumericInput(newAmount || '0');
    if (!label) {
      setError('Enter a category name before adding a budget item.');
      return;
    }
    if (Number.isNaN(amt) || amt < 0) {
      setError('Enter a valid non-negative amount for the new budget item.');
      return;
    }
    setError(null);
    setRows((prev) => [...prev, { id: `${Date.now()}`, category: label, amount: String(amt) }]);
    setNewCategory('');
    setNewAmount('');
  };

  const handleRemove = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const handleReset = () => {
    setPeriod('Monthly');
    setIncomeInput('30000');
    setRows(DEFAULT_ROWS);
    setNewCategory('');
    setNewAmount('');
    setError(null);
  };

  const handleExportCsv = () => {
    const header = ['Category', `Amount (${currency})`, 'Share of Income (%)'];
    const lines = summary.parsedRows.map((r) => {
      const pct = summary.income > 0 ? roundTo((r.numericAmount / summary.income) * 100, 2) : 0;
      return `"${r.category.replace(/"/g, '""')}",${r.numericAmount.toFixed(2)},${pct.toFixed(2)}%`;
    });
    lines.push(`"TOTAL ALLOCATED",${summary.totalAllocated.toFixed(2)},${summary.utilizationPct.toFixed(2)}%`);
    lines.push(
      `"${summary.netBalance >= 0 ? 'NET SURPLUS' : 'NET DEFICIT'}",${summary.netBalance.toFixed(2)},""`
    );
    downloadTextFile(
      `rajbusinessbox-${period.toLowerCase()}-budget.csv`,
      [header.join(','), ...lines].join('\n'),
      'text/csv;charset=utf-8'
    );
  };

  const copySummary = `Business Budget Plan — ${period} (RajBusinessBox)
Projected Income: ${formatCurrency(summary.income, currency)}
Total Allocated: ${formatCurrency(summary.totalAllocated, currency)} (${formatPercent(summary.utilizationPct)})
${summary.netBalance >= 0 ? 'Unallocated Surplus' : 'Budget Deficit'}: ${formatCurrency(summary.netBalance, currency)}
Breakdown:
${summary.parsedRows.map((r) => `- ${r.category}: ${formatCurrency(r.numericAmount, currency)}`).join('\n')}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Editor */}
      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[#172033] dark:text-white">Income &amp; Expense Allocations</h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#68758A] hover:text-[#172033] dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CurrencySelector value={currency} onChange={setCurrency} />
          <div>
            <label htmlFor="bp-period" className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
              Budget Period
            </label>
            <select
              id="bp-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value as 'Monthly' | 'Quarterly' | 'Annual')}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-medium text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="Monthly">Monthly</option>
              <option value="Quarterly">Quarterly</option>
              <option value="Annual">Annual</option>
            </select>
          </div>
          <NumberField
            id="bp-income"
            label={`Projected ${period} Income`}
            value={incomeInput}
            onChange={setIncomeInput}
            prefix={symbol}
            placeholder="30000"
          />
        </div>

        {/* Line items */}
        <div className="space-y-2.5 pt-2 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <div className="grid grid-cols-12 gap-2 text-xs font-semibold text-[#68758A] dark:text-slate-400 px-1">
            <span className="col-span-6 sm:col-span-7">Expense Category</span>
            <span className="col-span-4 sm:col-span-4">Budget ({symbol})</span>
            <span className="col-span-2 sm:col-span-1 text-right">Del</span>
          </div>

          {rows.map((row) => (
            <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                aria-label="Category name"
                value={row.category}
                onChange={(e) => handleRowChange(row.id, 'category', e.target.value)}
                className="col-span-6 sm:col-span-7 h-10 px-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
              />
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                aria-label="Category budget amount"
                value={row.amount}
                onChange={(e) => handleRowChange(row.id, 'amount', e.target.value)}
                className="col-span-4 sm:col-span-4 h-10 px-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-numeric text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
              />
              <div className="col-span-2 sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => handleRemove(row.id)}
                  aria-label={`Remove ${row.category}`}
                  className="p-2 rounded-lg text-[#68758A] hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Category */}
        <form
          onSubmit={handleAddCategory}
          className="pt-4 border-t border-[#E3EAF4] dark:border-slate-700/70 space-y-3"
        >
          <div className="text-xs font-semibold text-[#172033] dark:text-slate-200">Add Custom Category</div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="e.g., Equipment Reserve"
              className="sm:col-span-6 h-10 px-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            />
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              placeholder="Amount"
              className="sm:col-span-3 h-10 px-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-numeric text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            />
            <button
              type="submit"
              className="sm:col-span-3 inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>
          <ValidationBanner message={error} />
        </form>
      </div>

      {/* Right Summary */}
      <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">{period} Budget Summary</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              {formatPercent(summary.utilizationPct)} of projected income allocated
            </p>
          </div>
          <div className="flex items-center gap-2">
            <CopyResultButton text={copySummary} label="Copy" />
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Total Allocated</div>
            <div className="mt-1.5 text-xl font-numeric font-bold text-[#172033] dark:text-white">
              {formatCurrency(summary.totalAllocated, currency)}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
            <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">
              {summary.netBalance >= 0 ? 'Surplus / Reserve' : 'Budget Deficit'}
            </div>
            <div
              className={`mt-1.5 text-xl font-numeric font-bold ${
                summary.netBalance >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {formatCurrency(summary.netBalance, currency)}
            </div>
          </div>
        </div>

        {/* Category Share Bars */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Allocation Breakdown</h3>
          {summary.parsedRows.length === 0 ? (
            <p className="text-sm text-[#68758A] dark:text-slate-400 py-4 text-center">
              Add at least one budget category to visualize allocations.
            </p>
          ) : (
            summary.parsedRows.map((row) => {
              const pct = summary.income > 0 ? roundTo((row.numericAmount / summary.income) * 100, 1) : 0;
              return (
                <div key={row.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#172033] dark:text-slate-200 truncate pr-2">
                      {row.category || 'Unnamed'}
                    </span>
                    <span className="font-numeric text-[#68758A] dark:text-slate-300 shrink-0">
                      {formatCurrency(row.numericAmount, currency)} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E3EAF4] dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${Math.min(100, pct)}%` }}
                      className="h-full rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA]"
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
