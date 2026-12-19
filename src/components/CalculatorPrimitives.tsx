import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Calculator, Download } from 'lucide-react';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { CURRENCIES, copyToClipboard, downloadTextFile } from '../utils/formatters';

interface CurrencySelectorProps {
  value: string;
  onChange: (code: string) => void;
  id?: string;
  showDecimalsOption?: boolean;
  decimals?: number;
  onDecimalsChange?: (decimals: number) => void;
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  value,
  onChange,
  id = 'currency-select',
  showDecimalsOption = false,
  decimals,
  onDecimalsChange,
}) => {
  const { countryConfig } = useCountryPreference();

  return (
    <div className={showDecimalsOption ? 'grid grid-cols-1 sm:grid-cols-3 gap-3' : ''}>
      <div className={showDecimalsOption ? 'sm:col-span-2' : ''}>
        <label htmlFor={id} className="flex items-center justify-between text-xs font-semibold text-[#64748B] dark:text-slate-300 mb-1.5">
          <span>Currency</span>
          {countryConfig && (
            <span className="font-medium text-[#14213D] dark:text-[#D4A017]">
              {countryConfig.flag} {countryConfig.shortName}
            </span>
          )}
        </label>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-11 px-3.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm font-medium text-[#14213D] dark:text-white focus:outline-none focus:border-[#1D3557] dark:focus:border-[#D4A017] focus:ring-2 focus:ring-[#14213D]/15 transition-colors"
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      {showDecimalsOption && typeof decimals === 'number' && onDecimalsChange && (
        <div>
          <label
            htmlFor={`${id}-decimals`}
            className="block text-xs font-semibold text-[#64748B] dark:text-slate-300 mb-1.5"
          >
            Decimals
          </label>
          <select
            id={`${id}-decimals`}
            value={decimals}
            onChange={(e) => onDecimalsChange(Number(e.target.value))}
            className="w-full h-11 px-3 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm font-numeric font-medium text-[#14213D] dark:text-white focus:outline-none focus:border-[#1D3557] focus:ring-2 focus:ring-[#14213D]/15 transition-colors"
          >
            <option value={0}>0 (e.g. 100)</option>
            <option value={2}>2 (e.g. 100.00)</option>
            <option value={3}>3 (e.g. 100.000)</option>
          </select>
        </div>
      )}
    </div>
  );
};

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
    <label htmlFor={id} className="block text-xs font-semibold text-[#14213D] dark:text-slate-200 mb-1.5">
      {label}
    </label>
    <div className="relative flex items-center">
      {prefix && (
        <span className="absolute left-3.5 text-sm font-numeric font-medium text-[#64748B] dark:text-slate-400 pointer-events-none select-none">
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
        className={`w-full h-11 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-sm font-numeric text-[#14213D] dark:text-white placeholder:text-[#64748B]/60 focus:outline-none focus:border-[#1D3557] dark:focus:border-[#D4A017] focus:ring-2 focus:ring-[#14213D]/15 transition-colors ${
          prefix ? 'pl-11' : 'pl-3.5'
        } ${suffix ? 'pr-14' : 'pr-3.5'}`}
      />
      {suffix && (
        <span className="absolute right-3.5 text-xs font-numeric font-medium text-[#64748B] dark:text-slate-400 pointer-events-none select-none">
          {suffix}
        </span>
      )}
    </div>
    {helperText && (
      <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">{helperText}</p>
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
      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#14213D] hover:bg-[#1D3557] dark:bg-[#D4A017] dark:hover:bg-[#EAB308] text-white dark:text-[#0B1220] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      <Calculator className="w-4 h-4" />
      <span>{calculateLabel}</span>
    </button>
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0B1220] text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F4F7FB] dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0B1220] text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#1D3557] hover:text-[#1D3557] dark:hover:border-[#D4A017] dark:hover:text-[#D4A017] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-[#059669] dark:text-emerald-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
};

interface DownloadResultButtonProps {
  filename: string;
  content: string;
  mimeType?: string;
  label?: string;
}

export const DownloadResultButton: React.FC<DownloadResultButtonProps> = ({
  filename,
  content,
  mimeType = 'text/plain;charset=utf-8',
  label = 'Download',
}) => (
  <button
    type="button"
    onClick={() => downloadTextFile(filename, content, mimeType)}
    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0B1220] text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#059669] hover:text-[#059669] dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
  >
    <Download className="w-3.5 h-3.5" />
    <span>{label}</span>
  </button>
);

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
  emphasis?: 'primary' | 'positive' | 'negative' | 'gold' | 'default';
}

export const ResultMetricRow: React.FC<ResultMetricRowProps> = ({
  label,
  value,
  sublabel,
  emphasis = 'default',
}) => {
  const valueClass =
    emphasis === 'primary'
      ? 'text-[#14213D] dark:text-white text-lg font-bold'
      : emphasis === 'positive'
      ? 'text-[#059669] dark:text-emerald-400 text-base font-bold'
      : emphasis === 'gold'
      ? 'text-[#B4830E] dark:text-[#EAB308] text-base font-bold'
      : emphasis === 'negative'
      ? 'text-red-700 dark:text-red-400 text-base font-bold'
      : 'text-[#14213D] dark:text-slate-100 text-base font-semibold';

  return (
    <div className="flex items-baseline justify-between gap-4 py-3 border-b border-[#E2E8F0]/80 dark:border-slate-700/60 last:border-b-0">
      <div>
        <div className="text-sm font-medium text-[#14213D] dark:text-slate-200">{label}</div>
        {sublabel && <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">{sublabel}</div>}
      </div>
      <div className={`font-numeric text-right shrink-0 ${valueClass}`}>{value}</div>
    </div>
  );
};
