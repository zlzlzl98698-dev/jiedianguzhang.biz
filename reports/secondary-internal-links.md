# 二级专题内链与主题集群拓扑报告（Secondary Internal Links）

- **审计基准**：`npm run build` (`221` 静态 HTML 页面) + `node scripts/qa-check.mjs`
- **构建校验日期**：2026-11-27

## 1. 全站三层内链验证结果

| 校验指标 | 测量结果 | 说明 |
|---|---:|---|
| 总扫描静态页面数 | 221 | 含首页、10 个一级专题首页、152 个升级二级专题、32 个品牌实体页、3 个既有故障文章、工具与诊断页 |
| 失效站内链接 (`brokenInternalLinks`) | **0** | 所有三级预规划条目在尚未生成独立正文页前均标注为 `plannedL3` 非死链队列 |
| 孤立无入口页面 (`orphanPages`) | **0** | 全部 152 个二级专题均可从对应一级专题入口、导航栏下拉及横向 `related` 互链直达 |
| 不规范推广链接 (`badAffiliateLinks`) | **0** | 全部商业外链强制携带 `target="_blank" rel="nofollow sponsored noopener"` |
| 缺失图像 / 缺失 Alt | **0 / 0** | 所有品牌 Logo 与实测截图均带明确描述及数据状态标牌 |

## 2. 跨栏目商业与知识回流结构

1. **故障排查（30 页）→ 工具中心 & 诊断中心 → 服务选型 / 备用推荐**：
   - 全部 30 个核心排查专题与错误代码专题在 `<article>` 正文、Checklist 与 Related 中双向联通 `/diagnose/`、`/tools/error-codes/`、`/tools/http-status/`、`/tools/log-sanitizer/`，并与 `/risks/outage-vs-shutdown/`、`/recommend/backup/` 构成诊断—决策闭环。
2. **使用教程（14 页）＋ 客户端矩阵（24 页）↔ 故障排查（30 页）**：
   - `/clients/` 下 6 个 OS 平台聚合页 + 18 个软件专属页已统一接入 `ClientEntity` 官方仓库、SHA-256 校验规范、`clash-verge-rev` 到 `passwall2` 全部活跃维护工具档案，并与 `/guides/client-install/`、`/guides/client-upgrade/`、`/guides/tun-mode/`、`/guides/system-proxy/` 形成完整交叉闭环。
3. **价格与套餐（12 页）＋ 机场推荐（9 页）＋ 品牌专题（9 页）↔ 32 家品牌实体页（`/brands/<slug>/`）**：
   - 通过 `TopicLiveModule` (`pricing-slice` / `brand-slice`) 实时从 `ALL_BRANDS` 拉取不同筛选切面（`tier1`、`measured`、`cheap`、`monthly`、`annual`、`non-expiring`、`backup`、`coupons`、`third-party`、`proprietary`、`historical`），杜绝 32 家品牌静态写死大表反复复制粘贴。
4. **AI 与流媒体（13 页）＋ 线路与节点（17 页）↔ 实测快照库**：
   - `/network/` 全 17 个专题严格区分厂商自述与 `speedtest-manifest.json` 2026-08-11 同批实测图片（含 `date-inferred` 透明标注与协议类别分离），并在多处回链至 `/tools/bandwidth-converter/`、`/tools/multiplier-calculator/`、`/brands/guangsuyun/`。
5. **VPN 与加速器（11 页）↔ 代理协议及客户端生态**：
   - 明确区分商业整机 VPN 客户端与代理机场分流工具协议机制及使用限制，引导合理解析与避坑。

## 3. 已修复的站内历史坏链记录

- 本轮核查发现在 `/risks/brand-history/` 中曾写向 `/brands/history/`、在 `/risks/low-price-risk/` 中曾写向 `/pricing/cost-effective/`，已修正为全站真实存在规范路径 `/brands/fault-records/` 与 `/pricing/value/` 并经 `qa-check.mjs` 二次跑检确认为 **0** 失效内链。
