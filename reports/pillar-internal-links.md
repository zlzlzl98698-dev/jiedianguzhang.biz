# 10 大一级专题内部链接矩阵与四级路径审计报告

- 生成日期：2026-11-26
- 验收工具：`node scripts/qa-check.mjs`（全站 221 HTML 页面校验）
- 链路验证结果：`brokenInternalLinks = 0`、`orphanPages = 0`、`badAffiliateLinks = 0`

## 一、全站四级内容转化与知识路径总览

所有 10 个一级专题首页均已接入以下统一结构链路（所有目标 URL 均为现有已构建生效路由，零空链接）：

1. **决策导流链路**：`机场推荐 (/recommend/)` → `价格与套餐 (/pricing/)` → `机场品牌 (/brands/)` → `单品牌评测 (/brands/[slug]/)` → `官网入口（含推广披露与 rel="nofollow sponsored noopener"）`
2. **技术选型链路**：`VPN 与加速器 (/vpn/)` → `客户端软件 (/clients/)` → `使用教程 (/guides/)` → `故障排查 (/troubleshooting/)`
3. **场景核验链路**：`AI 与流媒体 (/services/)` → `线路与节点 (/network/)` → `品牌实测档案 (/brands/[slug]/)`
4. **止损与灾备链路**：`故障排查 (/troubleshooting/)` → `8 步交互诊断 (/diagnose/)` → `风险与替代 (/risks/)` → `机场品牌库 (/brands/)` → `机场推荐 (/recommend/)`

## 二、10 大一级专题内链数量与目标类型对照表

| 序号 | 一级专题页 | 真实 URL | 唯一站内有效链接数 | 重点承接的二/三级页面、工具与品牌入口示例 |
|---|---|---|---|---|
| 01 | 机场推荐 | `/recommend/` | 48 | `/recommend/*`（9 篇二级专题）、12 家重点品牌详情（`/brands/guangsuyun/` 等）、`/pricing/`、`/brands/`、`/clients/`、`/services/`、`/network/`、`/risks/`、`/diagnose/`、`/tools/brand-compare/`、`/tools/multiplier-calculator/` |
| 02 | 价格与套餐 | `/pricing/` | 52 | `/pricing/*`（12 篇二级专题）、32 家品牌价格档案直链、4 个价格与流量计算器工具（`/tools/cost-per-gb/`、`/tools/monthly-cost/`、`/tools/multiplier-calculator/`、`/tools/traffic-calculator/`）、`/network/multiplier/` |
| 03 | 机场品牌 | `/brands/` | 63 | `/brands/*`（10 个品牌专题：`database` / `reviews` / `pricing` / `official-links` / `coupons` / `clients` / `compatibility` / `fault-records` / `alternatives` / `guangsuyun`）、全库 32 家品牌页、`/methodology/`、`/tools/brand-compare/`、`/corrections/`、`/contact/` |
| 04 | VPN 与加速器 | `/vpn/` | 22 | `/vpn/*`（11 篇二级专题）、`/clients/`、`/clients/v2rayng/`、`/clients/clash-meta/`、`/clients/shadowrocket/`、`/clients/stash/`、`/guides/`、`/troubleshooting/`、`/troubleshooting/android-network/`、`/diagnose/` |
| 05 | 客户端软件 | `/clients/` | 39 | 6 大平台选型页（`/clients/windows/` 等）、18 款客户端实体页（`/clients/clash-verge-rev/`、`/clients/v2rayn/` 等）、`/tools/client-compatibility/`、`/guides/`、`/guides/client-upgrade/`、`/troubleshooting/`、`/risks/subscription-leak/` |
| 06 | AI 与流媒体 | `/services/` | 35 | `/services/*`（13 篇二级专题）、16 家代表品牌档案、`/network/`、`/network/native-ip/`、`/network/dns-principles/`、`/guides/routing-rules/`、`/risks/backup-selection/`、`/diagnose/` |
| 07 | 线路与节点 | `/network/` | 19 | `/network/*`（17 篇二级专题：`iepl` / `iplc` / `bgp` / `relay` / `direct` / `hong-kong` / `japan` / `singapore` / `taiwan` / `united-states` / `low-latency` / `speedtest` / `packet-loss` / `jitter` / `multiplier` / `dns-principles` / `native-ip`）、`/guides/speedtest-method/`、`/tools/bandwidth-converter/` |
| 08 | 使用教程 | `/guides/` | 23 | `/guides/*`（14 篇深度任务教程）、`/clients/`、`/clients/v2rayng/`、`/clients/flclash/`、`/troubleshooting/*`、`/diagnose/` |
| 09 | 故障排查 | `/troubleshooting/` | 40 | 33 篇独立故障排查专题（8 篇核心 Markdown + 25 篇结构化指南）、10 条 `ERROR_CODES` 直达排障页、`/diagnose/`、`/tools/log-sanitizer/`、`/tools/error-codes/`、`/tools/http-status/`、`/tools/client-compatibility/`、`/risks/outage-vs-shutdown/` |
| 10 | 风险与替代 | `/risks/` | 21 | `/risks/*`（13 篇风险与替代专题）、`/brands/`、`/brands/fault-records/`、`/diagnose/`、`/troubleshooting/`、`/tools/log-sanitizer/`、第一梯队备用对比卡片 |

## 三、推广外链合规定性校验

- 所有包含商业推广或佣金追踪的站外注册入口均通过品牌数据层读取 `affiliateUrl`，未手工伪造、篡改任何链接。
- `node scripts/qa-check.mjs` 验证全部 221 个静态页面：`badAffiliateLinks: 0`，所有推广锚点均强制携带 `target="_blank" rel="nofollow sponsored noopener"` 并配合 `<AffiliateDisclosure />` 明示披露。
- `format-anomaly` 异常条目（云界线、环球梯、榴莲云）及 `historical-unverified` 条目（灵动云、浪网、EdgeNova）已在 `/brands/` 与 `/risks/` 页面中显著提示。
