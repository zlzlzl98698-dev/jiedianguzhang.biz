# 全站 L1 → L2 → L3 → 评测/对比 → 商业转化内部链接矩阵报告

> 验证结果来自 `node scripts/qa-check.mjs`（实测 283 HTML 页面：**0 站内死链 · 0 孤儿页面**）。

## 1. 五层级双向闭环内链拓扑

```
首页 (/) & 诊断中心 (/diagnose/) & 工具站 (/tools/*)
   │
   ├──▶ 十大一级支柱专题 (/recommend/, /pricing/, ..., /risks/) [10 页]
   │         │
   │         ├──▶ 二级话题集群中心 (152 路由)
   │                   │
   │                   ├──▶ 23 篇三级长尾深文 (L3) ◀── 顶部面包屑 + `belongsToTopic` 返回 L2
   │                   │         │
   │                   │         ├── 纯故障诊断篇 ──▶ 客户端教程 / 工具站 / `/diagnose/` (禁直推返佣)
   │                   │         └── 选型/价格/评测篇 ──▶ 独立品牌评测 (`/reviews/<slug>/`)
   │                   │
   │                   └──▶ 67 条 L3 待建选题占位计划 (写入 data/keywords/cluster-map.json，不建空壳链)
   │
   └──▶ 独立评测 (/reviews/*) ◀──▶ 品牌横评 (/compare/*) ◀──▶ 商业转化档 (/brands/*)
```

## 2. 四类关键防孤岛与权威传导路径核查

1. **L2 → L3 双向绑定 (`TopicHub` 与 `L3ArticleView`)**：
   - `TopicChildArticles.astro` 自动依据每篇 `.md` Frontmatter 中的 `parentTopic` 将 23 篇已发布 L3 文章注入所属 L2 专题页面卡片矩阵；
   - 每篇 L3 文章顶部 `Breadcrumb` 自动指向 `L1 -> L2 -> L3`，底部 `RelatedArticles` 强制串联跨支柱故障排查、客户端教程或 `/reviews/` 页。
2. **双视图正交桥梁 (`/brands/<slug>/` ↔ `/reviews/<slug>/`)**：
   - 32 家品牌均拥有成对的商业视图（`/brands/<slug>/`）与中立技术视图（`/reviews/<slug>/`），互为唯一对应切换开关；
   - 以 flagship 品牌 **光速云** 为例，`/brands/guangsuyun/` 重点承接商业下单入口、`AMM` 优惠码与周期折算指引，并明确链接向 `/reviews/guangsuyun/`、`guangsuyun-vs-feimao/` 与 `guangsuyun-vs-yifan/`。
3. **排障工具内链反哺**：
   - 高频文章内部合理嵌入 `/tools/multiplier-calculator/`、`/tools/log-sanitizer/`、`/tools/brand-compare/`、`/tools/monthly-cost/` 与 `/diagnose/`，形成全站低跳出、高留存的实操生态闭环。
4. **全站零失效链验证 (`2026-11-27`)**：
   - 扫描全部 283 个已生成的静态 `.html` 文件：
     - `brokenInternalLinks`: **0**
     - `orphanPages`: **0**
     - `badAffiliateLinks`: **0**
