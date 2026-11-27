# 二级专题集群架构（Topic Clusters Architecture）

- **架构原则**：一级柱石（L1 Pillar，10 个）→ 二级主题枢纽（L2 Topic Hubs，152 个含客户端及故障主专题）→ 三级长尾方案/问题页（L3 Articles / Existing MD）→ 交互诊断与品牌数据库转化（`/diagnose/` + `/tools/` + `/brands/`）。
- **严格约束**：所有站在已有页面（包括 32 家品牌实体页、3 篇独立故障 Markdown 文章、14 个具体错误码/HTTP 码页、3 个 AI 具体报错页）全部纳入既有内链闭环；未发布的后续扩充文章记录在 `reports/secondary-article-backlog.md`，绝不在站点中创建无内容占位 URL。

## 1. 商业决策与品牌数据库集群（L1 → L2 → L3 / 实体）

| 一级栏目 | 二级专题枢纽 | 核心需求集群（2–4 组） | 现有已关联 L3 / 工具 / 实体链接 |
|---|---|---|---|
| `/recommend/` | `/recommend/ranking/` | 推广梯队透视 / 实测门槛校验 / 不同需求榜单分流 | `/methodology/`、`/brands/`、`/brands/guangsuyun/`、`/brands/reviews/` |
| `/recommend/` | `/recommend/stable/` | 晚高峰稳定性验证 / IEPL与BGP冗余原理 / 稳定型品牌对照 | `/network/iepl/`、`/network/packet-loss/`、`/troubleshooting/peak-hour-congestion/` |
| `/recommend/` | `/recommend/backup/` | 同系上游规避 / 不限时与低月租备份 / 自动故障转移规则 | `/pricing/backup-plans/`、`/brands/alternatives/`、`/risks/outage-vs-shutdown/` |
| `/pricing/` | `/pricing/cheap/`、`one-yuan/`、`one-cent/` | 试用门槛陷阱排查 / 低价走量与超售成本线 / 真实入门方案库 | `/tools/traffic-calculator/`、`/risks/low-price-risk/`、`/brands/xiaoming/`、`/brands/dalaoyun/` |
| `/pricing/` | `/pricing/monthly/`、`annual/`、`non-expiring/` | 计费周期沉没成本模型 / 优惠码适用条件核对 / 每GB单价测算 | `/pricing/billing-cycle/`、`/pricing/cost-comparison/`、`/pricing/coupons/` |
| `/brands/` | `/brands/clients/`、`compatibility/` | 专属端 vs 第三方订阅生态 / 协议代差报错定位 / 全库支持清单 | `/clients/`、`/troubleshooting/subscription-http-200-empty/`、`/clients/mihomo/` |
| `/brands/` | `/brands/fault-records/`、`official-links/` | 原始测速缺陷公开 / 数据冲突档案（C-001~C-016）/ 入口链接状态 | `/data-sources/`、`/corrections/`、`/brands/reviews/` |

## 2. 工具生态与场景应用集群

| 一级栏目 | 二级专题枢纽 | 核心需求集群（2–4 组） | 现有已关联 L3 / 工具 / 实体链接 |
|---|---|---|---|
| `/vpn/` | `/vpn/vpn-vs-proxy/`、`free-vpn/`、`security-privacy/` | 四层 vs 七层隧道差异 / 免费软件风险辨析 / 游戏与移动端保活 | `/clients/`、`/guides/routing-rules/`、`/vpn/game-accelerator/`、`/risks/security/` |
| `/clients/` | `/clients/windows/`、`android/`、`ios/`、`macos/`、`linux/`、`openwrt/` | 系统内核选型对比 / 官方源校验与签名警告 / 权限驱动与端口分配 | 18 个客户端详情页 `/clients/<client>/`、`/guides/client-install/`、`/troubleshooting/<os>-network/` |
| `/services/` | `/services/chatgpt/`、`claude/`、`gemini/` | 区域风控规则与港澳限制 / IP 纯净度识别 / 高频报错即时跳转 | `/services/chatgpt-network-error/`、`/services/claude-access-error/`、`/services/gemini-something-went-wrong/`（已有细分故障页） |
| `/services/` | `/services/netflix/`、`youtube/`、`disney-plus/`、`tiktok/` | 原生 IP 与 CDN 送中原理 / 流媒体解锁实测差异 / 账号区域条款 | `/services/streaming-compatibility/`、`/network/native-ip/`、`/brands/fault-records/` |

## 3. 技术知识、教程、排障与风控集群

| 一级栏目 | 二级专题枢纽 | 核心需求集群（2–4 组） | 现有已关联 L3 / 工具 / 实体链接 |
|---|---|---|---|
| `/network/` | `/network/iepl/`、`iplc/`、`bgp/`、`relay/`、`direct/` | 跨境传输物理路径图解 / 三网晚高峰抗拥塞表现 / 倍率与计费关联 | `/network/multiplier/`、`/network/speedtest/`、`/brands/guangsuyun/` |
| `/network/` | `/network/hong-kong/`、`japan/`、`singapore/`、`taiwan/`、`united-states/` | 区域路由延迟基准 / AI与流媒体解锁边界 / 跨区备份策略 | `/network/low-latency/`、`/network/native-ip/`、`/services/ai-requirements/` |
| `/guides/` | `/guides/client-install/`、`subscription-setup/`、`tun-mode/`、`routing-rules/` | 订阅格式转换与UA伪装 / TUN与系统代理分界 / 日志脱敏与排障闭环 | `/clients/`、`/tools/log-sanitizer/`、`/tools/client-compatibility/`、`/diagnose/` |
| `/troubleshooting/` | 核心 16 个症状 Hub（如 `all-nodes-timeout/`、`subscription-failed/`、`dns-error/`、`tun-mode-failed/`、`latency-ok-no-traffic/`、`windows-network/` 等） | 五分钟快速定界 / 操作系统分平台排查 / 具体错误码 L3 深度下钻 | 已有 3 篇 L3 MD（`/troubleshooting/node-timeout/`、`/troubleshooting/clash-verge/`、`/troubleshooting/subscription-http-200-empty/`）＋ 14 个错误码专篇（`subscription-403/404/502/empty`、`connection-refused/reset/timeout`、`certificate-error`、`port-conflict`、`permission-error`、`firewall-conflict`、`ipv6-issues`、`client-wont-start`、`dns-leak`）＋ `/tools/error-codes/`、`/diagnose/` |
| `/risks/` | `/risks/outage-vs-shutdown/`、`exit-scam/`、`avoid-pitfalls/`、`subscription-leak/`、`third-party-client-security/` | 临时线路中断 vs 停服跑路证据表 / 订阅Token泄露紧急止损 / 第三方山寨客户端投毒鉴别 | `/recommend/backup/`、`/brands/fault-records/`、`/tools/log-sanitizer/` |

## 4. 集群交叉闭环规则（防止孤岛与内耗）

1. **同一品牌资料零冲突**：所有二级专题调用统一 `ALL_BRANDS` 与 `AFFILIATE_LINKS` 数据源，不人工硬编码过期价格。
2. **明确下游漏斗**：
   - `troubleshooting` / `services` / `guides` 页尾与侧栏优先引导 `/diagnose/`（排障先自查），仅当「跨网络交叉验证确认服务商问题」或涉及品牌对比时才导流至 `/recommend/backup/` 或 `/brands/guangsuyun/`。
   - `recommend` / `pricing` / `brands` 页内清晰披露推广关系（`target="_blank" rel="nofollow sponsored noopener"`），同时附上客观实测局限与风险链接（`/risks/`）。
