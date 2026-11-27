import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const REPORTS_SCRATCH = 'C:/Users/Pro User/.gemini/antigravity/brain/b41dcc89-dc4f-470c-9edf-fc185fdf6fb8/scratch/tier3_audit_result.json';

function extractArticleCjk(html) {
  const m = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const block = m ? m[1] : '';
  const noCode = block.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  const text = noCode.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  const cjk = text.match(/[\u4e00-\u9fff]/g);
  return { cjk: cjk ? cjk.length : 0, text, rawHtml: block };
}

function checkRawMarkdownLeak(htmlArticleBlock) {
  const cleaned = htmlArticleBlock
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');
  const plain = cleaned.replace(/<[^>]+>/g, ' ');
  const leaks = [];
  if (/\*\*[^*\n]{2,80}\*\*/.test(plain)) leaks.push('raw **bold**');
  if (/`[^`\n]{2,60}`/.test(plain)) leaks.push('raw `code`');
  if (/\[[^\]\n]{2,60}\]\(\/[a-z0-9/_-]+\/?\)/i.test(plain)) leaks.push('raw [md](link)');
  return leaks;
}

function walkHtml(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(full));
    else if (e.name === 'index.html') out.push(full);
  }
  return out;
}

const kwMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/keywords/article-keyword-map.json'), 'utf8'));
const kwItems = Array.isArray(kwMap) ? kwMap : kwMap.items || [];
const publishedL3 = kwItems.filter((k) => k.contentStatus === 'published' || k.status === 'published');
const plannedL3 = kwItems.filter((k) => k.contentStatus === 'planned' || k.status === 'planned');

const UPGRADED_SET = new Set([
  '/troubleshooting/clash-verge/',
  '/troubleshooting/node-timeout/',
  '/troubleshooting/subscription-http-200-empty/',
]);

const errors = [];
const warnings = [];

// 1. Check all 23 L3 articles
const l3Stats = [];
for (const item of publishedL3) {
  const url = item.targetUrl || item.url;
  const rel = url.replace(/^\/|\/$/g, '');
  const filePath = path.join(DIST, rel, 'index.html');
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing L3 build file: ${url}`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  const { cjk, rawHtml } = extractArticleCjk(html);
  const leaks = checkRawMarkdownLeak(rawHtml);
  if (leaks.length) errors.push(`Raw markdown leak in L3 ${url}: ${leaks.join(', ')}`);
  const isUpgraded = UPGRADED_SET.has(url);
  if (isUpgraded && cjk < 3800) {
    errors.push(`Upgraded L3 too short (${cjk} CJK < 3800): ${url}`);
  } else if (cjk < 2600) {
    errors.push(`Published L3 too short (${cjk} CJK < 2600): ${url}`);
  }
  if (item.contentType === 'troubleshooting' && /data-affiliate-brand/i.test(rawHtml)) {
    errors.push(`Pure troubleshooting L3 contains affiliate CTA: ${url}`);
  }
  if (/"AggregateRating"/i.test(html)) {
    errors.push(`Forbidden AggregateRating schema in ${url}`);
  }
  l3Stats.push({ url, cjk, type: isUpgraded ? 'upgraded-existing' : 'new-p0', contentType: item.contentType });
}

