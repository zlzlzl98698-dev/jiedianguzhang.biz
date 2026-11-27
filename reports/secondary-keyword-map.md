# 二级专题关键词矩阵（Secondary Keyword Map）

- **更新日期**：2026-11-26
- **覆盖范围**：十大一级栏目下属全部 **152 个二级专题与客户端/报错子专题**（不含 32 家品牌实体详情页与 3 篇独立三级长尾 Markdown 文章）
- **搜索量口径说明**：按项目规范（`data/seo/keywords.json`），所有搜索量与点击量字段在接入 Google Search Console / Bing Webmaster Tools 前统一标注为「待接入观测」，严禁编造月搜索量数值。

## 1. 十大一级栏目关键词与意图分布汇总

| 一级栏目 | 核心商业/知识角色 | 二级专题数 | 主导搜索意图 | GEO/AEO 核心问答聚焦 |
|---|---|---:|---|---|
| ① 机场推荐 `/recommend/` | 商业决策与品牌筛选 | 9 | 商业调研（Commercial Investigation） | “怎么选不跑路又稳的机场”“新手/多设备/备用怎么搭” |
| ② 价格与套餐 `/pricing/` | 预算核算与计费对比 | 12 | 交易对比（Transactional Comparison） | “真月付 vs 年付均摊区别”“1元/1分流量陷阱”“每GB单价算法” |
| ③ 机场品牌 `/brands/` | 品牌数据库与聚合索引 | 9 | 实体查证（Entity Research） | “哪些支持第三方订阅”“哪些有原始测速图”“历史异常与替代库” |
| ④ VPN 与加速器 `/vpn/` | 工具比较与合规选型 | 11 | 比较科普（Comparative Informational） | “传统VPN与Clash代理区别”“免费VPN隐患”“游戏加速器原理” |
| ⑤ 客户端软件 `/clients/` | 平台选型与客户端手册 | 24 | 工具使用与下载核查（How-To / Tooling） | “Win/Mac/iOS/安卓用哪个开源客户端”“Mihomo vs sing-box 区别” |
| ⑥ AI 与流媒体 `/services/` | 应用连通性与风控排除 | 13 | 场景问题解决（Scenario Problem Solving） | “ChatGPT/Claude/Gemini 地区与IP限制原因”“Netflix/Disney+ 解锁口径” |
| ⑦ 线路与节点 `/network/` | 底层网络架构与指标 | 17 | 技术原理（Technical Reference） | “IEPL/IPLC/BGP/直连差距”“倍率公式”“延迟 vs 抖动 vs 丢包” |
| ⑧ 使用教程 `/guides/` | 安装配置与分流实操 | 14 | 操作教程（Step-by-Step Guide） | “TUN模式 vs 系统代理怎么选”“YAML规则与日志脱敏步骤” |
| ⑨ 故障排查 `/troubleshooting/` | 核心自然流量入口与排障 | 30（不含3篇L3 MD） | 应急诊断（Diagnostic Troubleshooting） | “全节点超时/HTTP 200空节点/TUN失败/403/502 本地与上游边界” |
| ⑩ 风险与替代 `/risks/` | 停服辨析与灾备风控 | 13 | 风险评估（Risk & Trust Verification） | “临时故障 vs 跑路特征对照”“订阅泄露处置”“年付沉没成本控制” |

## 2. 重点二级专题核心词、长尾词与 AI 问句映射（精选 40 大高优先 Hub）

