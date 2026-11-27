# QA-REPORT.md — 全站质量检查与构建验收报告

## 1. 构建与静态检查结果

- **类型与模板校验 (`npx astro check`)**：83 个源文件检查通过，**0 errors, 0 warnings**（仅 5 条可忽略的 `React` 未使用默认导入提示）。
- **静态构建 (`npm run build`)**：在 3.10s 内成功输出纯静态目录 `dist/`，共生成 **221 个静态 HTML 页面**。
- **全文检索索引 (`npx pagefind --site dist`)**：Pagefind v1.6.0 成功索引 **221 个页面**、**27,210 个中文分词词条**，生成 `dist/pagefind/pagefind-ui.js` 与索引分片。
- **核心交付文件验证**：
  - `dist/sitemap-index.xml`：存在且已生成
  - `dist/robots.txt`：存在且已配置 Sitemap 引用
  - `dist/rss.xml`：存在且已生成
  - `dist/.htaccess`：存在且已配置 HTTPS、301、404 与静态缓存规则

## 2. 自动化全站扫描结果 (`node scripts/qa-check.mjs`)

报告机器可读文件：`reports/qa-summary.json`

| 检查项目 | 实测结果 | 状态 |
|---|---|---|
| 扫描 HTML 总页数 | 221 页（含 `/404.html`、首页、十大专题、32 品牌、33 故障、24 客户端/平台、11 工具、8 治理页） | 通过 |
| 重复 `<title>` | 0 | 通过 |
| 重复 Meta Description | 0 | 通过 |
| 重复主 `<h1>` | 0 | 通过 |
| 无效内部链接 (404/空链) | 0 | 通过 |
| 违规推广外链（缺 `nofollow sponsored noopener` / `_blank`） | 0 | 通过 |
| 缺失图片文件 | 0 | 通过 |
| 缺失 `alt` 属性的图片 | 0 | 通过 |
| 孤立页面（无站内入链） | 0 | 通过 |

## 3. 合规与真实性核查

- **数据来源与冲突透明**：16 项已知资料冲突（如光速云 59GB vs 69GB、光速云 & 小明Cloud 10-19 测速数值重合、双优惠码差异、异常推广链接格式、可信云截图日期截全核查等）均保留在 `data/seo/data-conflicts.json` 与 `/data-sources/` 页面中。
- **不虚构与功能边界**：
  - 静态计算器与 8 步诊断中心均明确说明仅在浏览器本地执行规则，不使用随机数据伪装实时节点测速或 DNS 泄漏探测。
  - 搜索量与 GSC/Bing 指标在 `data/seo/keywords.json` 和 `search-performance.json` 中保持 `待获取`，无编造数据。
  - 全部历史归档品牌（灵动云、浪网、边缘节点 EdgeNova、宇宙云缺项）明确标示 `historical` 或 `pending-verification`。
