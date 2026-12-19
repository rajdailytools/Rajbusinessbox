export type CountryCode =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryConfig {
  code: CountryCode;
  slug: CountryCode;
  url: string;
  name: string;
  shortName: string;
  flag: string;
  isoCode: string;
  currencyCode: string;
  currencySymbol: string;
  currencyName: string;
  locale: string;
  dateFormatLabel: string;
  defaultDecimals: number;
  taxLabelHint: string;
  region: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const COUNTRIES: CountryConfig[] = [
  {
    code: 'india',
    slug: 'india',
    url: '/country/india/',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    isoCode: 'IN',
    currencyCode: 'INR',
    currencySymbol: '₹',
    currencyName: 'Indian Rupee (INR ₹)',
    locale: 'en-IN',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered GST / Tax %',
    region: 'South Asia',
    description:
      'Business calculators, invoice generators, profit & break-even models, and payroll estimators configured with INR (₹) formatting and Indian numbering conventions.',
    seoTitle: 'Free Business Tools & Calculators for India (INR ₹) | RajBusinessBox',
    seoDescription:
      'Use free online business calculators, loan EMI, profit margin, invoice PDF, and pricing tools formatted for India in INR (₹) with customizable tax rates.',
  },
  {
    code: 'usa',
    slug: 'usa',
    url: '/country/usa/',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    isoCode: 'US',
    currencyCode: 'USD',
    currencySymbol: '$',
    currencyName: 'US Dollar (USD $)',
    locale: 'en-US',
    dateFormatLabel: 'MM/DD/YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered Sales Tax %',
    region: 'North America',
    description:
      'Financial calculators, SaaS/marketing metrics, pricing tools, and PDF billing utilities pre-configured with USD ($) formatting and US date conventions.',
    seoTitle: 'Free Business Tools & Calculators for United States (USD $) | RajBusinessBox',
    seoDescription:
      'Free business calculators, ROI, break-even, CAC/CLV, invoice generator, and startup planners configured for US businesses in USD ($).',
  },
  {
    code: 'uk',
    slug: 'uk',
    url: '/country/uk/',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    isoCode: 'GB',
    currencyCode: 'GBP',
    currencySymbol: '£',
    currencyName: 'British Pound (GBP £)',
    locale: 'en-GB',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered VAT / Tax %',
    region: 'Europe',
    description:
      'Pricing, cash flow, payroll, invoicing, and e-commerce calculators pre-configured with GBP (£) currency and UK date formatting.',
    seoTitle: 'Free Business Tools & Calculators for UK (GBP £) | RajBusinessBox',
    seoDescription:
      'Access free business calculators, margin tools, cash flow planners, and PDF invoice makers formatted for the United Kingdom in GBP (£).',
  },
  {
    code: 'canada',
    slug: 'canada',
    url: '/country/canada/',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    isoCode: 'CA',
    currencyCode: 'CAD',
    currencySymbol: 'C$',
    currencyName: 'Canadian Dollar (CAD $)',
    locale: 'en-CA',
    dateFormatLabel: 'YYYY-MM-DD',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered GST/HST/PST %',
    region: 'North America',
    description:
      'Practical financial models, startup cost planners, retail calculators, and invoicing tools pre-configured with CAD ($) currency formatting.',
    seoTitle: 'Free Business Tools & Calculators for Canada (CAD $) | RajBusinessBox',
    seoDescription:
      'Free business calculators, pricing estimators, startup budget planners, and billing tools formatted for Canadian businesses in CAD ($).',
  },
  {
    code: 'australia',
    slug: 'australia',
    url: '/country/australia/',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    isoCode: 'AU',
    currencyCode: 'AUD',
    currencySymbol: 'A$',
    currencyName: 'Australian Dollar (AUD $)',
    locale: 'en-AU',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered GST / Tax %',
    region: 'Oceania',
    description:
      'Profitability, loan repayment, freelance rate, quotation, and inventory calculators pre-configured with AUD ($) formatting and Australian date style.',
    seoTitle: 'Free Business Tools & Calculators for Australia (AUD $) | RajBusinessBox',
    seoDescription:
      'Explore free online business tools, break-even, pricing, payroll, and PDF invoicing utilities configured for Australia in AUD ($).',
  },
  {
    code: 'germany',
    slug: 'germany',
    url: '/country/germany/',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    isoCode: 'DE',
    currencyCode: 'EUR',
    currencySymbol: '€',
    currencyName: 'Euro (EUR €)',
    locale: 'de-DE',
    dateFormatLabel: 'DD.MM.YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered VAT / MwSt %',
    region: 'Europe',
    description:
      'Business calculators, financial planning tools, inventory utilities, and document builders formatted with EUR (€) and German number separators.',
    seoTitle: 'Free Business Tools & Calculators for Germany (EUR €) | RajBusinessBox',
    seoDescription:
      'Free business calculators, profit margin, cash flow, ROI, and invoice tools formatted for Germany in Euro (EUR €) with customizable tax rates.',
  },
  {
    code: 'france',
    slug: 'france',
    url: '/country/france/',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    isoCode: 'FR',
    currencyCode: 'EUR',
    currencySymbol: '€',
    currencyName: 'Euro (EUR €)',
    locale: 'fr-FR',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered TVA / Tax %',
    region: 'Europe',
    description:
      'Pricing, cash flow, business valuation, invoicing, and e-commerce utilities formatted with EUR (€) and French number formatting.',
    seoTitle: 'Free Business Tools & Calculators for France (EUR €) | RajBusinessBox',
    seoDescription:
      'Use free business calculators, margin analyzers, startup planners, and PDF quotation tools configured for France in Euro (EUR €).',
  },
  {
    code: 'uae',
    slug: 'uae',
    url: '/country/uae/',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    isoCode: 'AE',
    currencyCode: 'AED',
    currencySymbol: 'د.إ',
    currencyName: 'UAE Dirham (AED د.إ)',
    locale: 'en-AE',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered VAT / Tax %',
    region: 'Middle East',
    description:
      'Margin, e-commerce, sales commission, invoice, and startup budgeting tools pre-configured with UAE Dirham (AED د.إ) formatting.',
    seoTitle: 'Free Business Tools & Calculators for UAE (AED د.إ) | RajBusinessBox',
    seoDescription:
      'Free online business calculators, pricing tools, cash flow models, and invoice PDF generators formatted for UAE businesses in AED.',
  },
  {
    code: 'singapore',
    slug: 'singapore',
    url: '/country/singapore/',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    isoCode: 'SG',
    currencyCode: 'SGD',
    currencySymbol: 'S$',
    currencyName: 'Singapore Dollar (SGD $)',
    locale: 'en-SG',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultDecimals: 2,
    taxLabelHint: 'User-entered GST / Tax %',
    region: 'Southeast Asia',
    description:
      'Startup planning, unit economics, ROI, freelance rate, and inventory tools pre-configured with Singapore Dollar (SGD $) formatting.',
    seoTitle: 'Free Business Tools & Calculators for Singapore (SGD $) | RajBusinessBox',
    seoDescription:
      'Run free profit margin, break-even, CAC/CLV, invoice, and budgeting calculations configured for Singapore businesses in SGD ($).',
  },
  {
    code: 'japan',
    slug: 'japan',
    url: '/country/japan/',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    isoCode: 'JP',
    currencyCode: 'JPY',
    currencySymbol: '¥',
    currencyName: 'Japanese Yen (JPY ¥)',
    locale: 'ja-JP',
    dateFormatLabel: 'YYYY/MM/DD',
    defaultDecimals: 0,
    taxLabelHint: 'User-entered Consumption Tax %',
    region: 'East Asia',
    description:
      'Financial calculators, pricing estimators, inventory turnover tools, and invoicing utilities pre-configured with Japanese Yen (JPY ¥) rounding.',
    seoTitle: 'Free Business Tools & Calculators for Japan (JPY ¥) | RajBusinessBox',
    seoDescription:
      'Free business calculators, margin, break-even, valuation, and invoice generators configured for Japan in Japanese Yen (JPY ¥).',
  },
];

export const ALL_COUNTRY_CODES: CountryCode[] = COUNTRIES.map((c) => c.code);

export function getCountryByCode(code?: string | null): CountryConfig | undefined {
  if (!code) return undefined;
  const normalized = code.toLowerCase().trim();
  return COUNTRIES.find((c) => c.code === normalized || c.slug === normalized);
}

export function getCountryByCurrency(currencyCode: string): CountryConfig | undefined {
  return COUNTRIES.find((c) => c.currencyCode === currencyCode);
}
