# SEO-STRATEGY.md — 搜索引擎优化与关键词主权策略

## 1. 关键词主权（URL Keyword Ownership）

每个核心搜索意图指定唯一权威 URL，站内其他文章通过上下文内链支持主权页，杜绝站内互抢（Cannibalization）：

| 核心关键词 | 唯一主权 URL | 搜索意图 |
|---|---|---|
| 节点故障诊断 | `/diagnose/` | 交互式故障排障入口 |
| 节点超时 | `/troubleshooting/node-timeout/` | 信息型排障 |
| 节点全部超时 | `/troubleshooting/all-nodes-timeout/` | 信息型排障 |
| 订阅更新失败 | `/troubleshooting/subscription-failed/` | 信息型排障 |
| 订阅 200 空内容 | `/troubleshooting/subscription-http-200-empty/` | 信息型排障 |
| DNS 解析失败 | `/troubleshooting/dns-error/` | 信息型排障 |
| Clash Verge 连接故障 | `/troubleshooting/clash-verge/` | 客户端故障排障 |
| 光速云评测 | `/brands/guangsuyun/` | 商业调研旗舰页 |
| 光速云套餐价格 | `/brands/guangsuyun/pricing/` | 套餐核价页 |
| 机场品牌库 | `/brands/` | 品牌数据库 |
| 机场推荐 | `/recommend/` | 商业转化聚合页 |

## 2. 技术 SEO 实施清单

- **Meta 与规范标签**：`SEOHead.astro` 为每个页面生成唯一 `<title>`、`<meta name="description">`、自引用 `<link rel="canonical">`、Open Graph、Twitter Card。
- **结构化数据（JSON-LD）**：
  - 首页：`Organization` + `WebSite`（含 `SearchAction`）
  - 品牌库与专题页：`CollectionPage` / `ItemList`
  - 故障指南与品牌评测：`Article` + `FAQPage` + `HowTo`（仅与页面真实可见内容完全一致时挂载）
  - 客户端档案：`SoftwareApplication`
  - 全站内页：`BreadcrumbList`
- **索引基础设施**：`trailingSlash: 'always'`、自动生成 `sitemap-index.xml`、动态 `robots.txt`、`rss.xml`、Apache 301/404 规则以及 Pagefind 全文索引。
- **搜索量合规**：`data/seo/keywords.json` 与 `search-performance.json` 中尚未接入 GSC/Bing 的搜索量字段全部标为「待获取」，零编造。
