import React, { useEffect, useMemo, useState } from 'react';
import { Download, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import {
  CopyResultButton,
  CurrencySelector,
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

interface ExpenseEntry {
  id: string;
  date: string;
  title: string;
  category: string;
  paymentMethod: string;
  amount: number;
  notes: string;
}

const STORAGE_KEY = 'rajbusinessbox_expenses_v1';

const EXPENSE_CATEGORIES = [
  'Software & Cloud',
  'Marketing & Ads',
  'Office & Rent',
  'Inventory & Supplies',
  'Payroll & Contractors',
  'Travel & Logistics',
  'Utilities & Internet',
  'Professional Fees',
  'Other',
];

const PAYMENT_METHODS = ['Business Card', 'Bank Transfer', 'UPI / Digital', 'Cash', 'Check'];

const SAMPLE_EXPENSES: ExpenseEntry[] = [
  {
    id: 'sample-1',
    date: new Date().toISOString().slice(0, 10),
    title: 'Cloud Hosting & Analytics Suite',
    category: 'Software & Cloud',
    paymentMethod: 'Business Card',
    amount: 189.0,
    notes: 'Monthly recurring workspace billing',
  },
  {
    id: 'sample-2',
    date: new Date().toISOString().slice(0, 10),
    title: 'Search & Social Campaign Spend',
    category: 'Marketing & Ads',
    paymentMethod: 'Business Card',
    amount: 620.0,
    notes: 'Product acquisition ads',
  },
  {
    id: 'sample-3',
    date: new Date().toISOString().slice(0, 10),
    title: 'Packaging Cartons & Shipping Labels',
    category: 'Inventory & Supplies',
    paymentMethod: 'Bank Transfer',
    amount: 342.5,
    notes: 'Batch order for fulfillment',
  },
];

export const BusinessExpenseTracker: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return SAMPLE_EXPENSES;
  });

  // Form states
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [amountInput, setAmountInput] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // ignore storage errors
    }
  }, [expenses]);

  const symbol = getCurrencyByCode(currency).symbol;

  const filteredExpenses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return expenses
      .filter((e) => (filterCategory === 'All' ? true : e.category === filterCategory))
      .filter((e) =>
        !q
          ? true
          : e.title.toLowerCase().includes(q) ||
            e.category.toLowerCase().includes(q) ||
            e.notes.toLowerCase().includes(q)
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, filterCategory, searchQuery]);

  const analytics = useMemo(() => {
    const total = roundTo(
      filteredExpenses.reduce((sum, e) => sum + e.amount, 0),
      2
    );
    const avg = filteredExpenses.length > 0 ? roundTo(total / filteredExpenses.length, 2) : 0;

    const byCatMap = new Map<string, number>();
    filteredExpenses.forEach((e) => {
      byCatMap.set(e.category, roundTo((byCatMap.get(e.category) || 0) + e.amount, 2));
    });
    const breakdown = Array.from(byCatMap.entries())
      .map(([cat, amt]) => ({
        category: cat,
        amount: amt,
        share: total > 0 ? roundTo((amt / total) * 100, 1) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    return { total, avg, breakdown };
  }, [filteredExpenses]);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const amount = parseNumericInput(amountInput);

    if (!trimmedTitle) {
      setError('Please enter a short description or vendor name for this expense.');
      return;
    }
    if (Number.isNaN(amount) || amount <= 0) {
      setError('Please enter a valid expense amount greater than zero.');
      return;
    }

    const entry: ExpenseEntry = {
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: date || new Date().toISOString().slice(0, 10),
      title: trimmedTitle,
      category,
      paymentMethod,
      amount: roundTo(amount, 2),
      notes: notes.trim(),
    };

    setExpenses((prev) => [entry, ...prev]);
    setTitle('');
    setAmountInput('');
    setNotes('');
    setError(null);
  };

  const handleRemove = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleClearAll = () => {
    setExpenses([]);
  };

  const handleRestoreSamples = () => {
    setExpenses(SAMPLE_EXPENSES);
    setFilterCategory('All');
    setSearchQuery('');
  };

  const handleExportCsv = () => {
    const headers = ['Date', 'Title', 'Category', 'Payment Method', `Amount (${currency})`, 'Notes'];
    const rows = filteredExpenses.map((e) =>
      [
        e.date,
        `"${e.title.replace(/"/g, '""')}"`,
        `"${e.category.replace(/"/g, '""')}"`,
        `"${e.paymentMethod.replace(/"/g, '""')}"`,
        e.amount.toFixed(2),
        `"${e.notes.replace(/"/g, '""')}"`,
      ].join(',')
    );
    downloadTextFile(
      'rajbusinessbox-expenses.csv',
      [headers.join(','), ...rows].join('\n'),
      'text/csv;charset=utf-8'
    );
  };

  const handleExportJson = () => {
    downloadTextFile(
      'rajbusinessbox-expenses.json',
      JSON.stringify({ currency, exportedAt: new Date().toISOString(), expenses: filteredExpenses }, null, 2),
      'application/json;charset=utf-8'
    );
  };

  const copySummary = `Business Expense Summary (RajBusinessBox)
Entries Shown: ${filteredExpenses.length}
Total Spending: ${formatCurrency(analytics.total, currency)}
Average Expense: ${formatCurrency(analytics.avg, currency)}
Category Breakdown:
${analytics.breakdown.map((b) => `- ${b.category}: ${formatCurrency(b.amount, currency)} (${formatPercent(b.share, 1)})`).join('\n')}`;

  const inputClass =
    'w-full h-10 px-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]';

  return (
    <div className="space-y-6">
      {/* Top Grid: Add Expense Form + Live Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleAddExpense}
          className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Record Business Expense</h2>
            <span className="text-xs text-[#68758A] dark:text-slate-400">Saved locally</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <CurrencySelector value={currency} onChange={setCurrency} id="exp-currency" />
            <div>
              <label htmlFor="exp-date" className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
                Date
              </label>
              <input
                id="exp-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`${inputClass} h-11 font-numeric`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="exp-title" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Expense Title / Vendor
            </label>
            <input
              id="exp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Office Internet Bill, Shipping Cartons"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="exp-cat" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                Category
              </label>
              <select
                id="exp-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClass}
              >
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="exp-pay" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                Payment Method
              </label>
              <select
                id="exp-pay"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className={inputClass}
              >
                {PAYMENT_METHODS.map((pm) => (
                  <option key={pm} value={pm}>
                    {pm}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="exp-amt" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                Amount ({symbol})
              </label>
              <input
                id="exp-amt"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="0.00"
                className={`${inputClass} font-numeric`}
              />
            </div>
            <div>
              <label htmlFor="exp-notes" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
                Notes (Optional)
              </label>
              <input
                id="exp-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Receipt # or memo"
                className={inputClass}
              />
            </div>
          </div>

          <ValidationBanner message={error} />

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
        </form>

        {/* Analytics & Export */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
            <div>
              <h2 className="text-base font-bold text-[#172033] dark:text-white">Spending Overview</h2>
              <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
                {filteredExpenses.length} {filteredExpenses.length === 1 ? 'record' : 'records'} in current view
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyResultButton text={copySummary} label="Copy" />
              <button
                type="button"
                disabled={filteredExpenses.length === 0}
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV</span>
              </button>
              <button
                type="button"
                disabled={filteredExpenses.length === 0}
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E3EAF4] dark:border-slate-700 disabled:opacity-40 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#1D4ED8] cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>JSON</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Total Spending</div>
              <div className="mt-1 text-2xl font-numeric font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                {formatCurrency(analytics.total, currency)}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Average Entry</div>
              <div className="mt-1 text-2xl font-numeric font-bold text-[#172033] dark:text-white">
                {formatCurrency(analytics.avg, currency)}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Top Category</div>
              <div className="mt-1 text-sm font-bold text-[#172033] dark:text-white truncate">
                {analytics.breakdown[0]?.category || '—'}
              </div>
              {analytics.breakdown[0] && (
                <div className="font-numeric text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
                  {formatPercent(analytics.breakdown[0].share, 1)} of total
                </div>
              )}
            </div>
          </div>

          {/* Category Share Breakdown */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Category Breakdown</h3>
            {analytics.breakdown.length === 0 ? (
              <p className="text-sm text-[#68758A] dark:text-slate-400 py-3">
                No expenses recorded in this filter yet.
              </p>
            ) : (
              analytics.breakdown.map((b) => (
                <div key={b.category}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#172033] dark:text-slate-200">{b.category}</span>
                    <span className="font-numeric text-[#68758A] dark:text-slate-300">
                      {formatCurrency(b.amount, currency)} ({b.share}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E3EAF4] dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${Math.min(100, b.share)}%` }}
                      className="h-full rounded-full bg-[#1D4ED8] dark:bg-[#F59E0B]"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Expense Ledger Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#172033] dark:text-white">Expense Ledger</h3>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-none">
              <Search className="w-4 h-4 text-[#68758A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ledger..."
                className="h-9 pl-9 pr-3 w-full sm:w-48 rounded-lg bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-xs text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <select
              aria-label="Filter by category"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="h-9 px-3 rounded-lg bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-xs text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="All">All Categories</option>
              {EXPENSE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {expenses.length > 0 ? (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRestoreSamples}
                className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E3EAF4] dark:border-slate-700 text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Load Sample Entries</span>
              </button>
            )}
          </div>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-[#E3EAF4] dark:border-slate-700 rounded-xl">
            <p className="text-sm font-semibold text-[#172033] dark:text-white">No expenses found</p>
            <p className="mt-1 text-xs text-[#68758A] dark:text-slate-400">
              Add a new business expense above or adjust your category filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3EAF4] dark:border-slate-700 text-xs font-semibold text-[#68758A] dark:text-slate-400">
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 px-4">Title &amp; Notes</th>
                  <th className="py-2.5 px-4">Category</th>
                  <th className="py-2.5 px-4">Payment</th>
                  <th className="py-2.5 px-4 text-right">Amount</th>
                  <th className="py-2.5 pl-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EAF4]/70 dark:divide-slate-700/60 text-sm">
                {filteredExpenses.map((entry) => (
                  <tr key={entry.id} className="hover:bg-[#F5F8FF]/60 dark:hover:bg-[#101827]/40">
                    <td className="py-3 pr-4 font-numeric text-xs text-[#68758A] dark:text-slate-400 whitespace-nowrap">
                      {entry.date}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#172033] dark:text-white">{entry.title}</div>
                      {entry.notes && (
                        <div className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">{entry.notes}</div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#68758A] dark:text-slate-300 whitespace-nowrap">
                      {entry.category}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#68758A] dark:text-slate-300 whitespace-nowrap">
                      {entry.paymentMethod}
                    </td>
                    <td className="py-3 px-4 text-right font-numeric font-semibold text-[#172033] dark:text-white whitespace-nowrap">
                      {formatCurrency(entry.amount, currency)}
                    </td>
                    <td className="py-3 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleRemove(entry.id)}
                        aria-label={`Delete ${entry.title}`}
                        className="p-1.5 rounded-lg text-[#68758A] hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
