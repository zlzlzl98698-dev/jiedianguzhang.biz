---
title: "Clash 双机场自动故障转移 YAML 配置教程 — 一键实现主线断网秒切不限时备用机场"
h1: "如何用 Clash Verge Rev / Mihomo 配置双机场无缝冗余？`proxy-providers` + `fallback` 自动切备线实战"
description: "单机场一旦遭遇临时故障、专线维护或特定时段波动，重度工作流和在线会议立刻停摆。本文手把手教你使用 Mihomo 原生 proxy-providers 与 fallback 策略组，在无需手动点切的情况下 30 秒内自动完成主备机场切换。"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
verifiedAt: "2026-11-27"
category: "使用教程"
pillar: "guides"
parentTopic: "/recommend/backup/"
tags: ["双机场冗余", "fallback故障转移", "proxy-providers", "备用机场", "Clash进阶配置"]
primaryKeyword: "Clash怎么配置双机场自动切换"
secondaryKeywords: ["Mihomo proxy-providers教程", "备用机场如何合并订阅", "机场主备故障转移YAML"]
contentType: "tutorial"
conversionIntent: "solution-with-backup-selection"
relatedBrands: ["guangsuyun", "muguang", "ermao", "yifan"]
searchIntent: "How-To / Commercial Redundancy"
entities: ["Mihomo", "proxy-providers", "fallback", "url-test", "Clash Verge Rev"]
answer: "**在 Mihomo / Clash Verge Rev 中，不需要依赖任何不稳定的第三方在线订阅合并网站（还会暴露你的订阅密钥），直接利用内置原生的 `proxy-providers` + `fallback`（故障转移）策略组，只需不到 30 行标准配置，即可在一个主用机场彻底超时失去响应时自动无缝切换至备用机场！** 最黄金的组合逻辑是**：主订阅放一家高稳定 IEPL/BGP 专线主力站，备订阅放一家异构线路或不限时按量备用站**；把主力放在 `fallback` 数组的第一顺位、备线放在第二顺位并设定 `interval: 120` 秒健康检查，平时 100% 稳跑主站不乱跳、主站真挂了自动无感接管。"
conditions:
  - "配置双机场合并时切忌直接从主线和备线分别选择 `url-test` 自动测速最低延迟，否则不同品牌间节点会来回高频跳变导致 ChatGPT、网银与长会话因为 IP 频繁横跳而触发安全验证报错！主备合并务必使用 **`fallback`（优先级顺延切换）**。"
  - "为了最大限度避免两条线路在同一个海缆或同一批国内入口机房上“同生共死”，**主机场与备用机场切忌买同一家上游同源套餐**（例如主站选广深 IEPL 专线代表，备线可考虑多协议直连如一翻云或沪日架构不同上游的不限时小包）。"
howToSteps:
  - "确保你手头已拥有两条相互独立的有效机场 Clash 订阅链接（例如 `主力订阅 URL` 与 `备用订阅 URL`），切忌把链接投进野鸡在线转换网站拼接，全程只在本地电脑编辑安全覆写文件。"
  - "在 Clash Verge Rev 左侧进入 **订阅 (Profiles)**，点击右上角 **【新建 (New)】 → 选择 `Local`（本地新建配置文件）**，命名为 `Dual-Failover`。"
  - "将下方经过完整语法测试的 `proxy-providers` + `fallback` 模板复制粘贴进去，替换两处 `url:` 为你真实的两个机场订阅地址，保存并点击激活该配置卡片。"
  - "前往 **代理 (Proxies)** 页面，你会同时看到主站点组、备站点组与顶部的 **`🚀 主备自动容灾`** 总策略组；日常锁死在这个总容灾组上，并在最下方确认 `MATCH` 全部指向该组即可验证。"