| URL | 主关键词 | 核心长尾扩展词 | 核心 GEO 问句（供 Answer-First 直答） | 商业/功能下游出口 |
|---|---|---|---|---|
| `/recommend/ranking/` | 机场排行 | 机场排名2026、口碑机场推荐、梯子排行榜单 | 怎么区分付费推广榜单与具备原始测速图的客观评测？ | `/brands/`、`/brands/guangsuyun/` |
| `/recommend/stable/` | 稳定机场 | 晚高峰不卡的机场、企业办公稳定专线机场 | 判断机场长期稳定的硬指标是带宽峰值还是多入口冗余与丢包率？ | `/brands/guangsuyun/`、`/network/iepl/` |
| `/recommend/backup/` | 备用机场推荐 | 防失联备用机场、双机场异构灾备方案 | 为什么备用机场绝对不能和主机场共用同一套上游面板与中转？ | `/pricing/backup-plans/`、`/brands/alternatives/` |
| `/recommend/beginners/` | 新手机场推荐 | 第一次买机场怎么选、小白一键连接机场 | 毫无技术基础的新手该选专属客户端还是直接学 Clash/Shadowrocket？ | `/guides/client-install/`、`/clients/` |
| `/pricing/cheap/` | 便宜机场 | 高性价比低价机场、学生党月付便宜梯子 | ¥5–¥10 月付或年付百元以内机场真实能跑什么带宽？ | `/pricing/value/`、`/risks/low-price-risk/` |
| `/pricing/one-yuan/` | 一元机场 | 1元机场试用、一分钱试用机场套路排查 | 为什么很多号称一元机场的产品在次月续费或高峰期体验崩塌？ | `/risks/low-price-risk/`、`/tools/traffic-calculator/` |
| `/pricing/non-expiring/` | 不限时机场 | 永久有效流量包机场、按流量计费梯子推荐 | 低频用户买不限时流量包真的比年付小包划算吗？ | `/tools/traffic-calculator/`、`/brands/pricing/` |
| `/pricing/billing-cycle/` | 流量计算与计费周期 | 机场流量重置规则、月均实际可用流量计算 | 「折合 8.25 元/月」和「单月月付 25 元」在退款与跑路风险上有什么差异？ | `/tools/traffic-calculator/` |
| `/brands/clients/` | 支持第三方订阅机场 | Clash机场品牌列表、Shadowrocket可用机场 | 哪些主流品牌仅允许自家专属 App，哪些支持导出 Clash/Mihomo 订阅？ | `/clients/`、`/brands/compatibility/` |
| `/brands/compatibility/` | 机场客户端兼容性 | VLESS Reality 机场支持、AnyTLS 客户端要求 | 为什么同一条订阅导入旧版 Clash 节点全红，换 Clash Verge Rev 就秒连？ | `/troubleshooting/subscription-http-200-empty/` |
| `/brands/fault-records/` | 机场故障记录 | 机场历史测速异常、YouTube送中机场统计 | 各大机场原始测速图中真实的 KB 级失效节点和送中记录有哪些？ | `/brands/reviews/`、`/risks/brand-history/` |
| `/vpn/vpn-vs-proxy/` | VPN与代理服务区别 | VPN和SSR/Clash区别、全局VPN vs 规则分流 | 传统加密 VPN 与基于 Mihomo/sing-box 的规则代理在分流与稳定性上差在哪？ | `/clients/`、`/guides/routing-rules/` |
| `/clients/windows/` | Windows 客户端 | Windows Clash 客户端推荐、Win11 代理软件 | Windows 10/11 环境下选择 Clash Verge Rev、v2rayN 还是 FlClash？ | `/guides/tun-mode/`、`/troubleshooting/windows-network/` |
| `/clients/ios/` | iOS 客户端 | 苹果手机梯子软件、Shadowrocket vs Stash vs Surge | iPhone/iPad 上购买 Shadowrocket、Stash 或 Quantumult X 前必须避开哪些陷阱？ | `/guides/shadowrocket-guide/`、`/troubleshooting/ios-network/` |
| `/clients/openwrt/` | OpenWrt 客户端 | 软路由旁路由代理、OpenClash vs PassWall2 | 路由器端部署 OpenClash 与 PassWall2 对 CPU 与内存有哪些最低硬要求？ | `/clients/openclash/`、`/clients/passwall2/` |
| `/services/chatgpt/` | ChatGPT 机场 | ChatGPT 无法访问排查、OpenAI 干净节点标准 | 为什么延迟仅 60ms 的香港节点测速很快，却无法打开网页版 ChatGPT？ | `/services/chatgpt-network-error/`、`/network/native-ip/` |
| `/services/claude/` | Claude 机场 | Claude 封号原因、Anthropic 访问区域限制 | 使用 Claude 为什么比 ChatGPT 更容易遭遇区域报错或账号风控停用？ | `/services/claude-access-error/` |
| `/services/gemini/` | Gemini 机场 | Google Gemini 不可用、Gemini 送中解决 | 遇到 Gemini Something went wrong 或香港拒绝访问时应优先切哪些节点？ | `/services/gemini-something-went-wrong/` |
| `/services/netflix/` | Netflix 可用性 | 奈飞非自制剧解锁、Netflix 提示代理工具检测 | 非原生家宽 IP 为什么只能看 Netflix 自制剧而搜不到完整版权片库？ | `/network/native-ip/` |
| `/network/iepl/` | IEPL 专线 | IEPL 专线机场原理、IEPL vs BGP 中转对比 | 同样宣称 IEPL 专线，真物理跨境内网与普通隧道中转在晚高峰差多少？ | `/network/iplc/`、`/network/relay/` |
| `/network/multiplier/` | 线路倍率 | 机场 2x 3x 倍率怎么算、0.5倍低倍率节点真相 | 勾选高倍率专线节点后，流量面板为什么消耗速度比普通节点快几倍？ | `/tools/node-multiplier/` |
| `/network/dns-principles/` | DNS 原理 | Clash Fake-IP vs Redir-Host、DNS防泄漏原理 | Fake-IP 模式如何加速海外解析并避免本地 ISP 污染与微信延迟？ | `/troubleshooting/dns-error/` |
| `/guides/tun-mode/` | TUN 模式知识 | Clash 开启 TUN 没网、Win10/11 虚拟网卡权限配置 | 为什么系统代理已经开了，游戏、Docker 和终端命令行依然走不了代理？ | `/troubleshooting/tun-mode-failed/` |
| `/guides/routing-rules/` | 分流规则原理 | Clash 绕过大陆规则、GEOIP CN 防走错线路 | 如何合理配置国内外分流规则，防止百度网易云走流量同时确保 AI 不漏配？ | `/guides/clash-config/` |
| `/guides/log-analysis/` | 网络日志分析 | Clash 报错日志怎么看、订阅信息脱敏再提问 | 向技术群或客服求助前，怎样用本地工具给日志中的订阅 Token 脱敏？ | `/tools/log-sanitizer/` |
| `/troubleshooting/all-nodes-timeout/` | 节点全部超时 | 所有节点红了 timeout、国内正常海外全部超时 | 全部节点同时 Timeout 是机场跑路了吗？按什么顺序排除时间/端口/热点？ | `/diagnose/`、`/risks/outage-vs-shutdown/` |
| `/troubleshooting/latency-ok-no-traffic/` | 节点有延迟但无法使用 | 延迟绿的打不开网页、真连接正常没网速 | 明明测出 120ms 绿色延迟，浏览器却打不开任何海外网页该查哪几层？ | `/troubleshooting/system-proxy-conflict/`、`/guides/tun-mode/` |
| `/troubleshooting/subscription-failed/` | 订阅更新失败 | Clash 更新订阅失败 403 404 502、机场订阅报错 | 订阅更新遇到 403、404、502 或 TLS 错误分别代表什么环节卡住了？ | `/tools/http-status/`、`/troubleshooting/subscription-403/` |
| `/troubleshooting/dns-error/` | DNS 解析失败 | 代理 DNS 超时、网页提示 DNS_PROBE_FINISHED | 修改 Clash `nameserver` 与 `fallback` 策略能解决哪些常见解析卡死？ | `/network/dns-principles/` |
| `/risks/outage-vs-shutdown/` | 故障与停止运营区别 | 机场失联几天算跑路、机场官网打不开怎么判断 | 从全网维护公告、面板域名解析与跨运营商对照判断是短暂故障还是停止运营？ | `/recommend/backup/`、`/risks/refund-policy/` |

