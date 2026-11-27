# SITE-DNA.md — 节点故障 (jiedianguzhang.biz) 独立视觉与内容基因

## 1. 品牌与内容 DNA

- **定位**：不是传统的「机场优惠促销榜单博客」，而是**网络故障诊断知识库 + 技术资料库 + 透明实测数据库**。
- **技术客观性**：先解决本地系统时间、DNS/DoH、端口占用、TUN 权限与订阅格式问题，绝不将全部连接故障直接归因于机场服务商。
- **不展示虚假数据**：首页与内页坚决不展示伪造的「实时在线节点数」「在线人数」「虚假跑分」或随机生成测速结果。

## 2. 视觉系统（Dual-Surface Diagnostics System）

- **全站主体（Light Network Diagnostics + Knowledge Base）**
  - 画布背景：`#F8FAFC` / `#FFFFFF`
  - 正文主色：`#0F172A`（深海军蓝，提升阅读对比度）
  - 强调色：`#1D4ED8` / `#0284C7`（低饱和科技蓝，禁绝 AI 紫粉渐变与霓虹发光）
  - 语义状态色：`#059669`（正常/实测）、`#D97706`（待核实/历史）、`#DC2626`（错误/不可用）
  - 字体系统：`Outfit` + 中文系统无衬线 + `JetBrains Mono` 等宽数字字体
- **专业图表面板（Dark Network Observatory + NOC Console）**
  - 应用组件：`SpeedChart.astro`、`ServiceMatrix.astro`、`NetworkTopology.astro`、`PlanPriceChart.astro`
  - 面板色调：`#0B1120` → `#0F172A` 深海军蓝网格底，1px `#1E293B` 描边，按品牌 `accentColor` 进行低饱和品牌识别区分
  - 图表内强制标明数据分类标签：`Measured Data`、`Vendor Data`、`Historical Data`、`Not Tested`、`Pending Verification`、`Concept Diagram`