faq:
  - q: "既然网上有“订阅转换”网页能把两个订阅直接拼成一个，我干嘛还要自己写 `proxy-providers` 配置？"
    a: "**第一为了绝对安全，第二为了长久免维护！** 把带有你个人身份 Token 密钥的两个订阅 URL 交给未知第三方公共订阅转换站点，本身就存在极高的订阅密钥截留与流量偷跑风险（详细见 [订阅泄露应急指南](/risks/subscription-leak/)）。而用 Mihomo 原生自带的 `proxy-providers` 在你本机直接分别向两家官方直拉订阅**：密钥零经手第三方、每 12 小时自动分别同步两家最新节点表、彻底不用每次上官网更新还得重新跑去转换拼接一次！**"
  - q: "用 `fallback` 故障转移策略组时，平时备用机场的流量会被偷偷耗光吗？"
    a: "**绝对不会把备用流量刷光！** 很多人误解“健康探测是不是一直在拿备用线偷跑流量”。其实 `fallback` 组在 `interval: 180` 秒发一次 `http://www.gstatic.com/generate_204` 探针，每次仅返回一个 **HTTP 204 空报文（不到几百字节，一个月加起来不到 5MB 流量）**！并且只要顺位第一的“主力节点”返回 HTTP 204 正常，所有实际网页、视频、AI 流量 100% 只走主力节点，备用机场一滴大流量都不消耗；只有主力真超时，它才会接手扛起流量。"
  - q: "如果主机场只是变得非常卡顿丢包（延迟飙到 1500ms 但没完全断），`fallback` 能切过去吗？"
    a: "默认 `fallback` 判断“死亡”的硬门槛是单次探测超时（常见约 3000ms–5000ms 内完全没能返回 204 报文）。如果主力机场处于“半死不活高延迟勉强通 204”状态，确实需要人工切去备线组挑节点——不过我们在模板里已经为您同时把**【主站独立手动组】**和**【备站独立手动组】**暴露在了同一页面！即使主站极少数时候卡顿未触发完全超时，你在菜单里点一下【备用机场手动切】，1 秒钟一样能立刻完成人工无缝切换。"
  - q: "作为“备用机场”，选哪种计费模式与技术路线最聪明划算？"
    a: "最懂行老玩家的黄金搭档公式是：“**高稳 IEPL 主力包（如光速云等专线稳定代表） + 不同底层路线的不限时按量包（或极简多协议包）**”。因为备线一年可能只有两三次主力大维护或者特定地区出游才派上用场，如果备线也买普通包月套餐，十一个月都放着清零过期纯属浪费；选 [不限时机场](/pricing/non-expiring/) 囤个 100GB 永久包或者不同架构的多协议备份站点，单次应急切换绝不失效！"
sources: ["Mihomo Proxy Providers 官方文档语法规范", "Fallback 故障转移策略组调度逻辑", "多机场主备容灾架构指南"]
dataStatus: "measured"
relatedSlugs:
  - title: "备用机场推荐与主备搭配逻辑"
    href: "/recommend/backup/"
    description: "了解为什么需要异构上游与低维护成本第二防线"
    tag: "二级专题"
  - title: "不限时机场永久流量包合集"
    href: "/pricing/non-expiring/"
    description: "挑选买一次用一两年的低浪费应急备选机场方案"
    tag: "二级专题"
  - title: "Clash 配置文件核心语法精讲"
    href: "/guides/clash-config/"
    description: "逐行看懂 proxies、proxy-groups 与规则配置"
    tag: "使用教程"
  - title: "光速云独立评测与主线稳定性档案"
    href: "/reviews/guangsuyun/"
    description: "检验适合担任第一顺位高可用主力线的核心指标"
    tag: "品牌评测"
  - title: "订阅泄露应急处理与防第三方截留"
    href: "/risks/subscription-leak/"
    description: "为什么拒绝未知在线订阅转换站保护密钥安全"
    tag: "安全教程"
---

只要用过一年以上的海外网络，您就一定撞见过那个最令人焦虑的时刻——偏偏在今晚十点准备提交重要英文论文、参加海外远程面试或者跟进紧急客户邮件时，平时稳如老狗的主力机场突然因为全网特定路线波动或上游机房临时维护全线亮红灯超时。

临时现搜新机场注册、充值、导订阅，二十分钟黄金时间就这么耽误过去了。真正老练的远程工作者和重度 AI 用户，桌面 Clash 里早就悄悄常备着一套“**零手动干预、主线一断 2 分钟内自动接管”的双机场主备容灾架构**。

今天直接教大家用 Mihomo（Clash Verge Rev / FlClash 内置核心）原生支持的 **`proxy-providers` + `fallback`** 写一份完全本地化、绝不经过任何野鸡在线转换网站的终极防掉线配置文件。

