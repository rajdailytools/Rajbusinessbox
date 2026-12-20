export type Category15Slug =
  | 'startup-business-planning'
  | 'business-finance-accounting'
  | 'pricing-profit-revenue'
  | 'sales-crm-tools'
  | 'marketing-business-growth'
  | 'ecommerce-online-business'
  | 'inventory-stock-management'
  | 'project-task-management'
  | 'business-operations-workflow'
  | 'team-productivity'
  | 'business-analytics-reporting'
  | 'customer-service-support'
  | 'legal-compliance-planning'
  | 'business-documents-generators'
  | 'freelancer-small-business-tools';

export interface Category15Meta {
  slug: Category15Slug;
  name: string;
  shortName: string;
  shortDescription: string;
  cardGradient: string;
  cardBorder: string;
  glowRing: string;
  countColor: string;
  isShortcut?: boolean;
  shortcutGradient?: string;
}

export const CATEGORIES_15: Category15Meta[] = [
  {
    slug: 'startup-business-planning',
    name: 'Startup & Business Planning',
    shortName: 'Startup & Planning',
    shortDescription: 'Plan launch costs, structured business plans, SWOT matrices, and brand naming.',
    cardGradient: 'from-[#E0F2FE] via-[#EFF6FF] to-[#FFFFFF] dark:from-sky-950/60 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-sky-200/90 dark:border-sky-800/60 hover:border-sky-400',
    glowRing: 'from-sky-200 via-blue-100 to-white dark:from-sky-900/60 dark:to-[#1A2040]',
    countColor: 'text-sky-700 dark:text-sky-300',
    isShortcut: true,
    shortcutGradient: 'from-[#0EA5E9] via-[#2563EB] to-[#1D4ED8]',
  },
  {
    slug: 'business-finance-accounting',
    name: 'Business Finance & Accounting',
    shortName: 'Finance & Accounting',
    shortDescription: 'Model cash flow, loan EMIs, operating budgets, and P&L statements accurately.',
    cardGradient: 'from-[#F3E8FF] via-[#FAF5FF] to-[#FFFFFF] dark:from-purple-950/60 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-purple-200/90 dark:border-purple-800/60 hover:border-[#9333EA]',
    glowRing: 'from-purple-200 via-fuchsia-100 to-white dark:from-purple-900/60 dark:to-[#1A2040]',
    countColor: 'text-[#7E22CE] dark:text-purple-300',
    isShortcut: true,
    shortcutGradient: 'from-[#FEF3C7] via-[#FDE68A] to-[#FCD34D]',
  },
  {
    slug: 'pricing-profit-revenue',
    name: 'Pricing, Profit & Revenue',
    shortName: 'Pricing & Profit',
    shortDescription: 'Calculate margins, markups, break-even thresholds, discounts, and revenue growth.',
    cardGradient: 'from-[#FEF3C7] via-[#FFFBEB] to-[#FFFFFF] dark:from-amber-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-amber-200/90 dark:border-amber-800/60 hover:border-amber-400',
    glowRing: 'from-amber-200 via-yellow-100 to-white dark:from-amber-900/50 dark:to-[#1A2040]',
    countColor: 'text-amber-700 dark:text-amber-300',
  },
  {
    slug: 'sales-crm-tools',
    name: 'Sales & CRM Tools',
    shortName: 'Sales & CRM',
    shortDescription: 'Track sales growth, commission payouts, revenue targets, and client quotes.',
    cardGradient: 'from-[#CCFBF1] via-[#F0FDFA] to-[#FFFFFF] dark:from-teal-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-teal-200/90 dark:border-teal-800/60 hover:border-teal-400',
    glowRing: 'from-teal-200 via-cyan-100 to-white dark:from-teal-900/50 dark:to-[#1A2040]',
    countColor: 'text-teal-700 dark:text-teal-300',
    isShortcut: true,
    shortcutGradient: 'from-[#14B8A6] via-[#0D9488] to-[#0F766E]',
  },
  {
    slug: 'marketing-business-growth',
    name: 'Marketing & Business Growth',
    shortName: 'Marketing & Growth',
    shortDescription: 'Measure marketing ROI, allocate ad budgets, optimize CAC, and plan campaigns.',
    cardGradient: 'from-[#FCE7F3] via-[#FDF2F8] to-[#FFFFFF] dark:from-pink-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-pink-200/90 dark:border-pink-800/60 hover:border-pink-400',
    glowRing: 'from-pink-200 via-rose-100 to-white dark:from-pink-900/50 dark:to-[#1A2040]',
    countColor: 'text-pink-700 dark:text-pink-300',
    isShortcut: true,
    shortcutGradient: 'from-[#F472B6] via-[#EC4899] to-[#DB2777]',
  },
  {
    slug: 'ecommerce-online-business',
    name: 'E-commerce & Online Business',
    shortName: 'E-commerce',
    shortDescription: 'Evaluate online order margins, marketplace fees, retail pricing, and promos.',
    cardGradient: 'from-[#E0E7FF] via-[#EEF2FF] to-[#FFFFFF] dark:from-indigo-950/60 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-indigo-200/90 dark:border-indigo-800/60 hover:border-indigo-400',
    glowRing: 'from-indigo-200 via-violet-100 to-white dark:from-indigo-900/60 dark:to-[#1A2040]',
    countColor: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    slug: 'inventory-stock-management',
    name: 'Inventory & Stock Management',
    shortName: 'Inventory & Stock',
    shortDescription: 'Calculate reorder points, stock turnover, safety stock, and SKU barcodes.',
    cardGradient: 'from-[#FFEDD5] via-[#FFF7ED] to-[#FFFFFF] dark:from-orange-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-orange-200/90 dark:border-orange-800/60 hover:border-orange-400',
    glowRing: 'from-orange-200 via-amber-100 to-white dark:from-orange-900/50 dark:to-[#1A2040]',
    countColor: 'text-orange-700 dark:text-orange-300',
  },
  {
    slug: 'project-task-management',
    name: 'Project & Task Management',
    shortName: 'Projects & Tasks',
    shortDescription: 'Estimate project labor, materials, overhead contingencies, and deliverables.',
    cardGradient: 'from-[#DCFCE7] via-[#F0FDF4] to-[#FFFFFF] dark:from-emerald-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-emerald-200/90 dark:border-emerald-800/60 hover:border-emerald-400',
    glowRing: 'from-emerald-200 via-green-100 to-white dark:from-emerald-900/50 dark:to-[#1A2040]',
    countColor: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    slug: 'business-operations-workflow',
    name: 'Business Operations & Workflow',
    shortName: 'Operations',
    shortDescription: 'Track daily expenses, vendor quotes, reorder cycles, and operational margins.',
    cardGradient: 'from-[#EDE9FE] via-[#F5F3FF] to-[#FFFFFF] dark:from-violet-950/60 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-violet-200/90 dark:border-violet-800/60 hover:border-violet-400',
    glowRing: 'from-violet-200 via-purple-100 to-white dark:from-violet-900/60 dark:to-[#1A2040]',
    countColor: 'text-violet-700 dark:text-violet-300',
  },
  {
    slug: 'team-productivity',
    name: 'Team & Productivity',
    shortName: 'Team & Payroll',
    shortDescription: 'Calculate employee salaries, full hiring cost burden, and project budgets.',
    cardGradient: 'from-[#CFFAFE] via-[#ECFEFF] to-[#FFFFFF] dark:from-cyan-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-cyan-200/90 dark:border-cyan-800/60 hover:border-cyan-400',
    glowRing: 'from-cyan-200 via-sky-100 to-white dark:from-cyan-900/50 dark:to-[#1A2040]',
    countColor: 'text-cyan-700 dark:text-cyan-300',
  },
  {
    slug: 'business-analytics-reporting',
    name: 'Business Analytics & Reporting',
    shortName: 'Analytics & Reports',
    shortDescription: 'Analyze ROI, revenue & sales growth trends, CLV, and business valuation.',
    cardGradient: 'from-[#FAE8FF] via-[#FDF4FF] to-[#FFFFFF] dark:from-fuchsia-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-fuchsia-200/90 dark:border-fuchsia-800/60 hover:border-fuchsia-400',
    glowRing: 'from-fuchsia-200 via-purple-100 to-white dark:from-fuchsia-900/50 dark:to-[#1A2040]',
    countColor: 'text-fuchsia-700 dark:text-fuchsia-300',
  },
  {
    slug: 'customer-service-support',
    name: 'Customer Service & Support',
    shortName: 'Customer Value',
    shortDescription: 'Measure lifetime customer value, acquisition cost ratios, and QR touchpoints.',
    cardGradient: 'from-[#FFE4E6] via-[#FFF1F2] to-[#FFFFFF] dark:from-rose-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-rose-200/90 dark:border-rose-800/60 hover:border-rose-400',
    glowRing: 'from-rose-200 via-pink-100 to-white dark:from-rose-900/50 dark:to-[#1A2040]',
    countColor: 'text-rose-700 dark:text-rose-300',
  },
  {
    slug: 'legal-compliance-planning',
    name: 'Legal & Compliance Planning',
    shortName: 'Tax & Compliance',
    shortDescription: 'Estimate sales tax, VAT/GST using your entered rates, plus formal billing docs.',
    cardGradient: 'from-[#E2E8F0] via-[#F1F5F9] to-[#FFFFFF] dark:from-slate-800/70 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-slate-300/80 dark:border-slate-700 hover:border-[#2563EB]',
    glowRing: 'from-slate-200 via-blue-100 to-white dark:from-slate-800 dark:to-[#1A2040]',
    countColor: 'text-slate-700 dark:text-slate-300',
  },
  {
    slug: 'business-documents-generators',
    name: 'Business Documents & Generators',
    shortName: 'Docs & Generators',
    shortDescription: 'Build PDF invoices, quotations, business plans, barcodes, QR codes, and names.',
    cardGradient: 'from-[#DBEAFE] via-[#EFF6FF] to-[#FFFFFF] dark:from-blue-950/60 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-blue-200/90 dark:border-blue-800/60 hover:border-blue-400',
    glowRing: 'from-blue-200 via-sky-100 to-white dark:from-blue-900/60 dark:to-[#1A2040]',
    countColor: 'text-blue-700 dark:text-blue-300',
  },
  {
    slug: 'freelancer-small-business-tools',
    name: 'Freelancer & Small Business Tools',
    shortName: 'Freelancer & SME',
    shortDescription: 'Set sustainable hourly rates, send client quotes, and track solo expenses.',
    cardGradient: 'from-[#ECFCCB] via-[#F7FEE7] to-[#FFFFFF] dark:from-lime-950/50 dark:via-[#161A33] dark:to-[#161A33]',
    cardBorder: 'border-lime-200/90 dark:border-lime-800/60 hover:border-lime-500',
    glowRing: 'from-lime-200 via-emerald-100 to-white dark:from-lime-900/50 dark:to-[#1A2040]',
    countColor: 'text-lime-700 dark:text-lime-300',
  },
];

