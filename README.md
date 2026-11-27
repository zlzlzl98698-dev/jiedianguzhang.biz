<div align="center">

<img src="./public/images/og-cover.png" alt="节点故障 Node Diagnostics 封面" width="760" />

# 节点故障 (Node Diagnostics) · `jiedianguzhang.biz`

**面向节点故障诊断、代理客户端实战、跨境线路分析与透明机场品牌评测的专业知识库平台**

[![Astro](https://img.shields.io/badge/Astro-7.4-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind_1.6-2563EB?style=flat-square)](https://pagefind.app)
[![Static Pages](https://img.shields.io/badge/Built_Pages-283_HTML-10B981?style=flat-square)](#项目规模与验证状态)

[线上域名](https://jiedianguzhang.biz/) · [部署说明](./DEPLOYMENT.md) · [SEO/GEO 审计与整改报告](./Preventive_SEO_Audit_Report.md) · [数据来源与冲突记录](./DATA-CONFLICTS.md)

</div>

---

## ✨ 核心定位与设计思路

`jiedianguzhang.biz`（中文品牌：**节点故障** / 英文品牌：**Node Diagnostics**）不是单纯罗列推广链接的导购页，而是以**故障定位与技术排障**为核心自然流量入口、兼顾**品牌事实核查**与**透明商业比较**的长期运营静态知识库：

```text
故障搜索 ──▶ 症状识别 ──▶ 本地根因诊断 ──▶ 实操修复 ──▶ 服务质量判断 ──▶ 品牌对比 ──▶ 套餐核价 ──▶ 透明注册转化
```

- **先排障，不盲目归因**：优先帮助用户排查本地时间偏差、端口占用、System Proxy / TUN 冲突、DNS / Fake-IP 解析异常与客户端内核版本问题；纯故障排障页面保持与商业推广模块隔离。
- **信息分级与冲突透明**：将公开资料严格划分为 `measured`（含本地存档实测原图）、`vendor`（品牌官方资料）、`partial`、`historical` 与 `pending-verification`（待复核），绝不虚构星级评分（`AggregateRating`）或编造缺失套餐与测速数据。
- **全静态直出 + 极简客户端交互**：全站核心正文、结构化数据（JSON-LD）与表格 100% 由 Astro SSG 静态构建直出；仅在本地诊断向导、品牌库筛选、参数计算器与全文搜索（Pagefind）中按需加载轻量前端脚本。

---

## 🧱 全站内容与功能矩阵

| 模块板块 | 路由前缀 | 核心能力与收录规模 | 主要源码入口 |
| :--- | :--- | :--- | :--- |
| **首页诊断中枢** | `/` | 9 宫格故障入口、热搜问题直达、诊断向导与核心专题聚合 | [`src/pages/index.astro`](./src/pages/index.astro) |
| **8 步交互诊断中心** | `/diagnose/` | 纯本地浏览器规则引擎诊断（不上传订阅链接与日志） | [`src/pages/diagnose/index.astro`](./src/pages/diagnose/index.astro) |
| **10 大一级专题矩阵** | `/recommend/` `/pricing/` `/brands/` `/vpn/` `/clients/` `/services/` `/network/` `/guides/` `/troubleshooting/` `/risks/` | 一级 Pillar 专题首页 + 完整 L2 任务型子专题体系 | [`src/data/navigation.ts`](./src/data/navigation.ts) · [`src/data/pillars/`](./src/data/pillars) |
| **品牌数据库与评测** | `/brands/` `/reviews/` `/compare/` | 32 家去重品牌档案、32 篇独立评测（含光速云旗舰与 5 组三网原图）、8 篇深度横向对比 | [`src/data/brands/`](./src/data/brands) · [`src/data/reviews/`](./src/data/reviews) · [`src/data/compare/`](./src/data/compare) |
| **客户端实体库** | `/clients/` | 覆盖 Windows / macOS / Android / iOS / Linux / OpenWrt 与主流开源/商业核心档案 | [`src/data/clients/clients.ts`](./src/data/clients/clients.ts) |
| **故障排查与 L3 长尾库** | `/troubleshooting/` 等 | 33 篇故障排查专题 + 23 篇深度实操 L3 长尾教程 | [`src/content/articles/`](./src/content/articles) · [`src/content/troubleshooting/`](./src/content/troubleshooting) |
| **本地计算与辅助工具** | `/tools/` | 11 款工具：流量/月均成本/每 GB 核算、错误代码词典、日志脱敏、品牌参数对比等 | [`src/pages/tools/`](./src/pages/tools) · [`src/data/tools.ts`](./src/data/tools.ts) |
| **信任与治理文档** | `/about/` `/methodology/` `/editorial-policy/` `/data-sources/` 等 | 关于本站、评测方法、编辑准则、冲突透明披露、推广披露与隐私说明 | [`src/pages/`](./src/pages) |

---

## 🛠️ 技术栈与 SEO / GEO 基础设施

- **前端与构建**：Astro `7.4`（`output: 'static'`，`trailingSlash: 'always'`）+ React `19` + Tailwind CSS `4.3` + TypeScript `6`
- **全站搜索**：[Pagefind](https://pagefind.app/) 构建时自动对 `dist/` 全站正文建立纯静态中文倒排索引（已索引 `283` 页 / `172,682` 词）
- **SEO 与搜索引擎适配**：
  - 统一规范域名 `https://jiedianguzhang.biz/`，全站页面自引用 `canonical` 与完整 Open Graph / Twitter Card（默认光栅封面 [`public/images/og-cover.png`](./public/images/og-cover.png)）
  - 站点地图由 `@astrojs/sitemap` 自动生成 `sitemap-index.xml` + `sitemap-0.xml`（排除 `404.html`），并内置 `rss.xml` 与 Apache `.htaccess` 重定向规则（HTTPS、去 `www.`、补齐尾部 `/`、`/sitemap.xml -> /sitemap-index.xml` 别名兼容）
  - 统一 SEO 组件 [`src/components/seo/SEOHead.astro`](./src/components/seo/SEOHead.astro) 与 [`src/data/site.ts`](./src/data/site.ts) 预留 Google Search Console、Bing Webmaster Tools、神马站长平台与百度搜索资源平台静态 `<meta>` 验证字段
  - 全站配置 `Organization`、`WebSite`、`BreadcrumbList`、`Article`、`FAQPage`、`HowTo`、`CollectionPage`、`ItemList` 等 JSON-LD，且与页面可见内容（含 `<details open><summary>` FAQ、对比 `<table>` 与 Answer-First 摘要）保持一致
- **部署目标**：Apache 静态虚拟主机（详见 [`DEPLOYMENT.md`](./DEPLOYMENT.md) 与 [`public/.htaccess`](./public/.htaccess)）

---

## 🚀 本地开发与常用命令

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 执行 Astro 与 TypeScript 类型检查
npm run check

# 4. 生产静态构建 + Pagefind 全站检索索引生成
npm run build

# 5. 本地预览静态构建产物（默认 http://127.0.0.1:4321）
npm run preview
```

---

## ✅ 自动化质检与构建状态

项目内置多层静态构建校验脚本：

```bash
npm run qa                    # 校验全站标题/描述/H1 唯一性、内链死链、外链 rel 与图片完整性
node scripts/tier3-audit.mjs  # 校验 L3 长尾文章、品牌评测与横向对比的字数厚度及内链矩阵
```

最近一次全量构建验收实况：
- `npm run check`：`0 errors`、`0 warnings`（181 个文件）
- `npm run build`：输出 `283` 个静态 HTML 页面（Sitemap 收录 `282` 个可索引页面）
- `npm run qa` & `node scripts/tier3-audit.mjs`：全部 `0 errors`、`0 warnings`

---

## 📁 目录结构一览

```text
jiedianguzhang.biz/
├── public/                     # 静态资源（avatar、og-cover.png、测速图集、robots.txt、.htaccess）
├── scripts/                    # 自动化构建质检脚本（qa-check.mjs、tier3-audit.mjs）
├── data/seo/                   # 关键词库、内容规划与跨批次数据冲突记录
├── reports/                    # 构建 QA 与专题核查输出报告
├── src/
│   ├── components/             # UI、图表、对比工具、诊断向导与 SEO 组件
│   ├── content/                # Markdown / MDX 长尾指南与故障排障正文
│   ├── data/                   # 品牌数据库、客户端实体、专题集群与评测结构化数据
│   ├── layouts/                # BaseLayout 与 ArticleLayout 统一布局
│   ├── pages/                  # 全站路由入口（十大专题、品牌、评测、对比、工具与 RSS）
│   └── utils/                  # 行内 Markdown 安全渲染与纯文本剥离工具
├── astro.config.mjs            # Astro、Sitemap 与 Tailwind 构建配置
├── DEPLOYMENT.md               # Apache 静态部署与上线提交清单
└── Preventive_SEO_Audit_Report.md # SEO/GEO 全站审计与整改复核报告
```

---

## ⚠️ 声明与上线前站长配置提示

- 本仓库仅包含站点源码、公开整理资料与静态构建脚本，不包含敏感密钥或服务端追踪脚本。
- 正式部署至生产服务器后，请在 [`src/data/site.ts`](./src/data/site.ts) 中填写对应平台的验证 Token（`SITE.verification`），重新执行 `npm run build` 发布并向 Google Search Console、Bing Webmaster Tools、神马站长平台与百度搜索资源平台提交 `https://jiedianguzhang.biz/sitemap-index.xml`。
