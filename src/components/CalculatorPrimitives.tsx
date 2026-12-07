import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Calculator } from 'lucide-react';
import { CURRENCIES, copyToClipboard } from '../utils/formatters';

interface CurrencySelectorProps {
  value: string;
  onChange: (code: string) => void;
  id?: string;
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  value,
  onChange,
  id = 'currency-select',
}) => (
  <div>
    <label htmlFor={id} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
      Currency
    </label>
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-medium text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 transition-colors"
    >
      {CURRENCIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.name}
        </option>
      ))}
    </select>
  </div>
);

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  helperText?: string;
  step?: string;
  min?: string;
}

export const NumberField: React.FC<NumberFieldProps> = ({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  placeholder = '0.00',
  helperText,
  step = 'any',
  min = '0',
}) => (
  <div>
    <label htmlFor={id} className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
      {label}
    </label>
    <div className="relative flex items-center">
      {prefix && (
        <span className="absolute left-3.5 text-sm font-numeric font-medium text-[#68758A] dark:text-slate-400 pointer-events-none select-none">
          {prefix}
        </span>
      )}
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step={step}
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full h-11 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-numeric text-[#172033] dark:text-white placeholder:text-[#68758A]/60 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 transition-colors ${
          prefix ? 'pl-10' : 'pl-3.5'
        } ${suffix ? 'pr-12' : 'pr-3.5'}`}
      />
      {suffix && (
        <span className="absolute right-3.5 text-xs font-numeric font-medium text-[#68758A] dark:text-slate-400 pointer-events-none select-none">
          {suffix}
        </span>
      )}
    </div>
    {helperText && (
      <p className="mt-1 text-xs text-[#68758A] dark:text-slate-400">{helperText}</p>
    )}
  </div>
);

interface ActionButtonsProps {
  onCalculate?: () => void;
  onReset: () => void;
  calculateLabel?: string;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onCalculate,
  onReset,
  calculateLabel = 'Calculate',
}) => (
  <div className="flex flex-wrap items-center gap-3 pt-2">
    <button
      type={onCalculate ? 'button' : 'submit'}
      onClick={onCalculate}
      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      <Calculator className="w-4 h-4" />
      <span>{calculateLabel}</span>
    </button>
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#101827] text-sm font-semibold text-[#172033] dark:text-slate-200 hover:bg-[#F5F8FF] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      <RotateCcw className="w-4 h-4" />
      <span>Reset</span>
    </button>
  </div>
);

interface CopyResultButtonProps {
  text: string;
  label?: string;
}

export const CopyResultButton: React.FC<CopyResultButtonProps> = ({
  text,
  label = 'Copy Result',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#101827] text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-[#FCD34D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
};

interface ValidationBannerProps {
  message: string | null;
}

export const ValidationBanner: React.FC<ValidationBannerProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs sm:text-sm text-red-700 dark:text-red-300 font-medium"
    >
      {message}
    </div>
  );
};

interface ResultMetricRowProps {
  label: string;
  value: string;
  sublabel?: string;
  emphasis?: 'primary' | 'positive' | 'negative' | 'default';
}

export const ResultMetricRow: React.FC<ResultMetricRowProps> = ({
  label,
  value,
  sublabel,
  emphasis = 'default',
}) => {
  const valueClass =
    emphasis === 'primary'
      ? 'text-[#1D4ED8] dark:text-[#60A5FA] text-lg font-bold'
      : emphasis === 'positive'
      ? 'text-emerald-700 dark:text-emerald-400 text-base font-bold'
      : emphasis === 'negative'
      ? 'text-red-700 dark:text-red-400 text-base font-bold'
      : 'text-[#172033] dark:text-white text-base font-semibold';

  return (
    <div className="flex items-baseline justify-between gap-4 py-3 border-b border-[#E3EAF4]/80 dark:border-slate-700/60 last:border-b-0">
      <div>
        <div className="text-sm font-medium text-[#172033] dark:text-slate-200">{label}</div>
        {sublabel && <div className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">{sublabel}</div>}
      </div>
      <div className={`font-numeric text-right shrink-0 ${valueClass}`}>{value}</div>
    </div>
  );
};
