import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { ALL_BRANDS } from '@/data/brands';
import { stripInlineMarkdown } from '@/utils/inlineMarkdown';

export const GET: APIRoute = () => {
  const items = [
    {
      title: '节点故障交互诊断中心上线',
      link: `${SITE.url}/diagnose/`,
      description: '8 步本地代理与网络故障排查诊断引擎。',
      pubDate: new Date('2026-11-26T10:00:00+08:00').toUTCString(),
    },
    ...ALL_BRANDS.slice(0, 12).map((b) => ({
      title: `${b.name} 品牌档案与评测更新`,
      link: `${SITE.url}/brands/${b.slug}/`,
      description: stripInlineMarkdown(b.summary),
      pubDate: new Date(`${b.updatedAt}T10:00:00+08:00`).toUTCString(),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${SITE.name} (${SITE.englishName})</title>
    <link>${SITE.url}/</link>
    <description>${SITE.description}</description>
    <language>zh-CN</language>
    ${items
      .map(
        (item) => `<item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.link}</link>
      <guid>${item.link}</guid>
      <description><![CDATA[${item.description}]]></description>
      <pubDate>${item.pubDate}</pubDate>
    </item>`
      )
      .join('\n    ')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