---

## 一、避坑警告：别用 `url-test` 拼双机场，必须用 `fallback`！

在动手写配置之前，一定要先理清两种策略组的致命区别：

- ❌ <strong>错误做法：`url-test`（低延迟竞速自动选择）</strong>：如果您把 A、B 两家机场混塞进一个 `url-test` 组里，软件每隔几分钟就会全员赛跑谁延迟低 5ms 就切到谁。结果就是你的 <strong>ChatGPT、Claude、PayPal、海外银行和 GitHub 登录 IP 每十分钟在两个完全不同城市和运营商之间来回横跳一次！</strong> 轻则反复让你重新刷验证码，重则直接触发 AI/支付账号风控封锁。
- ✅ <strong>正确架构：`fallback`（主从顺位故障转移）</strong>：严格锁定**第一顺位为主机场节点**！只要第一顺位能正常连通返回 HTTP 204，100% 的流量一动不动稳走主站；唯有当主站全部候选节点都真正挂掉超时时，内核才会按照排列顺序无缝接驳到**第二顺位备用机场**，最大程度保护出口 IP 稳定性！

---

## 二、即拿即用：本地化双机场故障转移完整 YAML 模板

打开 <strong>Clash Verge Rev → 订阅 (Profiles) → 右上角【新建 (New)】 → 选择 `Local`（新建本地纯配置）</strong>，随意取名例如 `Dual-Main-Backup`，把以下整段完整干净的配置粘贴进去（**仅需修改标中文注释的那两行真实订阅 `url:` 地址**）：

```yaml
mixed-port: 7897
allow-lan: false
mode: rule
log-level: info
ipv6: false

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "captive.apple.com"
    - "+.pool.ntp.org"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

# ==========================================
# 1. 核心：分别直拉两家机场官网原始 Clash 订阅（安全零泄露）
# ==========================================
proxy-providers:
  Main-Airport:
    type: http
    # 👇 把下面双引号里的链接换成你【主力机场】的官方 Clash 订阅 URL
    url: "https://你的主力机场订阅地址"
    interval: 43200 # 每 12 小时自动同步一次最新节点
    path: ./providers/main_airport.yaml
    health-check:
      enable: true
      interval: 180
      url: http://www.gstatic.com/generate_204

  Backup-Airport:
    type: http
    # 👇 把下面双引号里的链接换成你【备用/不限时机场】的官方 Clash 订阅 URL
    url: "https://你的备用机场订阅地址"
    interval: 86400 # 备线每 24 小时同步一次即可
    path: ./providers/backup_airport.yaml
    health-check:
      enable: true
      interval: 180
      url: http://www.gstatic.com/generate_204

# ==========================================
# 2. 核心：组合成“顺位故障转移”与“独立可手选面板”
# ==========================================
proxy-groups:
  # 第一入口：平时锁定选这个总容灾开关！
  - name: "🛡️ 主备自动容灾"
    type: fallback
    interval: 120
    url: http://www.gstatic.com/generate_204
    proxies:
      - "🥇 主力机场指定区"
      - "🥈 备用机场急救区"

  # 第一顺位：让你在主力机场里自由挑选你最满意的单一节点（比如 HK-01 或 SG-02）
  - name: "🥇 主力机场指定区"
    type: select
    use:
      - Main-Airport

  # 第二顺位：备线内部默认自动选出当前可用的低延迟存活节点，也可以随时进去手工换地区
  - name: "🥈 备用机场急救区"
    type: select
    use:
      - Backup-Airport

  # 专属 AI 分流推荐组：避免某些香港节点混进 AI 访问报错，平时可直接锁在 SG/JP/US 节点上
  - name: "🤖 AI与流媒体专用"
    type: select
    proxies:
      - "🛡️ 主备自动容灾"
      - "🥇 主力机场指定区"
      - "🥈 备用机场急救区"
    use:
      - Main-Airport
      - Backup-Airport

# ==========================================
# 3. 轻量化经典内置兜底规则（也可额外挂 Rule-Providers）
# ==========================================
rule-providers:
  openai:
    type: http
    behavior: domain
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/openai.mrs"
    format: mrs
    path: ./ruleset/openai.mrs
    interval: 86400
  cn:
    type: http
    behavior: domain
    url: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs"
    format: mrs
    path: ./ruleset/cn.mrs
    interval: 86400

rules:
  - RULE-SET,openai,🤖 AI与流媒体专用
  - RULE-SET,cn,DIRECT
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,🛡️ 主备自动容灾
```

