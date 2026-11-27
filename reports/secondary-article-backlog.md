# 三级长尾文章扩充规划清单（Secondary Article Backlog）

- **规划原则**：每个二级 Topic Hub 已在集群内部绑定 2–4 个需求方向，共计梳理 **84 个重点拟扩充三级长尾选题**。按项目规范，**本轮升级不在未完成正文前生成空壳 HTML/MD 路由或污染 Sitemap**，后续按 `P0 → P1 → P2` 批次逐篇撰写发布后，由对应二级专题页自动收录挂载。

## 1. P0 优先级（高转化故障场景 + 实测数据补完，共 28 篇）

| 所属二级专题 | 建议三级长尾标题 | 目标主关键词 | 搜索意图 | 建议规划路径（未上线） |
|---|---|---|---|---|
| `/troubleshooting/all-nodes-timeout/` | Windows 11 休眠唤醒后时钟漂移导致全节点超时批处理修复 | Win11 时间不同步 节点超时 | 实操排障 | `/troubleshooting/win11-clock-sync-fix/` |
| `/troubleshooting/all-nodes-timeout/` | 校园网 Dr.COM / 锐捷认证环境代理端口放行与伪装指南 | 校园网 代理全部超时 | 场景排障 | `/troubleshooting/campus-network-bypass/` |
| `/troubleshooting/subscription-failed/` | Cloudflare 5秒盾拦截机场订阅导致 403 的客户端 UA 设置对比 | 订阅 403 User-Agent 修改 | 报错解决 | `/troubleshooting/subscription-cf-ua-bypass/` |
| `/troubleshooting/tun-mode-failed/` | Windows 防火墙拦截 mihomo.exe 与 Wintun 驱动权限修复图文 | Wintun 驱动加载失败 | 驱动排障 | `/troubleshooting/wintun-driver-permission/` |
| `/troubleshooting/tun-mode-failed/` | macOS 开启 TUN 后本地局域网 SMB/AirDrop 失灵排查与放行 | macOS TUN 局域网不可达 | 系统兼容 | `/troubleshooting/macos-tun-lan-bypass/` |
| `/troubleshooting/latency-ok-no-traffic/` | 浏览器扩展 SwitchyOmega 残留冲突导致 Clash 开系统代理没网 | SwitchyOmega 冲突 打不开网页 | 插件冲突 | `/troubleshooting/browser-proxy-extension-conflict/` |
| `/troubleshooting/dns-error/` | Clash Fake-IP 下国内微信/银行卡加载缓慢的 `fake-ip-filter` 清单 | fake-ip-filter 完整配置 | 配置调优 | `/guides/fake-ip-filter-best-practices/` |
| `/troubleshooting/slow-speed/` | 光猫桥接与路由器单核跑满导致千兆宽带代理只有 40Mbps 实测拆解 | 路由器加密性能瓶颈 代理限速 | 硬件定位 | `/network/router-cpu-throughput-bottleneck/` |
| `/services/chatgpt/` | ChatGPT App 端可用但网页端提示 Access Denied 的节点切换对照 | ChatGPT 网页打不开 App 正常 | AI 排障 | `/services/chatgpt-web-vs-app-ip-policy/` |
| `/services/gemini/` | 为什么香港家宽也用不了 Gemini？Google 区域合规列表更新追踪 | 香港不能用 Gemini 原因 | 政策解析 | `/services/gemini-hk-region-restriction/` |
| `/pricing/cheap/` | 实测拆解「¥5/月 600GB」与「¥25/月 168GB 专线」晚高峰丢包对照表 | 便宜大流量 vs 专线对比 | 实测对比 | `/pricing/budget-vs-iepl-peak-hour-comparison/` |
| `/pricing/billing-cycle/` | 机场「按自然月重置」与「按购买日循环重置」防超额扣费注意事项 | 机场流量重置日怎么算 | 计费细则 | `/pricing/traffic-reset-date-rules/` |
| `/recommend/backup/` | Clash Verge Rev 配置 `fallback` 自动故障转移双机场主副模板 | Clash 双机场自动切换 YAML | 配置方案 | `/guides/clash-dual-airport-fallback-yaml/` |
| `/brands/fault-records/` | 2026 年测速存档：单节点掉线、YouTube 送中与 IP 跨国飘移样本审计 | 机场测速缺陷实证审计 | 评测研究 | `/brands/speedtest-anomaly-audit-2026/` |
| `/clients/clash-verge-rev/` | Clash Verge Rev 全局脚本（Script）覆写添加自建落地/链式代理教程 | Clash Verge 链式代理脚本 | 进阶配置 | `/guides/clash-verge-relay-chain-script/` |
| `/clients/shadowrocket/` | iOS Shadowrocket 按 Wi-Fi SSID 自动切换直连与代理懒人配置 | 小火箭 按 Wi-Fi 自动开关 | 移动端技巧 | `/guides/shadowrocket-ssid-automation/` |
| `/clients/openwrt/` | OpenClash Meta 内核在 X86 与 ARM 软路由上的内存占用压测与调优 | OpenClash 内存溢出优化 | 软路由调优 | `/guides/openclash-memory-optimization/` |
| `/network/iepl/` | 从 traceroute 看懂假专线中转与真 IEPL 跨境内网的跳数特征 | 如何验证是不是真 IEPL | 技术验证 | `/network/how-to-verify-iepl-traceroute/` |
| `/risks/subscription-leak/` | 订阅链接疑似暴露给第三方网站或群聊后 5 分钟应急止损步骤 | 机场订阅泄露怎么处理 | 安全止损 | `/risks/subscription-token-emergency-reset/` |
| `/risks/third-party-client-security/` | 假冒 Clash / v2rayN 山寨中文官网识别清单与官方 GitHub SHA256 校验 | 山寨 Clash 下载网站识别 | 安全防骗 | `/risks/fake-client-download-verification/` |
| *(其余 8 篇 P0)* | 分别覆盖光速云 2026-12 晚高峰复测（衔接 `content-backlog.json`）、小明Cloud 独立测速核验、一翻云 VLESS-Reality 客户端最低版本要求、Docker 容器代理宿主机 TUN 桥接、WSL2 访问宿主机 Clash 端口、Steam 游戏更新走直连分流、TikTok 无网络连接插卡/定位伪装原理、Telegram 代理一直 Connecting 修复。 | — | 实测/排障 | 待建档排期 |

