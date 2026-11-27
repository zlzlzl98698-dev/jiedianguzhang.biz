# GEO-STRATEGY.md — 生成式引擎优化（GEO / AEO）策略

## 1. 面向 AI 检索系统的核心原则

针对 ChatGPT Search、Perplexity、Gemini、Google AI Overviews 与 Microsoft Copilot 优化内容可提取性：

1. **Answer-First（结论前置）**：所有故障指南、客户端档案、线路百科与 32 家品牌评测均在顶部通过 `AnswerSummary.astro` 直接给出可独立引用的核心答案。
2. **条件化结论（Conditional Claims）**：明确写明结论成立的前提条件（如「非晚高峰测试」「需先切换新加坡/日本节点」「仅支持专属客户端」），避免绝对化、无边界的营销判断。
3. **实体语义闭环**：建立 `品牌 → 套餐 → 线路 → 协议 → 节点 → 客户端 → 操作系统 → 故障 → 错误代码 → 解决方案` 的实体关联网络（`data/seo/entities.json`）。
4. **可追溯数据证据**：关键数据标注采集日期（如 `2026-08-11`、`2026-08-19`）、测试工具（MAI-TEST-BOT / MiaoKo）、运营商环境（电信/移动/联通）与局限性。
5. **治理与信任页面**：独立建置 `/about/`、`/methodology/`、`/editorial-policy/`、`/data-sources/`、`/affiliate-disclosure/`、`/corrections/` 与 `/privacy/`。
