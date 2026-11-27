# 32 品牌独立深度评测矩阵报告 (`/reviews/`)

> 本报告记录全站 32 家建档品牌的独立评测页完成情况，汉字计数严格取自 `scripts/tier3-audit.mjs` 生成构建输出 (`tier3_audit_result.json`)。

## 1. 评测分级体量与 6 大结构蓝图总览

| 分级定位 | 覆盖数量 | 最低目标线 (`CJK`) | 实际构建区间 (`CJK`) | 结构蓝图 (`Blueprint`) |
| :--- | :---: | :---: | :---: | :--- |
| 旗舰深度主站评测 | **1** | ≥ 12,000 | **12,204** | `flagship-dual-evidence` (1) |
| 多档信息完整品牌 (`Rich`) | **19** | ≥ 9,000 | **9,001 – 9,124** | `conflict-forensic-first` (4)、`proprietary-client-first` (7)、`multi-protocol-resilience` (5)、`historical-archive` (3) |
| 单档/同构信息稀疏品牌 (`Sparse`) | **12** | ≥ 4,800 | **4,818 – 5,487** | `single-plan-homomorph-gap` (12) |
| **总计** | **32** | — | **100% 达标 (0 误差)** | 6 套正交差异化结构 |

## 2. 全部 32 品牌独立评测实时统计清单

| 品牌 (`Slug`) | 级别 (`Tier`) | 实测汉字数 (`CJK`) | 达标底线 | 订阅接入形态 (`subscriptionSupport`) |
| :--- | :--- | :---: | :---: | :--- |
| 光速云 (`guangsuyun`) | `flagship` | **12,204** | 12,000 | `both` |
| 星岛梦 (`xingdaomeng`) | `rich` | **9,124** | 9,000 | `pending` |
| 小明Cloud (`xiaoming`) | `rich` | **9,097** | 9,000 | `third-party-only` |
| 飞猫云 (`feimao`) | `rich` | **9,092** | 9,000 | `proprietary-only` |
| 灵动云 (`lingdong`) | `rich` | **9,092** | 9,000 | `pending` |
| 一翻云 (`yifan`) | `rich` | **9,091** | 9,000 | `third-party-only` |
| SOGO云 (`sogo`) | `rich` | **9,075** | 9,000 | `proprietary-only` |
| 无忧链接 (`wuyou`) | `rich` | **9,065** | 9,000 | `both` |
| 边缘节点 (`edgenova`) | `rich` | **9,063** | 9,000 | `pending` |
| 闪跃 (`shanyue`) | `rich` | **9,048** | 9,000 | `proprietary-only` |
| 全球云 (`quanqiu`) | `rich` | **9,047** | 9,000 | `proprietary-only` |
| 唯兔云 (`weitu`) | `rich` | **9,038** | 9,000 | `pending` |
| 隐形人 (`yinxingren`) | `rich` | **9,036** | 9,000 | `proprietary-only` |
| 浪网 (`langwang`) | `rich` | **9,033** | 9,000 | `pending` |
| 灵猫网络 (`lingmao`) | `rich` | **9,031** | 9,000 | `proprietary-only` |
| 微风网络 (`weifeng`) | `rich` | **9,016** | 9,000 | `pending` |
| 二猫云 (`ermao`) | `rich` | **9,013** | 9,000 | `pending` |
| Firefly (`firefly`) | `rich` | **9,005** | 9,000 | `proprietary-only` |
| U1S1 (`u1s1`) | `rich` | **9,002** | 9,000 | `pending` |
| 暮光加速 (`muguang`) | `rich` | **9,001** | 9,000 | `pending` |
| 宇宙云 (`yuzhou`) | `sparse` | **5,487** | 4,800 | `pending` |
| 梯子云 (`tiziyun`) | `sparse` | **5,208** | 4,800 | `both` |
| 闪电鼠 (`shandianshu`) | `sparse` | **5,030** | 4,800 | `both` |
| 可信云 (`kexin`) | `sparse` | **4,927** | 4,800 | `third-party-only` |
| 云界线 (`yunjiexian`) | `sparse` | **4,915** | 4,800 | `both` |
| 速界 (`sujie`) | `sparse` | **4,866** | 4,800 | `both` |
| 环球梯 (`huanqiuti`) | `sparse` | **4,853** | 4,800 | `both` |
| 极连云 (`jilian`) | `sparse` | **4,843** | 4,800 | `both` |
| 榴莲云 (`liulianyun`) | `sparse` | **4,837** | 4,800 | `both` |
| 光年梯 (`guangnian`) | `sparse` | **4,828** | 4,800 | `both` |
| 大佬云 (`dalaoyun`) | `sparse` | **4,823** | 4,800 | `both` |
| 神行加速 (`shenxing`) | `sparse` | **4,818** | 4,800 | `both` |

## 3. 结构完整性与零虚构纪律执行说明

- **绝不生成伪造评分 Schema**：32 篇评测均采用 `Article + FAQPage + BreadcrumbList`，彻底零使用 `AggregateRating`。
- **数据缺失绝不编造**：如 `yuzhou`（宇宙云）无当期详细套餐表与测速汇总、`yinxingren`（隐形人）测速格位空白、`langwang`（浪网）截图字段被遮挡，均在正文与 `PlanTable` / `conflicts` 面板显式保留实状与缺口排查指引。
