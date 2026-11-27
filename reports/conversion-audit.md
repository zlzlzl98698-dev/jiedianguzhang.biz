# 商业转化合规、主推策略与边界审计报告

> 审计范围：全站 `/brands/`、`/reviews/`、`/compare/`、23 篇 L3 文章、联盟声明及所有 `rel="sponsored"` 推广外链。

## 1. 核心商业定位与转化路线遵循情况

1. **主推品牌（光速云）焦点突出但不失偏颇**：
   - 全站核心转化中心围绕 **光速云（2020 年老牌）** 展开，在 `/brands/guangsuyun/`（商业入口）、`/reviews/guangsuyun/`（12,204 CJK 旗舰技术拆解）、以及 `guangsuyun-vs-{feimao,ermao,yifan,xiaoming}` 4 篇头部横评中充分展示其 **自研 + 第三方双轨全开、5 组 2026-08-19 电信/移动/联通 2Gbps/9Gbps 实测及解锁证据图、半年 9 折 / 年付 8 折、以及 `¥147/247GB` 永久备用包（`¥0.60/GB`）**。
   - **客观中立底线严守**：全篇不仅未隐瞒其负面与局限（如香港不支持 Gemini、VLESS 批新加坡 YT 曾现送中、`德国 01 / 美国 02` 异常单点、`59GB vs 69GB` 摘要差异及 `10-19` 摘要与小明Cloud 数值重复待复核），反将这些细节转化为精细的分流指导与容灾搭配方案，以高可信度驱动长期注册转化。
2. **故障优先，禁止乱归因**：
   - 在 `/troubleshooting/` 支柱及其 5 篇核心 L3 文章（`clash-verge`、`node-timeout`、`subscription-http-200-empty`、`win11-clock-sync-fix`、`campus-network-bypass`）中严格 **0** 处硬插联盟买单 CTA，先帮助排查本地时钟、DNS、TUN 网卡与校园网 QoS，再客观讨论多节点与异构双备必要性。

## 2. 联盟外链合规 (`rel` 属性与披露) 自动扫描核查

- **HTML 外链审计 (`qa-check.mjs`)**：全站 `283` 个静态页面内涉及所有商业推广直达按钮均规范挂接 `rel="nofollow sponsored noopener"`，核查结果 **`badAffiliateLinks: 0`**。
- **联盟关系披露 (`AffiliateDisclosure.astro`)**：在全站 32 篇评测底部、8 篇对比底部及品牌详情页均挂载清晰明显的商业披露卡片，并链接至全局披露页 `/affiliate-disclosure/`。
- **严格禁止诱导/夸大声明**：对未核实数据的 12 家稀疏品牌、3 家历史档案（`lingdong/langwang/edgenova`）以及明确高价倒挂档位（如 `ermao` 牛奶/黑猫、`yinxingren` ¥1,199 永久包），明确标红警告勿踩坑或先单月验证，绝不虚构不存在的折扣与全绿解锁。