// 2. Check all 32 Brand Reviews
const SPARSE_SLUGS = new Set([
  'dalaoyun', 'yuzhou', 'jilian', 'guangnian', 'kexin', 'sujie',
  'shandianshu', 'yunjiexian', 'liulianyun', 'shenxing', 'huanqiuti', 'tiziyun',
]);
const reviewsDir = path.join(DIST, 'reviews');
const reviewStats = [];
if (!fs.existsSync(path.join(reviewsDir, 'index.html'))) {
  errors.push('Missing /reviews/index.html');
} else {
  const slugDirs = fs.readdirSync(reviewsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  if (slugDirs.length !== 32) {
    errors.push(`Expected 32 review pages, got ${slugDirs.length}`);
  }
  for (const slug of slugDirs) {
    const html = fs.readFileSync(path.join(reviewsDir, slug, 'index.html'), 'utf8');
    const { cjk, rawHtml } = extractArticleCjk(html);
    const leaks = checkRawMarkdownLeak(rawHtml);
    if (leaks.length) errors.push(`Raw markdown leak in /reviews/${slug}/: ${leaks.join(', ')}`);
    if (/"AggregateRating"/i.test(html)) errors.push(`Forbidden AggregateRating schema in /reviews/${slug}/`);

    const minTarget = slug === 'guangsuyun' ? 12000 : SPARSE_SLUGS.has(slug) ? 4800 : 9000;
    if (cjk < minTarget) {
      errors.push(`/reviews/${slug}/ CJK too short (${cjk} < ${minTarget})`);
    }
    // Check affiliate rel attributes if affiliate link exists
    const affLinks = [...html.matchAll(/<a[^>]+data-affiliate-brand[^>]*>/gi)].map((m) => m[0]);
    for (const aTag of affLinks) {
      if (!/rel=["'][^"']*nofollow[^"']*sponsored/i.test(aTag)) {
        errors.push(`Affiliate link missing rel="nofollow sponsored" in /reviews/${slug}/`);
      }
    }
    reviewStats.push({ slug, tier: slug === 'guangsuyun' ? 'flagship' : SPARSE_SLUGS.has(slug) ? 'sparse' : 'rich', cjk, minTarget });
  }
}

// 3. Check all 8 Brand Comparisons
const compareDir = path.join(DIST, 'compare');
const compareStats = [];
if (!fs.existsSync(path.join(compareDir, 'index.html'))) {
  errors.push('Missing /compare/index.html');
} else {
  const cmpSlugs = fs.readdirSync(compareDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  if (cmpSlugs.length !== 8) {
    errors.push(`Expected 8 comparison pages, got ${cmpSlugs.length}`);
  }
  for (const slug of cmpSlugs) {
    const html = fs.readFileSync(path.join(compareDir, slug, 'index.html'), 'utf8');
    const { cjk, rawHtml } = extractArticleCjk(html);
    const leaks = checkRawMarkdownLeak(rawHtml);
    if (leaks.length) errors.push(`Raw markdown leak in /compare/${slug}/: ${leaks.join(', ')}`);
    if (cjk < 3500) errors.push(`/compare/${slug}/ CJK too short (${cjk} < 3500)`);
    compareStats.push({ slug, cjk });
  }
}

// 4. Global title & H1 uniqueness across all dist HTML
const allHtml = walkHtml(DIST);
const titles = new Map();
const h1s = new Map();
for (const file of allHtml) {
  const rel = '/' + path.relative(DIST, path.dirname(file)).replace(/\\/g, '/') + '/';
  const url = rel === '//' ? '/' : rel;
  const html = fs.readFileSync(file, 'utf8');
  const tMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const hMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = tMatch ? tMatch[1].trim() : '';
  const h1 = hMatch ? hMatch[1].replace(/<[^>]+>/g, '').trim() : '';
  if (title) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(url);
  }
  if (h1) {
    if (!h1s.has(h1)) h1s.set(h1, []);
    h1s.get(h1).push(url);
  }
}

for (const [t, urls] of titles.entries()) {
  if (urls.length > 1) errors.push(`Duplicate <title> "${t}" on: ${urls.join(', ')}`);
}
for (const [h, urls] of h1s.entries()) {
  if (urls.length > 1) errors.push(`Duplicate <h1> "${h}" on: ${urls.join(', ')}`);
}

const report = {
  totalPagesBuilt: allHtml.length,
  l3PublishedCount: l3Stats.length,
  l3PlannedCount: plannedL3.length,
  l3MinCjk: Math.min(...l3Stats.map((x) => x.cjk)),
  l3MaxCjk: Math.max(...l3Stats.map((x) => x.cjk)),
  reviewsCount: reviewStats.length,
  reviewFlagshipCjk: reviewStats.find((r) => r.slug === 'guangsuyun')?.cjk,
  reviewRichMinCjk: Math.min(...reviewStats.filter((r) => r.tier === 'rich').map((r) => r.cjk)),
  reviewRichMaxCjk: Math.max(...reviewStats.filter((r) => r.tier === 'rich').map((r) => r.cjk)),
  reviewSparseMinCjk: Math.min(...reviewStats.filter((r) => r.tier === 'sparse').map((r) => r.cjk)),
  reviewSparseMaxCjk: Math.max(...reviewStats.filter((r) => r.tier === 'sparse').map((r) => r.cjk)),
  comparisonsCount: compareStats.length,
  compareMinCjk: Math.min(...compareStats.map((c) => c.cjk)),
  compareMaxCjk: Math.max(...compareStats.map((c) => c.cjk)),
  l3Stats,
  reviewStats,
  compareStats,
  warnings,
  errors,
};

fs.writeFileSync(REPORTS_SCRATCH, JSON.stringify(report, null, 2));

console.log('=== TIER 3 AUDIT SUMMARY ===');
console.log(`Total built pages: ${report.totalPagesBuilt}`);
console.log(`L3 published: ${report.l3PublishedCount} (planned backlog: ${report.l3PlannedCount}), CJK range: ${report.l3MinCjk} - ${report.l3MaxCjk}`);
console.log(`Reviews: ${report.reviewsCount} | Flagship: ${report.reviewFlagshipCjk} CJK | Rich min/max: ${report.reviewRichMinCjk}/${report.reviewRichMaxCjk} | Sparse min/max: ${report.reviewSparseMinCjk}/${report.reviewSparseMaxCjk}`);
console.log(`Comparisons: ${report.comparisonsCount} | CJK min/max: ${report.compareMinCjk}/${report.compareMaxCjk}`);
console.log(`Warnings: ${warnings.length} | Errors: ${errors.length}`);
if (warnings.length) console.log('WARNINGS:\n' + warnings.map((w) => ' - ' + w).join('\n'));
if (errors.length) {
  console.log('ERRORS:\n' + errors.map((e) => ' - ' + e).join('\n'));
  process.exit(1);
}
