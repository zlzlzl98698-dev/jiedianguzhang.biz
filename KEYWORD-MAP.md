# KEYWORD-MAP.md — 全站 URL 关键词映射清单

详细机器可读表见 `data/seo/keywords.json` 与 `data/seo/keyword-url-map.json`。

| 所属板块 | 目标 URL | 主要关键词 | 上游入口 | 下游转化/延伸 |
|---|---|---|---|---|
| 诊断中心 | `/diagnose/` | 节点故障诊断 | 首页 Hero / 顶栏 | `/troubleshooting/*` → `/recommend/backup/` |
| 故障排查 | `/troubleshooting/all-nodes-timeout/` | 节点全部超时 | 首页 / 诊断向导 | `/risks/outage-vs-shutdown/` |
| 故障排查 | `/troubleshooting/node-timeout/` | 节点超时 | 首页九宫格 | `/recommend/stable/` |
| 故障排查 | `/troubleshooting/subscription-failed/` | 订阅更新失败 | 首页九宫格 | `/guides/subscription-setup/` |
| 故障排查 | `/troubleshooting/subscription-http-200-empty/` | 订阅 HTTP 200 内容为零 | 订阅排查页 | `/tools/client-compatibility/` |
| 故障排查 | `/troubleshooting/dns-error/` | DNS 解析失败 | `/troubleshooting/latency-ok-no-traffic/` | `/network/dns-principles/` |
| 故障排查 | `/troubleshooting/clash-verge/` | Clash Verge 连接故障 | `/clients/clash-verge-rev/` | `/troubleshooting/tun-mode-failed/` |
| 故障排查 | `/troubleshooting/tun-mode-failed/` | TUN 模式启动失败 | `/troubleshooting/clash-verge/` | `/guides/tun-mode/` |
| 品牌评测 | `/brands/guangsuyun/` | 光速云评测 | `/brands/` / 首页主推 | `/brands/guangsuyun/pricing/` |
| 品牌评测 | `/brands/guangsuyun/pricing/` | 光速云套餐价格 | `/brands/guangsuyun/` | 推广入口（AMM） |
| 品牌数据库 | `/brands/` | 机场品牌库 | 导航栏 / 首页 | `/brands/<slug>/` |
| 商业专题 | `/recommend/` | 机场推荐 | `/diagnose/` / 导航栏 | `/brands/guangsuyun/` |
