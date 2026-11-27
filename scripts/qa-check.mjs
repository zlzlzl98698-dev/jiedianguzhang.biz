import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');

if (!fs.existsSync(DIST)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, list);
    } else if (entry.name.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

const htmlFiles = walkHtml(DIST);
const titles = new Map();
const descriptions = new Map();
const h1s = new Map();
const brokenLinks = [];
const badAffiliateLinks = [];
const missingImages = [];
const missingAltImages = [];
const inboundCounts = new Map();

function normalizeRoute(href) {
  let clean = href.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return null;
  if (clean === '/') return '/index.html';
  if (clean.endsWith('/')) return `${clean}index.html`;
  if (/\.[a-z0-9]+$/i.test(clean)) return clean;
  return `${clean}/index.html`;
}

function routeExists(href) {
  const norm = normalizeRoute(href);
  if (!norm) return true;
  const candidate1 = path.join(DIST, norm.replace(/^\//, ''));
  const candidate2 = path.join(DIST, href.split('#')[0].split('?')[0].replace(/^\//, ''));
  return fs.existsSync(candidate1) || fs.existsSync(candidate2);
}

for (const file of htmlFiles) {
  const rel = '/' + path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');
  if (rel === '/404.html') continue;

  // Title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (title) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(rel);
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (desc) {
    if (!descriptions.has(desc)) descriptions.set(desc, []);
    descriptions.get(desc).push(rel);
  }

  // H1
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  );
  if (h1Matches.length !== 1) {
    console.warn(`[H1 COUNT WARNING] ${rel} has ${h1Matches.length} <h1> tags`);
  }
  if (h1Matches[0]) {
    if (!h1s.has(h1Matches[0])) h1s.set(h1Matches[0], []);
    h1s.get(h1Matches[0]).push(rel);
  }

  // Links & Affiliate Checks
  const aRegex = /<a\s+([^>]+)>/gi;
  let m;
  while ((m = aRegex.exec(html)) !== null) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/href="([^"]+)"/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1];

    if (href.startsWith('/')) {
      if (!routeExists(href)) {
        brokenLinks.push({ page: rel, href });
      } else {
        const target = normalizeRoute(href);
        inboundCounts.set(target, (inboundCounts.get(target) || 0) + 1);
      }
    }

    if (attrs.includes('data-affiliate-brand') || (href.startsWith('http') && /gsyvipaff|twilightaff|flycataff|breezenetaff|dalaoyunaff|xingdaomeng|invisibleaff|xiaomingtg|worryfreeaff|v2yunvipaff|fireflyaff|2maoyunaff|yuzoucloud|vipaff\.cc|civetnet|jlyvipaff|gntaff|1flyunaff|sogoyunaff|kosingaff|speedworldaff|flashleapaff|gcvipaff|shandianshuaff|yunjiexianaff|liulianyunaff|shenxingaff|huanqiutiaff|ladderaff|lingdongaff|wavenetaff|edgenovaaff/.test(href))) {
      const hasRel = /rel="[^"]*nofollow[^"]*sponsored[^"]*noopener[^"]*"/i.test(attrs) ||
        (/nofollow/.test(attrs) && /sponsored/.test(attrs) && /noopener/.test(attrs));
      const hasBlank = /target="_blank"/i.test(attrs);
      if (!hasRel || !hasBlank) {
        badAffiliateLinks.push({ page: rel, href });
      }
    }
  }

  // Images
  const imgRegex = /<img\s+([^>]+)>/gi;
  let im;
  while ((im = imgRegex.exec(html)) !== null) {
    const attrs = im[1];
    const srcMatch = attrs.match(/src="([^"]+)"/i);
    const altMatch = attrs.match(/alt="([^"]*)"/i);
    if (!altMatch || !altMatch[1].trim()) {
      missingAltImages.push({ page: rel, src: srcMatch?.[1] || 'unknown' });
    }
    if (srcMatch && srcMatch[1].startsWith('/')) {
      const imgPath = path.join(DIST, decodeURIComponent(srcMatch[1]).replace(/^\//, ''));
      const pubPath = path.join(PUBLIC_DIR, decodeURIComponent(srcMatch[1]).replace(/^\//, ''));
      if (!fs.existsSync(imgPath) && !fs.existsSync(pubPath)) {
        missingImages.push({ page: rel, src: srcMatch[1] });
      }
    }
  }
}

const dupTitles = [...titles.entries()].filter(([, pages]) => pages.length > 1);
const dupDescs = [...descriptions.entries()].filter(([, pages]) => pages.length > 1);
const dupH1s = [...h1s.entries()].filter(([, pages]) => pages.length > 1);
const orphans = htmlFiles
  .map((f) => '/' + path.relative(DIST, f).replace(/\\/g, '/'))
  .filter((r) => r !== '/index.html' && r !== '/404.html' && (inboundCounts.get(r) || 0) === 0);

const report = {
  checkedAt: new Date().toISOString(),
  totalHtmlPages: htmlFiles.length,
  duplicateTitles: dupTitles.length,
  duplicateDescriptions: dupDescs.length,
  duplicateH1s: dupH1s.length,
  brokenInternalLinks: brokenLinks.length,
  badAffiliateLinks: badAffiliateLinks.length,
  missingImages: missingImages.length,
  missingAltImages: missingAltImages.length,
  orphanPages: orphans.length,
  details: {
    dupTitles,
    dupDescs,
    dupH1s,
    brokenLinks: brokenLinks.slice(0, 30),
    badAffiliateLinks,
    missingImages,
    missingAltImages,
    orphans,
  },
};

fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports', 'qa-summary.json'), JSON.stringify(report, null, 2));

console.log('=== QA SUMMARY ===');
console.log(JSON.stringify({ ...report, details: undefined }, null, 2));

if (brokenLinks.length > 0 || badAffiliateLinks.length > 0 || missingImages.length > 0 || missingAltImages.length > 0 || dupTitles.length > 0) {
  console.error('QA Issues found! See reports/qa-summary.json');
  console.error(JSON.stringify(report.details, null, 2));
  process.exit(1);
}
console.log('All core QA checks passed with 0 errors!');
