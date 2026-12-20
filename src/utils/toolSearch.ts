import { CATEGORIES_15, toolMatchesCategory15 } from '../data/categories15';
import { CountryCode, getCountryByCode } from '../data/countries';
import {
  BusinessType,
  DetailedCategory,
  SortOption,
  ToolDefinition,
  ToolType,
} from '../data/toolTypes';

export interface ToolFilterCriteria {
  query?: string;
  country?: CountryCode | 'all';
  category?: string; // supports ToolCategoryId ('calculators'|'finance'|'productivity') OR DetailedCategory OR 'all'
  businessType?: BusinessType | 'all';
  toolType?: ToolType | 'all';
  sort?: SortOption;
}

export interface SearchSuggestion {
  label: string;
  kind: 'tool' | 'category' | 'country' | 'keyword';
  value: string;
  url?: string;
}

function normalize(str: string): string {
  return str.toLowerCase().trim();
}

export function matchesToolQuery(tool: ToolDefinition, rawQuery: string): boolean {
  const q = normalize(rawQuery);
  if (!q) return true;

  const tokens = q.split(/\s+/).filter(Boolean);
  const countryNames = tool.countries
    .map((code) => {
      const c = getCountryByCode(code);
      return c ? `${c.name} ${c.shortName} ${c.currencyCode} ${c.isoCode}` : code;
    })
    .join(' ');

  const haystack = normalize(
    [
      tool.name,
      tool.shortName,
      tool.shortDescription,
      tool.categoryLabel,
      tool.detailedCategory,
      ...(tool.secondaryCategories || []),
      ...tool.businessTypes,
      tool.toolType,
      ...tool.keywords,
      countryNames,
    ].join(' ')
  );

  return tokens.every((token) => haystack.includes(token));
}

function relevanceScore(tool: ToolDefinition, rawQuery: string): number {
  const q = normalize(rawQuery);
  if (!q) {
    return (tool.featured ? 40 : 0) + (tool.popular ? 25 : 0) + (tool.isNew ? 10 : 0);
  }
  const name = normalize(tool.name);
  const shortName = normalize(tool.shortName);
  const cat = normalize(tool.detailedCategory);
  let score = 0;

  if (name === q || shortName === q) score += 120;
  else if (name.startsWith(q)) score += 90;
  else if (name.includes(q)) score += 65;

  if (cat.includes(q)) score += 35;
  if (tool.keywords.some((k) => normalize(k) === q)) score += 45;
  else if (tool.keywords.some((k) => normalize(k).includes(q))) score += 25;

  if (normalize(tool.shortDescription).includes(q)) score += 15;
  if (tool.toolType.toLowerCase().includes(q)) score += 15;
  if (tool.businessTypes.some((bt) => normalize(bt).includes(q))) score += 12;

  if (tool.popular) score += 6;
  if (tool.featured) score += 4;
  return score;
}

export function filterAndSortTools(
  tools: ToolDefinition[],
  criteria: ToolFilterCriteria
): ToolDefinition[] {
  const {
    query = '',
    country = 'all',
    category = 'all',
    businessType = 'all',
    toolType = 'all',
    sort = 'relevant',
  } = criteria;

  // Strictly enforce published-only visibility in public listings and search
  const filtered = tools.filter((tool) => {
    if (tool.status !== 'published') return false;

    if (country !== 'all' && !tool.countries.includes(country)) {
      return false;
    }

    if (category && category !== 'all') {
      const catNorm = normalize(category);
      const matchesLegacy = normalize(tool.category) === catNorm;
      const matchesPrimary = normalize(tool.detailedCategory) === catNorm;
      const matchesSecondary = (tool.secondaryCategories || []).some(
        (c) => normalize(c) === catNorm
      );
      const matches15 = toolMatchesCategory15(tool.slug, category);
      if (!matchesLegacy && !matchesPrimary && !matchesSecondary && !matches15) return false;
    }

    if (businessType !== 'all' && !tool.businessTypes.includes(businessType)) {
      return false;
    }

    if (toolType !== 'all' && tool.toolType !== toolType) {
      return false;
    }

    if (!matchesToolQuery(tool, query)) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  if (sort === 'alphabetical') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'recent') {
    sorted.sort((a, b) => {
      const dateDiff = b.addedAt.localeCompare(a.addedAt);
      if (dateDiff !== 0) return dateDiff;
      return a.name.localeCompare(b.name);
    });
  } else {
    sorted.sort((a, b) => {
      const scoreDiff = relevanceScore(b, query) - relevanceScore(a, query);
      if (scoreDiff !== 0) return scoreDiff;
      return a.name.localeCompare(b.name);
    });
  }

  return sorted;
}

export function getAutocompleteSuggestions(
  tools: ToolDefinition[],
  rawQuery: string,
  limit = 7
): SearchSuggestion[] {
  const q = normalize(rawQuery);
  const published = tools.filter((t) => t.status === 'published');
  if (!q) {
    return published
      .filter((t) => t.popular)
      .slice(0, 6)
      .map((t) => ({ label: t.name, kind: 'tool', value: t.name, url: t.url }));
  }

  const results: SearchSuggestion[] = [];
  const seen = new Set<string>();

  const matchedTools = [...published]
    .filter((t) => matchesToolQuery(t, q))
    .sort((a, b) => relevanceScore(b, q) - relevanceScore(a, q));

  for (const tool of matchedTools) {
    if (results.length >= limit) break;
    const key = `tool:${tool.slug}`;
    if (!seen.has(key)) {
      seen.add(key);
      results.push({
        label: tool.name,
        kind: 'tool',
        value: tool.detailedCategory,
        url: tool.url,
      });
    }
  }

  if (results.length < limit) {
    for (const cat15 of CATEGORIES_15) {
      if (results.length >= limit) break;
      if (normalize(cat15.name).includes(q) || normalize(cat15.shortName).includes(q)) {
        results.push({ label: cat15.name, kind: 'category', value: cat15.slug });
      }
    }
  }

  if (results.length < limit) {
    const categories = new Set<DetailedCategory>();
    published.forEach((t) => {
      categories.add(t.detailedCategory);
      t.secondaryCategories?.forEach((sc) => categories.add(sc));
    });
    for (const cat of categories) {
      if (results.length >= limit) break;
      if (normalize(cat).includes(q)) {
        results.push({ label: cat, kind: 'category', value: cat });
      }
    }
  }

  return results;
}

export function countActiveFilters(criteria: ToolFilterCriteria): number {
  let count = 0;
  if (criteria.query && criteria.query.trim()) count += 1;
  if (criteria.country && criteria.country !== 'all') count += 1;
  if (criteria.category && criteria.category !== 'all') count += 1;
  if (criteria.businessType && criteria.businessType !== 'all') count += 1;
  if (criteria.toolType && criteria.toolType !== 'all') count += 1;
  return count;
}
