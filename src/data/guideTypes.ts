export type GuideCategory =
  | 'Business Foundations'
  | 'Startup & Strategy'
  | 'Marketing & Digital'
  | 'Sales & Customers'
  | 'Finance & Accounting'
  | 'Operations & Growth';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
}

export interface BusinessGuide {
  slug: string;
  title: string;
  category: GuideCategory;
  readTime: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  sections: GuideSection[];
  keyTakeaways: string[];
  estimateDisclaimer?: string;
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  'Business Foundations',
  'Startup & Strategy',
  'Marketing & Digital',
  'Sales & Customers',
  'Finance & Accounting',
  'Operations & Growth',
];

export const GUIDE_CATEGORY_STYLES: Record<
  GuideCategory,
  { badge: string; accent: string; border: string }
> = {
  'Business Foundations': {
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
    accent: 'from-sky-500 to-blue-600',
    border: 'hover:border-sky-400',
  },
  'Startup & Strategy': {
    badge: 'bg-purple-100 text-[#6B21A8] dark:bg-purple-950/70 dark:text-purple-300',
    accent: 'from-[#9333EA] to-indigo-600',
    border: 'hover:border-[#9333EA]',
  },
  'Marketing & Digital': {
    badge: 'bg-pink-100 text-pink-800 dark:bg-pink-950/70 dark:text-pink-300',
    accent: 'from-pink-500 to-rose-600',
    border: 'hover:border-pink-400',
  },
  'Sales & Customers': {
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300',
    accent: 'from-teal-500 to-emerald-600',
    border: 'hover:border-teal-400',
  },
  'Finance & Accounting': {
    badge: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300',
    accent: 'from-amber-500 to-orange-600',
    border: 'hover:border-amber-400',
  },
  'Operations & Growth': {
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    accent: 'from-indigo-500 to-violet-600',
    border: 'hover:border-indigo-400',
  },
};