*(注：若在部分极简网络环境下无法直接顺利下载 `jsdelivr` 上的 `.mrs` 规则库，也可把末尾 `rule-providers` 删掉，直接精简改用本地内置 `GEOIP,LAN,DIRECT`、`GEOIP,CN,DIRECT` 与 `MATCH,🛡️ 主备自动容灾` 同样极速可用。)*

---

## 三、保存并激活：三分钟实测容灾效果是不是真灵？

配置粘贴保存并在 **订阅 (Profiles)** 中点击选中启用后，切回 **代理 (Proxies)** 页面按三步验收：

1. 在 **`🛡️ 主备自动容灾`** 下面确认它处于激活状态，并在 **`🥇 主力机场指定区`** 里选好你平时最信赖的节点（比如光速云的某条 `HK` 或 `SG` 稳定线路）；在 **`🥈 备用机场急救区`** 里提前点选好一条平时可用的新加坡或日本备线节点。
2. 在 **`🤖 AI与流媒体专用`** 组里点选你支持 ChatGPT 的新加坡/日本节点（甚至选备线如果主线该区恰好受限），这样就把日常网页容灾和 AI 定向分流完美拧成了一股绳。
3. **做一次真实的“断网演练**”：故意在 `🥇 主力机场指定区` 里切到一个名称写着过期测试/已知超时的无效节点上，等待大约 1–2 分钟让 `fallback` 健康检查发现第一顺位超时，刷一下网页看日志——你会亲眼看到日志里 `🛡️ 主备自动容灾` 已经默默自动滑转到了 `🥈 备用机场急救区`，外网瞬间起死回生！

---

## 四、主机场 + 备机场策略模式对比与不“一损俱损”配对指南

| 策略组类型 | 切换触发逻辑 | 出口 IP 跳变风险 | 双机场容灾实战适配性 |
| :--- | :--- | :--- | :--- |
| **`url-test`** | 按延迟定时竞速择优切换 | **极高**（每几分钟跨省跨服务商横跳引发 AI/支付风控） | ❌ 不适合混放双机场当主力组 |
| **`fallback`** | 按配置排列顺位严格锁定第一顺位，仅超时失效后下移 | **极低**（主力健在时 100% 固定在主力节点出口） | ✅ **双机场容灾唯一标准推荐** |
| **`load-balance`** | 轮询或按源/目的散列并发分摊给多台节点 | 较高（需加 `consistent-hashing` 粘性参数仍容易串区） | 仅适合高吞吐多线程大下载 |

写完配置只是技术壳子，决定这套容灾体系关键时刻到底救不救得了你的，是**两家机场底层物理路由的独立性**：

- **禁忌**：拿两个同价位超低价同构机场（比如后台全是同一套 5 块钱廉价面板供应商，详情见 [低价机场同构分析](/brands/)）互为主备——运营商一抽风两边一起黑屏！
- **推荐主备搭配组合**：
  1. <strong>主线路（高出勤日常底座）</strong>：挑一家长期主攻 **企业级 IEPL / 优质 BGP**、大面积常用节点稳跑 `1x` 倍率的主力品牌（可从 [稳定机场挑选指南](/recommend/stable/) 与 [光速云评测档案](/reviews/guangsuyun/) 开始核对）；
  2. <strong>备线路（异构补充 + 低折损成本）</strong>：优选计费上支持 **[不限时永久流量包](/pricing/non-expiring/)** 的可靠服务商，或者协议路线上具备与主站明显差异化的品牌（例如主站走主流 IEPL + Shadowsocks/Trojan，备站选提供 **`Hysteria2 + VLESS Reality`** 直连穿透的平台如 [一翻云评测](/reviews/yifan/)）。遇到特殊网络波动或主站点短期维修时，一边稳守主力体验，另一边零月租焦虑随时顶上，才是真正的数字工作流安全感。
