import { TIER1_BRANDS } from './tier1';
import { TIER2_BRANDS } from './tier2';
import type { BrandEntity } from './types';

export type { BrandEntity, BrandPlan, DataStatus, SpeedTestEntry, SpeedTestScreenshot, ServiceAvailabilityItem } from './types';

export const ALL_BRANDS: BrandEntity[] = [...TIER1_BRANDS, ...TIER2_BRANDS];

export const BRAND_BY_SLUG: Record<string, BrandEntity> = Object.fromEntries(
  ALL_BRANDS.map((b) => [b.slug, b])
);

export const PRIMARY_BRAND = BRAND_BY_SLUG['guangsuyun'];

export const TIER1_PROMO_BRANDS = ALL_BRANDS.filter(
  (b) => b.promoTier === 'primary' || b.promoTier === 'tier1'
);

export const MEASURED_BRANDS = ALL_BRANDS.filter((b) => b.speedtestImage !== null);

export function getBrandBySlug(slug: string): BrandEntity | undefined {
  return BRAND_BY_SLUG[slug];
}

export function getLowestMonthlyPrice(brand: BrandEntity): number | null {
  const monthlyPlans = brand.plans.filter((p) => p.billingCycle === '月付');
  if (monthlyPlans.length === 0) return null;
  return Math.min(...monthlyPlans.map((p) => p.priceCny));
}
