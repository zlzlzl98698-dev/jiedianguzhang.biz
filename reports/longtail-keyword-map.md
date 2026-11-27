# 长尾关键词发现与三级内容映射总表报告

> 对应数据文件：`data/keywords/article-keyword-map.json`、`data/keywords/cluster-map.json`、`data/keywords/longtail-master.csv`、`data/keywords/content-priority.csv`

## 1. 关键词库规模与分发统计

按照 `core -> synonym -> longtail -> question -> intent -> entity -> cluster -> outline -> page -> internal-link` 全链条建档规范，全站共录入跟踪 **90 个精选长尾选题**：

- **总跟踪长尾选题数**：**90** 条（其中 `23` 篇已正式撰写发布，`67` 篇纳入 L3 规划待排期队列 `status: planned`）。
- **搜索量/难度口径透明度**：因尚未接入站点真实 Google Search Console 与 Bing Webmaster Tools 数据接口，所有词条搜索量与竞争度统一客观标记为 `unverified / 待接入`，严禁虚构搜索指数。

### 1.1 按十大内容支柱分布

| 支柱专题 (`Pillar`) | 已发布 L3 文章数 | 规划待建队列数 (`planned`) | 合计跟踪数 | 覆盖代表集群 |
| :--- | :---: | :---: | :---: | :--- |
| `/recommend/` 机场推荐 | 2 | 6 | **8** | `recommend-decision` / `recommend-longtail` |
| `/pricing/` 价格与套餐 | 2 | 7 | **9** | `pricing-budget` / `pricing-longtail` |
| `/brands/` 机场品牌 | 2 | 7 | **9** | `brands-audit` / `brands-longtail` |
| `/vpn/` VPN 与加速器 | 2 | 6 | **8** | `vpn-tech` / `vpn-longtail` |
| `/clients/` 客户端软件 | 2 | 8 | **10** | `clients-desktop` / `clients-longtail` |
| `/services/` AI 与流媒体 | 2 | 7 | **9** | `services-ai` / `services-streaming` |
| `/network/` 线路与节点 | 2 | 7 | **9** | `network-lines` / `network-telemetry` |
| `/guides/` 使用教程 | 2 | 7 | **9** | `guides-advanced` / `guides-longtail` |
| `/troubleshooting/` 故障排查 | 5 *(2新+3扩)* | 7 | **12** | `troubleshooting-*` |
| `/risks/` 风险与替代 | 2 | 5 | **7** | `risks-security` / `risks-longtail` |
| **总计** | **23** | **67** | **90** | — |

### 1.2 按内容类型与优先级统计

- **内容类型分布 (`contentType`)**：
  - `troubleshooting`：23 篇
  - `knowledge`：21 篇
  - `tutorial`：15 篇
  - `risk`：13 篇
  - `pricing`：11 篇
  - `comparison`：7 篇
- **优先级分层 (`contentPriority`)**：
  - **P0**（首期必建核心痛点与决策转化枢纽）：`25` 项（含已落地 `23` 篇全量核心深文及重点排序）
  - **P1**（第二阶段高频细化问题扩展）：`48` 项
  - **P2**（长尾长周期补充词条）：`17` 项

## 2. 实体图谱与防同类自相竞争机制 (`Cannibalization Prevention`)

1. **主题边界硬隔离**：每个 L2 专题页面承担枢纽检索（Hub），不直接吃掉具体问答型/报错型长尾意图；每个 L3 深度页面仅绑定唯一一个主关键词 (`primaryKeyword`) 与 2–3 个语义长尾疑问句。
2. **品牌评测与商业落地分层**：品牌纯商业参数（官网链接、价格表、优惠码、推广返佣入口）统一归口至 `/brands/<slug>/`；品牌技术架构审计、测速真实性核查、故障记录复盘与横评替代归口至 `/reviews/<slug>/`，并通过互链 `快速双视图切换` 形成明确搜索意图分流。
