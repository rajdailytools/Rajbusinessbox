import { getCountryByCode } from '../data/countries';

export interface CurrencyOption {
  code: string;
  symbol: string;
  name: string;
  locale: string;
  defaultDecimals: number;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar (USD $)', locale: 'en-US', defaultDecimals: 2 },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee (INR ₹)', locale: 'en-IN', defaultDecimals: 2 },
  { code: 'GBP', symbol: '£', name: 'British Pound (GBP £)', locale: 'en-GB', defaultDecimals: 2 },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar (CAD $)', locale: 'en-CA', defaultDecimals: 2 },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar (AUD $)', locale: 'en-AU', defaultDecimals: 2 },
  { code: 'EUR', symbol: '€', name: 'Euro (EUR €)', locale: 'de-DE', defaultDecimals: 2 },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham (AED د.إ)', locale: 'en-AE', defaultDecimals: 2 },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar (SGD $)', locale: 'en-SG', defaultDecimals: 2 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen (JPY ¥)', locale: 'ja-JP', defaultDecimals: 0 },
];

export function getCurrencyByCode(code: string): CurrencyOption {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

export function roundTo(value: number, decimals = 2): number {
  if (!Number.isFinite(value)) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function formatCurrency(
  value: number,
  currencyCode = 'USD',
  decimals?: number,
  localeOverride?: string
): string {
  const currency = getCurrencyByCode(currencyCode);
  const resolvedDecimals =
    typeof decimals === 'number' ? decimals : currency.defaultDecimals;
  const safeVal = Number.isFinite(value) ? roundTo(value, resolvedDecimals) : 0;
  const locale = localeOverride || currency.locale;
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.code,
      minimumFractionDigits: resolvedDecimals,
      maximumFractionDigits: resolvedDecimals,
    }).format(safeVal);
  } catch {
    return `${currency.symbol}${safeVal.toFixed(resolvedDecimals)}`;
  }
}

export function formatNumber(value: number, decimals = 2, locale = 'en-US'): string {
  const safeVal = Number.isFinite(value) ? roundTo(value, decimals) : 0;
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(safeVal);
  } catch {
    return safeVal.toFixed(decimals);
  }
}

export function formatPercent(value: number, decimals = 2): string {
  const safeVal = Number.isFinite(value) ? roundTo(value, decimals) : 0;
  return `${safeVal.toFixed(decimals)}%`;
}

export function formatDateForCountry(date: Date, countryCode?: string | null): string {
  const country = getCountryByCode(countryCode);
  const locale = country?.locale || 'en-US';
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function parseNumericInput(raw: string): number {
  if (!raw || raw.trim() === '') return NaN;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : NaN;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