## 2. P1 优先级（客户端细化 + 地区线路深度 + 品牌对比长尾，共 32 篇）

- **客户端生态（10 篇）**：FlClash 多端配置同步、Hiddify 跨平台一站式订阅规范、Karing 规则集轻量部署、Clash Mi / Stash / Quantumult X / Surge 各自脚本覆写差异与适用边界、NekoBox 安卓分应用代理实战、PassWall2 Xray 分流性能对比、Mihomo Sniffer 域名嗅探原理详解。
- **地区与线路深度（10 篇）**：香港 CMI/CMIN2/CN2 GIA 实测延时结构、日本东京 vs 大阪节点对游戏与 AI 差异、新加坡 SG 绕港与直连路由区别、台湾中华电信 HiNet 家宽识别方法、美国西海岸（洛杉矶/圣何塞）多跳转晚高峰拥堵治理、节点 0.2x~5x 倍率对 4K 视频流量真实消耗对比、UDP 丢包与 TCP BBR 拥塞控制对吞吐的影响。
- **品牌横向与决策对照（12 篇）**：专属客户端品牌（飞猫云/隐形人/Firefly）日常便利性与迁出成本对比、同系品牌架构同源检查指南、大流量低价组（小明Cloud/大佬云/闪电鼠等）稳定性边界追踪、老牌机场（2020年运营）长周期 SLA 观察记录、优惠码冲突实测记录（涉及暮光/SOGO云/全球云/灵猫/隐形人等）。

## 3. P2 优先级（长尾补充与工具生态联动，共 24 篇）

- **高阶教程与排障（14 篇）**：Linux systemd 守护 sing-box 服务开机自启、macOS 终端 `http_proxy` 与 Git SSH 走代理配置、PowerShell 与 Python pip/npm 走 TUN 或 HTTP 端口环境变量写法、QUIC HTTP/3 禁用防止 YouTube 转圈卡顿、WebRTC 泄露浏览器检测与屏蔽策略。
- **风险、法律边界与账单治理（10 篇）**：多设备并发数超限的面板计费风控机制、机场「禁止BT下载/P2P」自动封号触发条件与客户端屏蔽规则写法（防止迅雷/qBittorrent 误走节点）、机场工单无效沟通避坑模板（如何一次性提交脱敏日志与跨网对照截图）。
