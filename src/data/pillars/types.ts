import type { DataStatus } from '@/data/brands/types';

export type TopicPillarId =
  | 'recommend'
  | 'pricing'
  | 'brands'
  | 'vpn'
  | 'clients'
  | 'services'
  | 'network'
  | 'guides'
  | 'troubleshooting'
  | 'risks';

export interface TopicSubheading {
  title: string;
  body: string[];
  bullets?: string[];
  ordered?: string[];
  code?: string;
}

export interface TopicTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface TopicCallout {
  tone: 'info' | 'warn' | 'tip';
  title: string;
  text: string;
}

export interface TopicSection {
  heading: string;
  body: string[];
  bullets?: string[];
  orderedSteps?: string[];
  subheadings?: TopicSubheading[];
  table?: TopicTable;
  callout?: TopicCallout;
}

export interface TopicLiveModuleSpec {
  type:
    | 'pricing-slice'
    | 'brand-slice'
    | 'brand-conflicts'
    | 'client-matrix'
    | 'service-matrix'
    | 'network-telemetry'
    | 'error-triage';
  slice: string;
  heading: string;
  subtitle?: string;
}

export interface TopicClusterGroup {
  groupName: string;
  items: {
    title: string;
    href: string;
    badge: string;
    note: string;
  }[];
  plannedL3?: string[];
}

export interface PillarTopicDoc {
  pillar: TopicPillarId;
  slug: string;
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
  answer: string;
  conditions: string[];
  sections: TopicSection[];
  table?: TopicTable;
  liveModule?: TopicLiveModuleSpec;
  pitfalls?: { myth: string; reality: string }[];
  checklist?: { title: string; items: string[] };
  clusterLinks?: TopicClusterGroup[];
  faq: { q: string; a: string }[];
  related: { title: string; href: string; tag: string }[];
  showAffiliate?: boolean;
  affiliateBrandId?: string;
  dataStatus?: DataStatus;
  sources?: string[];
}