## 3. 全站其余 122 个二级子专题词库归档索引规则

- **价格梯度词组（`pricing/` 其余 8 项）**：`one-cent`（一分试用识别）、`monthly`（真月付灵活性）、`annual`（年付折扣与跑路风险平衡）、`value`（每GB成本与综合质价比模型）、`high-traffic-low-cost`（大流量低价限速与超售检查）、`backup-plans`（异构灾备月租包）、`cost-comparison`（月付vs年付vs不限时数学模型）、`coupons`（2026全站优惠码实测限制与冲突提示）。
- **推荐场景词组（`recommend/` 其余 5 项）**：`reliable`（五维可信度筛查）、`easy-to-use`（低维护客户端生态）、`multi-device`（并发设备与软路由负载）、`long-term`（3年+老牌运营持久力观察）、`stability-guide`（晚高峰丢包与抖动量化验证法）。
- **客户端实体与平台词组（`clients/` 全 24 项）**：覆盖 Windows / Android / iOS / macOS / Linux / OpenWrt 6 大 OS 平台 hub 及 Clash Verge Rev、Mihomo、sing-box、Shadowrocket、v2rayN、v2rayNG、FlClash、Hiddify、Karing、Clash Mi、Clash Meta、Stash、Quantumult X、Surge、OpenClash、Clash Nyanpasu、NekoBox、PassWall2 共 18 个工具专题页，统一绑定 `核心内核 + 官方下载渠道 + 支持协议 + 常见报错`。
- **风险与合规词组（`risks/` 全 13 项）**：`exit-scam`、`service-outage`、`avoid-pitfalls`、`alternatives`、`backup-selection`、`refund-policy`、`security`、`subscription-leak`、`third-party-client-security`、`long-term-plan-risk`、`low-price-risk`、`brand-history`、`outage-vs-shutdown`，严格恪守「不捏造负面事件、仅依据已知品牌档案与通用安全工程准则」边界。
