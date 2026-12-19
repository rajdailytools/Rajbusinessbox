import { CountryCode } from './countries';

export type ToolCategoryId = 'calculators' | 'finance' | 'productivity';

export type DetailedCategory =
  | 'Business Finance'
  | 'Startup Planning'
  | 'Profit and Loss'
  | 'Revenue Calculators'
  | 'Pricing and Markup'
  | 'Sales Management'
  | 'Marketing Tools'
  | 'Employee and Payroll Tools'
  | 'Inventory Management'
  | 'Business Cost Calculators'
  | 'Tax Estimation'
  | 'Productivity Tools'
  | 'Business Planning'
  | 'E-commerce Tools';

export const DETAILED_CATEGORIES: DetailedCategory[] = [
  'Business Finance',
  'Startup Planning',
  'Profit and Loss',
  'Revenue Calculators',
  'Pricing and Markup',
  'Sales Management',
  'Marketing Tools',
  'Employee and Payroll Tools',
  'Inventory Management',
  'Business Cost Calculators',
  'Tax Estimation',
  'Productivity Tools',
  'Business Planning',
  'E-commerce Tools',
];

export type BusinessType =
  | 'Small Business'
  | 'Startup'
  | 'Freelancer'
  | 'E-commerce'
  | 'Retail'
  | 'Service Business'
  | 'Agency'
  | 'Enterprise';

export const BUSINESS_TYPES: BusinessType[] = [
  'Small Business',
  'Startup',
  'Freelancer',
  'E-commerce',
  'Retail',
  'Service Business',
  'Agency',
  'Enterprise',
];

export type ToolType =
  | 'Calculators'
  | 'Generators'
  | 'Planners'
  | 'Analyzers'
  | 'Converters'
  | 'Checkers'
  | 'Trackers';

export const TOOL_TYPES: ToolType[] = [
  'Calculators',
  'Generators',
  'Planners',
  'Analyzers',
  'Converters',
  'Checkers',
  'Trackers',
];

export type ToolStatus = 'published' | 'draft';

export type SortOption = 'relevant' | 'recent' | 'alphabetical';

export type ToolIconName =
  | 'Percent'
  | 'TrendingUp'
  | 'Scale'
  | 'Tag'
  | 'ArrowUpRight'
  | 'BadgePercent'
  | 'Waves'
  | 'Landmark'
  | 'BarChart3'
  | 'PieChart'
  | 'Users'
  | 'Clock'
  | 'FileText'
  | 'FileCheck2'
  | 'Sparkles'
  | 'Barcode'
  | 'QrCode'
  | 'Wallet'
  | 'Rocket'
  | 'Target'
  | 'Receipt'
  | 'Handshake'
  | 'Megaphone'
  | 'Repeat'
  | 'Package'
  | 'ShoppingBag'
  | 'Building2'
  | 'Grid2x2';

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  url: string;
  name: string;
  shortName: string;
  category: ToolCategoryId;
  categoryLabel: string;
  detailedCategory: DetailedCategory;
  secondaryCategories?: DetailedCategory[];
  businessTypes: BusinessType[];
  toolType: ToolType;
  countries: CountryCode[];
  currencyAware: boolean;
  iconName: ToolIconName;
  popular: boolean;
  featured: boolean;
  status: ToolStatus;
  addedAt: string;
  isNew?: boolean;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  guideUrl?: string;
  keywords: string[];
  formulaTitle?: string;
  formula?: string;
  formulaNotes?: string[];
  exampleCalculation: {
    title: string;
    inputs: string[];
    result: string;
  };
  howToUse: string[];
  howItWorks: string;
  assumptions: string[];
  faqs: ToolFAQ[];
  relatedSlugs: string[];
  disclaimer: string;
}

export interface CategoryMeta {
  id: ToolCategoryId;
  name: string;
  shortLabel: string;
  description: string;
  toolCount: number;
}
