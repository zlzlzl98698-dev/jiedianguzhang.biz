export interface BrandTopicPage {
  slug: string;
  title: string;
  h1: string;
  description: string;
  answer: string;
}

export const BRAND_TOPICS: BrandTopicPage[] = [
  {
    slug: 'database',
    title: '机场品牌数据库实体字段与数据结构说明',
    h1: '机场品牌数据库字段规范与 32 家品牌总表',
    description: '说明节点故障（jiedianguzhang.biz）如何对 32 家机场品牌进行实体去重、主ID分配及数据状态标定。',
    answer: '本站对原始文档中全部品牌完成去重后共计 32 个独立实体（将 Firefly 与历史记录中的 Firefly 萤火虫归并为一）。每家品牌均从单一数据源读取套餐、协议、优惠码与推广链接，绝不出现同一品牌在站内前后参数矛盾。',
  },
  {
    slug: 'reviews',
    title: '机场品牌深度评测索引 — 按资料完整度与实测状态分类',
    h1: '32 家机场品牌独立评测导航索引',
    description: '按「含原始测速截图」「第一推广梯队」「仅专属客户端」「待核实历史档案」分类查阅各机场评测。',
    answer: '选择品牌评测时应优先核查是否具备可追溯的原始测速截图（Measured Data）。本站有 15 家入库品牌留存了 2026-08-11（及无忧链接 07-18、光速云 08-19）真实截图证据，另有 3 家 08-09 历史档案清晰标注待核实。',
  },
  {
    slug: 'pricing',
    title: '32 家机场品牌套餐价格与起步门槛总览',
    h1: '机场品牌套餐价格梯度横向对比表',
    description: '从 5 元/月 600GB 走量型到 25 元/月 IPLC 专线与 680 元定制档，全面对比各品牌入门门槛与计费周期。',
    answer: '低价入门（年付折合 ¥5.6–¥8.25/月）适合轻度网页与备用；常规月付主力（¥18–¥27/月，100GB–200GB）兼顾灵活性与专线稳定性；大流量（600GB+）或不限时包则需重点计算每 GB 成本。',
  },
  {
    slug: 'official-links',
    title: '机场品牌官网与推广入口汇总及异常链接提示',
    h1: '机场品牌注册入口核查与链接异常清单',
    description: '统一汇总 32 家机场记录的注册入口与推广地址，标出云界线、环球梯、榴莲云等路径格式异常项。',
    answer: '本站所有注册入口均从中央注册表 links.ts 统一读取并附带 nofollow sponsored 属性。其中云界线、环球梯、榴莲云存在原始链接缺少 # 或根斜杠的格式异常，灵动云、浪网、EdgeNova 与宇宙云属历史保存入口，访问前请确认跳转状态。',
  },
  {
    slug: 'coupons',
    title: '机场品牌优惠码汇总与适用范围核对清单',
    h1: '各机场品牌优惠码、折扣力度与限制条件列表',
    description: '汇总光速云 AMM、飞猫云 flycat888、Firefly 等品牌优惠码，并如实列出双优惠码文档冲突记录。',
    answer: '使用优惠码前务必注意限制条款：例如 Firefly 8 折码与闪跃 8 折码均不适用于年付版；光速云轻量版与 147 永久包标注不打折；暮光、SOGO云、全球云、灵猫、隐形人等在原始档案中存在双码差异，需在结账页实测验证。',
  },
  {
    slug: 'clients',
    title: '机场品牌客户端支持分类：自研专属端 vs 第三方订阅',
    h1: '各机场客户端路线分类：哪些支持 Clash / Shadowrocket？',
    description: '明确区分仅支持官方专属客户端（如隐形人、飞猫云、SOGO云、Firefly）与支持 Clash/v2rayN 第三方订阅的品牌。',
    answer: '若您需要在 OpenWrt 软路由、Shadowrocket 或 Clash Verge Rev 中自主调试分流规则，必须选择支持第三方订阅的品牌（如光速云、小明Cloud、一翻云、可信云、速界、大佬云、梯子云等）；若追求下载即用且仅用常规终端，可考虑专属客户端品牌。',
  },
  {
    slug: 'compatibility',
    title: '机场品牌与主流代理客户端兼容性对照分析',
    h1: '品牌协议与 Clash / Mihomo / sing-box / Shadowrocket 兼容性表',
    description: '基于各品牌传输协议（VLESS、Hysteria 2、Shadowsocks、Trojan、AnyTLS）分析不同客户端的导入与解析兼容边界。',
    answer: '导致「订阅导入后节点为空或报错」的最常见原因是协议代差：提供 Hysteria 2、VLESS-Reality（如一翻云）或 AnyTLS（如光速云部分节点）的服务商，要求客户端采用最新版 Mihomo、sing-box 或最新 Shadowrocket，已停更的旧版 Clash 无法解析。',
  },
  {
    slug: 'fault-records',
    title: '机场品牌历史测试异常、数据缺口与争议记录',
    h1: '品牌档案中的测试异常与数据冲突记录汇总',
    description: '公开汇总各品牌在测速图中出现的 KB 级节点、YouTube 送中、IP 归属偏欧及跨品牌测速重复记录。',
    answer: '真实网络环境必然存在波动：无忧链接 07-18 测试中曾出现单节点 17.59KB 与香港 HKG-01 送中；光速云 08-19 实测显示部分新/台 VLESS 节点 YouTube 送中、香港节点 Gemini 失败；灵动云 07-20 实测记录台湾落地识别为西班牙 ES。透明呈现异常比只发满分海报更有决策参考价值。',
  },
  {
    slug: 'alternatives',
    title: '同价位与同架构机场品牌替代方案对照表',
    h1: '机场品牌替代方案与异构灾备组合指南',
    description: '当现有机场无法满足客户端需求或遇到长期波动时，按预算、线路与客户端兼容性查找替代方案。',
    answer: '挑选替代或备用机场的核心原则是「避开同系上游」与「保留可迁出能力」。例如由专属端机场转向需要第三方分流的用户，可对比光速云、一翻云或梯子云；而在微风与 Firefly 之间切换则需留意资料中提及的同系关联。',
  },
];
