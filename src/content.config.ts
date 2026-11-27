import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  h1: z.string().optional(),
  pubDate: z.string(),
  updatedDate: z.string(),
  verifiedAt: z.string(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  author: z.string().default('节点故障技术编辑组'),
  cover: z.string().optional(),
  answer: z.string(),
  conditions: z.array(z.string()).default([]),
  faq: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  howToSteps: z.array(z.string()).default([]),
  sources: z.array(z.string()).default(['节点故障实测与排障工程规范']),
  entities: z.array(z.string()).default([]),
  pillar: z.string().default('troubleshooting'),
  relatedSlugs: z
    .array(
      z.object({
        title: z.string(),
        href: z.string(),
        description: z.string().optional(),
        tag: z.string().optional(),
      })
    )
    .default([]),
  searchIntent: z.string().default('informational-troubleshooting'),
  primaryKeyword: z.string(),
  dataStatus: z
    .enum(['measured', 'vendor', 'historical', 'partial', 'unavailable', 'not-tested', 'pending-verification'])
    .default('measured'),
  draft: z.boolean().default(false),
});

const articlesSchema = articleSchema.extend({
  pillar: z.enum([
    'recommend',
    'pricing',
    'brands',
    'vpn',
    'clients',
    'services',
    'network',
    'guides',
    'troubleshooting',
    'risks',
  ]),
  parentTopic: z.string(),
  secondaryKeywords: z.array(z.string()).default([]),
  relatedBrands: z.array(z.string()).default([]),
  contentType: z.enum(['tutorial', 'troubleshooting', 'comparison', 'knowledge', 'pricing', 'risk']).default('knowledge'),
  conversionIntent: z.string().default('assist-decision'),
});

const troubleshooting = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/troubleshooting' }),
  schema: articleSchema,
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: articlesSchema,
});

export const collections = { troubleshooting, articles };
