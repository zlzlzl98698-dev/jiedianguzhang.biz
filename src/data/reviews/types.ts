export type ReviewBlueprintId =
  | 'flagship-dual-evidence'
  | 'proprietary-client-first'
  | 'multi-protocol-resilience'
  | 'conflict-forensic-first'
  | 'historical-archive'
  | 'single-plan-homomorph-gap';

export interface ReviewSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    tone: 'info' | 'warn' | 'amber' | 'emerald';
    title: string;
    body: string;
  };
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  /** Visual widget to embed cleanly inside or right after this prose section */
  embedWidget?:
    | 'plans'
    | 'priceChart'
    | 'topology'
    | 'speedChart'
    | 'serviceMatrix'
    | 'conflicts'
    | 'evidenceGallery'
    | 'peerMatrix';
}

export interface BrandReviewDoc {
  slug: string;
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  blueprintId: ReviewBlueprintId;
  blueprintLabel: string;
  verdictBadge: string;
  verdictScoreNote: string;
  answerSummary: string;
  conditions: string[];
  keySpecs: { label: string; value: string; highlight?: boolean }[];
  sections: ReviewSection[];
  peerSlugs: string[];
  compareLinks: { title: string; href: string; tag: string }[];
  relatedLinks: { title: string; href: string; description: string; tag: string }[];
  faq: { q: string; a: string }[];
  verifiedAt: string;
  updatedAt: string;
}
