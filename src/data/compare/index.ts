import type { BrandComparisonDoc } from './types';
import { COMPARISONS_A } from './comparisons-a';
import { COMPARISONS_B } from './comparisons-b';

export type { BrandComparisonDoc } from './types';

export const ALL_COMPARISONS: BrandComparisonDoc[] = [...COMPARISONS_A, ...COMPARISONS_B];

export function getComparisonBySlug(slug: string): BrandComparisonDoc | undefined {
  return ALL_COMPARISONS.find((c) => c.slug === slug);
}
