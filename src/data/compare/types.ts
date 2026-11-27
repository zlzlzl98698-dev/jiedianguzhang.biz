export interface BrandComparisonDoc {
  slug: string;
  brandASlug: string;
  brandBSlug: string;
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  badge: string;
  answerSummary: string;
  conditions: string[];
  specRows: {
    dimension: string;
    brandAVal: string;
    brandBVal: string;
    verdict: string;
  }[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  audienceDecision: {
    chooseA: string[];
    chooseB: string[];
    avoidBothIf: string;
  };
  faq: { q: string; a: string }[];
  verifiedAt: string;
  updatedAt: string;
}
