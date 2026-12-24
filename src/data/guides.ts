import { GUIDES_PART_1 } from './guidesPart1';
import { GUIDES_PART_2 } from './guidesPart2';
import {
  BusinessGuide,
  GUIDE_CATEGORIES,
  GUIDE_CATEGORY_STYLES,
  GuideCategory,
  GuideSection,
} from './guideTypes';

export type { BusinessGuide, GuideCategory, GuideSection };
export { GUIDE_CATEGORIES, GUIDE_CATEGORY_STYLES };

export const BUSINESS_GUIDES: BusinessGuide[] = [
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
];

export function getGuideBySlug(slug?: string | null): BusinessGuide | undefined {
  if (!slug) return undefined;
  return BUSINESS_GUIDES.find((g) => g.slug === slug);
}

export function getGuidesByCategory(category: GuideCategory): BusinessGuide[] {
  return BUSINESS_GUIDES.filter((g) => g.category === category);
}