export const CATEGORY_15_MAP: Record<Category15Slug, Category15Meta> = CATEGORIES_15.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<Category15Slug, Category15Meta>
);

export const TOOL_CATEGORY_15_LINKS: Record<string, Category15Slug[]> = {
  // Original 18 tools
  'profit-margin-calculator': ['pricing-profit-revenue', 'business-finance-accounting', 'ecommerce-online-business'],
  'profit-loss-calculator': ['business-finance-accounting', 'pricing-profit-revenue', 'business-analytics-reporting'],
  'break-even-calculator': ['pricing-profit-revenue', 'startup-business-planning', 'business-finance-accounting'],
  'product-pricing-calculator': ['pricing-profit-revenue', 'ecommerce-online-business', 'sales-crm-tools'],
  'markup-calculator': ['pricing-profit-revenue', 'ecommerce-online-business'],
  'discount-calculator': ['pricing-profit-revenue', 'ecommerce-online-business', 'marketing-business-growth'],
  'cash-flow-calculator': ['business-finance-accounting', 'business-analytics-reporting', 'freelancer-small-business-tools'],
  'business-loan-emi-calculator': ['business-finance-accounting', 'startup-business-planning'],
  'revenue-calculator': ['pricing-profit-revenue', 'business-analytics-reporting', 'sales-crm-tools'],
  'business-budget-planner': ['business-finance-accounting', 'startup-business-planning', 'business-operations-workflow'],
  'employee-salary-calculator': ['team-productivity', 'business-finance-accounting', 'business-operations-workflow'],
  'freelance-hourly-rate-calculator': ['freelancer-small-business-tools', 'pricing-profit-revenue', 'team-productivity'],
  'invoice-generator': ['business-documents-generators', 'freelancer-small-business-tools', 'legal-compliance-planning'],
  'quotation-generator': ['business-documents-generators', 'sales-crm-tools', 'freelancer-small-business-tools'],
  'business-name-generator': ['startup-business-planning', 'business-documents-generators', 'marketing-business-growth'],
  'barcode-generator': ['inventory-stock-management', 'business-documents-generators', 'ecommerce-online-business'],
  'business-qr-generator': ['business-documents-generators', 'customer-service-support', 'marketing-business-growth'],
  'business-expense-tracker': ['business-operations-workflow', 'business-finance-accounting', 'freelancer-small-business-tools'],

  // Previously added 10 tools
  'business-startup-cost-calculator': ['startup-business-planning', 'business-finance-accounting', 'freelancer-small-business-tools'],
  'business-roi-calculator': ['business-analytics-reporting', 'business-finance-accounting', 'marketing-business-growth'],
  'sales-tax-estimator': ['legal-compliance-planning', 'business-finance-accounting', 'ecommerce-online-business'],
  'sales-commission-calculator': ['sales-crm-tools', 'team-productivity', 'pricing-profit-revenue'],
  'cac-calculator': ['marketing-business-growth', 'customer-service-support', 'business-analytics-reporting'],
  'clv-calculator': ['customer-service-support', 'business-analytics-reporting', 'sales-crm-tools'],
  'inventory-turnover-calculator': ['inventory-stock-management', 'ecommerce-online-business', 'business-operations-workflow'],
  'ecommerce-profit-calculator': ['ecommerce-online-business', 'pricing-profit-revenue', 'business-finance-accounting'],
  'business-valuation-estimator': ['business-analytics-reporting', 'business-finance-accounting', 'startup-business-planning'],
  'swot-analysis-generator': ['startup-business-planning', 'business-operations-workflow', 'business-documents-generators'],

  // 8 Newly Added Tools (Total 36)
  'business-plan-builder': ['startup-business-planning', 'business-documents-generators', 'freelancer-small-business-tools'],
  'revenue-growth-calculator': ['pricing-profit-revenue', 'business-analytics-reporting', 'startup-business-planning'],
  'sales-growth-calculator': ['sales-crm-tools', 'business-analytics-reporting', 'pricing-profit-revenue'],
  'marketing-roi-calculator': ['marketing-business-growth', 'business-analytics-reporting'],
  'advertising-budget-calculator': ['marketing-business-growth', 'business-finance-accounting', 'ecommerce-online-business'],
  'stock-reorder-calculator': ['inventory-stock-management', 'business-operations-workflow', 'ecommerce-online-business'],
  'project-cost-calculator': ['project-task-management', 'business-operations-workflow', 'freelancer-small-business-tools'],
  'employee-cost-calculator': ['team-productivity', 'business-finance-accounting', 'project-task-management'],
};

export function getCategory15BySlug(slug?: string | null): Category15Meta | undefined {
  if (!slug) return undefined;
  return CATEGORY_15_MAP[slug as Category15Slug];
}

export function getToolCountForCategory15(slug: Category15Slug, publishedSlugs: Set<string>): number {
  let count = 0;
  for (const [toolSlug, cats] of Object.entries(TOOL_CATEGORY_15_LINKS)) {
    if (publishedSlugs.has(toolSlug) && cats.includes(slug)) {
      count += 1;
    }
  }
  return count;
}

export function toolMatchesCategory15(toolSlug: string, categorySlug: string): boolean {
  const mapped = TOOL_CATEGORY_15_LINKS[toolSlug];
  if (!mapped) return false;
  return mapped.includes(categorySlug as Category15Slug);
}
