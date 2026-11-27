export type DataStatus = 'measured' | 'vendor' | 'historical' | 'partial' | 'unavailable' | 'not-tested' | 'pending-verification';

export interface BrandPlan {
  name: string;
  billingCycle: '月付' | '季付' | '半年付' | '年付' | '两年付' | '三年付' | '一次性';
  priceCny: number;
  trafficGb: number | null;
  trafficLabel: string;
  trafficCycle: string;
  costPerGb?: string;
  monthlyEquivalent?: string;
  note?: string;
}

export interface SpeedTestEntry {
  region: string;
  latencyMs: number | null;
  downloadMbps: number | null;
  note?: string;
}

export interface SpeedTestScreenshot {
  file: string;
  testedAt: string;
  protocolDisplayed: string;
  toolFamily: string;
  dateConfidence: string;
  caption: string;
  reviewNote?: string;
}

export interface ServiceAvailabilityItem {
  service: 'ChatGPT' | 'Claude' | 'Gemini' | 'Netflix' | 'Disney+' | 'YouTube' | 'HBO Max' | 'TikTok' | 'Spotify';
  status: 'supported' | 'node-dependent' | 'partial' | 'unavailable' | 'not-tested' | 'pending';
  note: string;
  sourceType: 'vendor' | 'measured' | 'historical' | 'pending';
}

export interface BrandEntity {
  brandId: string;
  name: string;
  englishName: string;
  aliases: string[];
  slug: string;
  logo: string | null;
  accentColor: string;
  officialUrl: string | null;
  affiliateUrl: string | null;
  affiliateStatus: 'active-recorded' | 'format-anomaly' | 'historical-unverified' | 'unverified';
  promoTier: 'primary' | 'tier1' | 'standard' | 'historical';
  tierRank: number;
  couponCode: string | null;
  couponRestrictions: string;
  launchYear: string;
  entrySummary: string;
  protocols: string[];
  lineTypes: string[];
  nodeRegions: string[];
  clientSupport: string[];
  subscriptionSupport: 'both' | 'proprietary-only' | 'third-party-only' | 'pending';
  deviceLimit: string;
  paymentMethods: string[];
  plans: BrandPlan[];
  speedTests: {
    batchDate: string;
    isPeakHour: boolean;
    dataStatus: DataStatus;
    note: string;
    entries: SpeedTestEntry[];
  } | null;
  speedtestImage: SpeedTestScreenshot | null;
  evidenceImages: {
    file: string;
    title: string;
    testedAt: string;
    environment: string;
    protocol: string;
    summary: string;
  }[];
  serviceAvailability: ServiceAvailabilityItem[];
  refundPolicy: string;
  advantages: string[];
  limitations: string[];
  riskRecords: string[];
  faultRecords: string[];
  conflictNotes: string[];
  dataSources: string[];
  dataStatus: DataStatus;
  verifiedAt: string;
  updatedAt: string;
  summary: string;
  uniqueAngle: string;
  suitableFor: string[];
  notSuitableFor: string[];
  faq: { q: string; a: string }[];
}
