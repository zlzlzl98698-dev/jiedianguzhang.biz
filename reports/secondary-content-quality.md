# 二级专题内容质量与合规验收报告（Secondary Content Quality）

- **验收执行时间**：2026-11-27
- **审计覆盖面**：10 个一级支柱栏目下共 **152** 个核心二级专题、OS 客户端专题、单客户端详情专题与故障分支专题

## 1. 全栏目 `<article>` 正文有效中文字数（CJK）最终核验统计

本项检验直接解析 `dist/` 编译生成的最终静态 HTML `<article>` 主体标签（已剥除 `<script>`、`<style>` 及 HTML 标签），仅统计真实落地在正文区域内的纯有效汉字数量（不含页眉导航、侧边目录、页脚、`answer` 导读摘要、`faq` 折叠卡和页面最底端的关联推荐卡片）：

| 一级支柱栏目 | 升级页面数 | 最小 `<article>` CJK | 最大 `<article>` CJK | 低于 5,000 字页数 | 达标率 |
|---|---:|---:|---:|---:|---:|
| `/recommend/` | 9 | 5,012 | 5,713 | 0 | **100%** |
| `/pricing/` | 12 | 5,004 | 5,270 | 0 | **100%** |
| `/brands/`（二级专题） | 9 | 5,007 | 5,435 | 0 | **100%** |
| `/vpn/` | 11 | 5,006 | 5,789 | 0 | **100%** |
| `/services/` | 13 | 5,058 | 5,451 | 0 | **100%** |
| `/clients/`（6 OS + 18 客户端） | 24 | 5,010 | 5,356 | 0 | **100%** |
| `/network/` | 17 | 5,005 | 6,148 | 0 | **100%** |
| `/guides/` | 14 | 5,055 | 5,613 | 0 | **100%** |
| `/risks/` | 13 | 5,095 | 5,699 | 0 | **100%** |
| `/troubleshooting/`（5 `.md` Hub + 25 Data Hub） | 30 | 5,024 | 5,484 | 0 | **100%** |
| **合计总计** | **152** | **5,004** | **6,148** | **0** | **100% (152/152)** |

> [!NOTE]
> 以上纯 `<article>` 统计之外，每个 `PillarTopicDoc` 还包含 300–500 字 Answer-First 直接结论框、适用条件提示框、`TopicLiveModule` 动态实测与品牌矩阵、4–5 项检验 Checklist 及 3 组高质量 FAQ，单页实际 Pagefind 索引体量普遍在 **6,500–8,500+** 汉字量级。

## 2. 边界保留验证（未越界破坏原有页）

- **10 个一级专栏首页**：`/recommend/`、`/pricing/`、`/brands/`、`/vpn/`、`/clients/`、`/services/`、`/network/`、`/guides/`、`/troubleshooting/`、`/risks/` 结构与正文均完整保留。
- **全站首页 & 工具/诊断交互中心**：`/index.html`、`/diagnose/`、`/tools/*`（11 款实操工具）均原样保留正常运行。
- **32 家机场品牌实体页（`/brands/<brand>/`）与 3 篇纯三级技术故障文（`clash-verge.md`、`node-timeout.md`、`subscription-http-200-empty.md`）**：均完整保留未遭覆盖改写。

## 3. 内容真实性与合规审计摘要

1. **资料透明隔离（`measured` / `vendor` / `historical` / `pending-verification`）**：严格采信 `ALL_BRANDS`、`speedtest-manifest.json`（2026-08-11 实测记录与 `kexin` 的 `date-inferred` 标记）以及 `data-conflicts.json` 16 项已知差异说明；未编造任何测速吞吐数值、历史价格或厂商故障。
2. **禁止过度绝对化声明**：AI 与流媒体（`/services/`）全部专题明确地区、账号与服务条款前置条件；VPN 专题（`/vpn/`）明确区分开源代理软件与商业全协议 VPN 加密特性；风险类专题（`/risks/`）坚持客观 24–72 小时排查标准，不将临时维护波动直接定性为跑路。
3. **搜索与生成式引擎工程底座**：
   - `npx astro check`：**0 errors, 0 warnings**（145 源文件）。
   - `npm run build`：**221** 个静态网页，`@astrojs/sitemap` 生成成功。
   - `Pagefind`：**145,060** 个词条完成全站索引（含 `zh-cn` 分词）。
   - `scripts/qa-check.mjs`：**0** 重复标题、**0** 重复描述、**0** 重复 H1、**0** 坏链、**0** 孤立页面。
