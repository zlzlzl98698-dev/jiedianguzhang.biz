import type { BrandReviewDoc } from './types';
import { FLAGSHIP_REVIEWS } from './reviews-flagship';
import { TIER1A_REVIEWS } from './reviews-tier1a';
import { TIER1B_REVIEWS } from './reviews-tier1b';
import { TIER2A_REVIEWS } from './reviews-tier2a';
import { TIER2B_REVIEWS } from './reviews-tier2b';
import { HISTORICAL_REVIEWS } from './reviews-historical';
import { SPARSE_A_REVIEWS } from './reviews-sparse-a';
import { SPARSE_B_REVIEWS } from './reviews-sparse-b';
import { FLAGSHIP_ENRICHMENT, type ReviewEnrichment } from './enrich-flagship';
import { RICH_ENRICHMENT_1 } from './enrich-rich-1';
import { RICH_ENRICHMENT_2 } from './enrich-rich-2';
import { RICH_ENRICHMENT_3 } from './enrich-rich-3';
import { SPARSE_ENRICHMENT } from './enrich-sparse';
import { SPARSE_ENRICHMENT_2 } from './enrich-sparse-2';
import { SPARSE_ENRICHMENT_3 } from './enrich-sparse-3';
import { DEEP_ENRICHMENT_1 } from './enrich-deep-1';
import { DEEP_ENRICHMENT_2 } from './enrich-deep-2';
import { DEEP_ENRICHMENT_3 } from './enrich-deep-3';
import { DEEP_ENRICHMENT_4 } from './enrich-deep-4';
import { DEEP_ENRICHMENT_5 } from './enrich-deep-5';
import { DEEP_ENRICHMENT_6 } from './enrich-deep-6';
import { DEEP_ENRICHMENT_7 } from './enrich-deep-7';
import { DEEP_ENRICHMENT_8 } from './enrich-deep-8';
import { DEEP_ENRICHMENT_9 } from './enrich-deep-9';

export type { BrandReviewDoc, ReviewBlueprintId, ReviewSection } from './types';

const ALL_BASE_REVIEWS: BrandReviewDoc[] = [
  ...FLAGSHIP_REVIEWS,
  ...TIER1A_REVIEWS,
  ...TIER1B_REVIEWS,
  ...TIER2A_REVIEWS,
  ...TIER2B_REVIEWS,
  ...HISTORICAL_REVIEWS,
  ...SPARSE_A_REVIEWS,
  ...SPARSE_B_REVIEWS,
];

const ENRICHMENT_MAPS: Record<string, ReviewEnrichment>[] = [
  FLAGSHIP_ENRICHMENT,
  RICH_ENRICHMENT_1,
  RICH_ENRICHMENT_2,
  RICH_ENRICHMENT_3,
  SPARSE_ENRICHMENT,
  SPARSE_ENRICHMENT_2,
  SPARSE_ENRICHMENT_3,
  DEEP_ENRICHMENT_1,
  DEEP_ENRICHMENT_2,
  DEEP_ENRICHMENT_3,
  DEEP_ENRICHMENT_4,
  DEEP_ENRICHMENT_5,
  DEEP_ENRICHMENT_6,
  DEEP_ENRICHMENT_7,
  DEEP_ENRICHMENT_8,
  DEEP_ENRICHMENT_9,
];

function mergeReview(base: BrandReviewDoc): BrandReviewDoc {
  const extraSections = [...base.sections];
  const extraFaq = [...base.faq];

  for (const map of ENRICHMENT_MAPS) {
    const ext = map[base.slug];
    if (!ext) continue;
    for (const s of ext.sections) {
      if (!extraSections.some((existing) => existing.id === s.id)) {
        // Insert before final peer comparison matrix when blueprint finishes on peerMatrix,
        // keeping structural diversity intact while preserving natural reading conclusion at end.
        const peerIdx = extraSections.findIndex((x) => x.embedWidget === 'peerMatrix');
        if (peerIdx > 0) {
          extraSections.splice(peerIdx, 0, s);
        } else {
          extraSections.push(s);
        }
      }
    }
    for (const f of ext.faq) {
      if (!extraFaq.some((existing) => existing.q === f.q)) {
        extraFaq.push(f);
      }
    }
  }

  return {
    ...base,
    sections: extraSections,
    faq: extraFaq,
  };
}

export const ALL_BRAND_REVIEWS: BrandReviewDoc[] = ALL_BASE_REVIEWS.map(mergeReview);

export function getBrandReview(slug: string): BrandReviewDoc | undefined {
  return ALL_BRAND_REVIEWS.find((r) => r.slug === slug);
}
