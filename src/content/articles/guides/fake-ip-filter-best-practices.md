---
title: "Fake-IP Filter 最佳实践清单 — 解决开启 TUN 后微信、企业内网与特定设备失灵问题"
h1: "Mihomo / Clash Verge TUN 模式避坑利器：Fake-IP-Filter 核心原理与 2026 实用排除域名清单"
description: "一打开 Clash Verge Rev 或 FlClash 的 TUN 模式，公司内网 OA 就失联、局域网 NAS 连不上、微信视频卡顿、任天堂 Switch/PlayStation 联机检测 NAT 报错？本文带你彻底弄懂 Fake-IP 机制，并奉上可即抄即用的标准 fake-ip-filter 过滤模板。"
pubDate: "2026-11-27"
updatedDate: "2026-11-27"
verifiedAt: "2026-11-27"
category: "使用教程"
pillar: "guides"
parentTopic: "/guides/mihomo-guide/"
tags: ["Fake-IP Filter", "Mihomo配置", "TUN模式排错", "企业内网访问", "局域网NAS"]
primaryKeyword: "Clash Fake-IP Filter 怎么配置"
secondaryKeywords: ["开TUN后微信语音连不上", "开Clash连不上公司内网", "Fake-IP和Redir-Host区别"]
contentType: "tutorial"
conversionIntent: "pure-technical-guide"
relatedBrands: ["guangsuyun", "muguang"]
searchIntent: "How-To / Technical Configuration"
entities: ["Mihomo", "Fake-IP", "fake-ip-filter", "Clash Verge Rev", "198.18.0.1/16", "TUN"]
answer: "**开启 `Fake-IP` 模式后导致公司内网域名、群晖 NAS、微信语音视频、网银安全控件或主机 NTP 校时失灵，99% 是因为这些应用在本地请求 DNS 时，直接把域名映射成了 Clash 虚构出来的假地址 `198.18.x.x`，而这些应用偏偏不走常规标准域名回溯或要求直连局域网真实私有 IP！** 最优雅且不牺牲 Fake-IP 极速响应的唯一解决方式，就是配置 **`fake-ip-filter`** 排除列表：凡是被列入 `fake-ip-filter` 中的域名，Mihomo 内核不会给它塞假 IP，而是老老实实向你的本地或上游真实 DNS 询问并把**真实原生 IP** 原样还给客户端，从而在享受高速 TUN 的同时让所有内部服务与国内应用完全无感正常运作！"
conditions:
  - "修改覆写配置（Merge YAML）时务必严格遵守 YAML 的两个空格缩进规范，不可随意混入全角中文标点或 Tab 制表符，否则内核启动将报配置解析错误。"
  - "不同客户端（如 Clash Verge Rev 的“订阅覆写配置” vs OpenClash 的全局设置界面）注入 `fake-ip-filter` 的入口面板名称略有不同，核心均作用于 Mihomo `dns.fake-ip-filter` 字段。"
howToSteps:
  - "确认问题症状归属：只要在电脑上执行 `ping 你的内网或疑似异常域名`，如果终端返回的 IP 地址赫然是 **`198.18.x.x`**（默认 Fake-IP 保留段），就 100% 确诊是该域名被强制虚假解析导致功能失效。"
  - "准备补充排除清单（涵盖三大块：局域网后缀 `+.local` / `+.lan` / `+.home.arpa`、NTP 时间校时、国内常用语音/网银/微信/游戏联机校验域名以及你公司的私有后缀如 `+.corp.example.com`）。"
  - "在 Clash Verge Rev 右侧菜单中点击当前使用的订阅右键 → **编辑全局扩展覆写配置（Merge）** 或使用配置覆写脚本，把对应的条目追加进 `dns.fake-ip-filter` 数组顶部或合并写入。"
  - "重载（Reload）配置文件后，建议同步在终端执行 `ipconfig /flushdns`（Windows）清理系统残留 DNS 缓存，再重新打开微信通话或公司内网系统测试立竿见影。"
faq:
  - q: "既然 Fake-IP 这么容易把局域网和特殊软件搞失灵，我直接退回去用传统的 `Redir-Host` 模式不行吗？"
    a: "当然可以，而且这是一个很经典的权衡取舍：**`Fake-IP` 模式的核心优势在于“零等待响应与绝对防止本地 DNS 并发抢答泄露**”——客户端本地 App 一问域名，Mihomo 秒塞一个 `198.18.x.x` 假地址让连接立刻发起，等连上远端代理服务器后再让境外节点自己去真实解析域名，所以网页开启极快！而 `Redir-Host` 必须由本地先实打实向 DNS 服务器查询真实 IP 拿到结果后才能比对规则放行，虽对局域网兼容极强、不容易出假 IP 冲突，但在部分复杂系统环境下延迟略高半拍且需要搭配更严格的防 DNS 污染方案。**因此，“默认保持高效的 Fake-IP + 精准维护干净的 fake-ip-filter 排除名单”才是当前全网公认的最佳平衡方案。**"
  - q: "如何自己精准揪出是哪条特定域名因为走了 Fake-IP 而报错，好让我把它加进 Filter 清单？"
    a: "用 Clash Verge Rev（或 Mihomo 控制台）自带的 **【日志 (Logs)】** 或 **【连接 (Connections)】** 实时观测即可**：第一步，把所有其他杂七杂八的网页先暂停；第二步，点一下那个打不开的公司 OA 系统、游戏登录器或者网银组件；第三步，立刻在 Clash 的“连接”或“日志”面板里筛选刚刚那两秒钟跳出来的域名（或者看日志里写着 `RuleMatch -> Match` 且目标解析显示 `198.18.x.x` 的记录）。** 把看到的那一两个特定域名照抄加进 `fake-ip-filter`，重载立好！"
  - q: "配置了 `fake-ip-filter` 之后，为什么那个域名在配置里的 `rules` 还是没按我想要的直连？"
    a: "**千万不要把两件事混淆了！** `dns.fake-ip-filter` 管的是 “**要不要给这个域名发 `198.18` 假 IP（即返回真 IP 还是假 IP）**”；而这个流量接下来 “**走代理节点还是走 `DIRECT` 直连**”，依然是由 **`rules:` 规则部分**（以及本地真实 IP 落入的 `GEOIP,CN,DIRECT`）决定的！绝大多数国内/公司内网域名之所以配合 `fake-ip-filter` 后立刻正常，是因为返回真实内网 IP（如 `10.x.x.x` / `192.168.x.x`）或国内真实 IP 后，系统会自动命中底部的私有网段直连或 `GEOIP,CN,DIRECT` 直出；如果你公司的特殊私有服务器使用的是海外公共保留段，还得在 `rules` 顶部同步补上一条 `DOMAIN-SUFFIX,yourcompany.com,DIRECT` 双重保险才万无一失！"
  - q: "如果机场自带的下发订阅文件里每次更新订阅都会把我手改的配置覆盖掉怎么办？"
    a: "**绝对不要直接手工修改机场订阅原始配置文件！** 每次点击【更新订阅】它都会从服务器重新拉下一份把你写的代码全擦干！正确做法是在 **Clash Verge Rev 中右键该订阅 → 选择【编辑扩展覆写配置 (Merge)】或者在主设置里使用【全局扩展覆写】**，把你自定义的 `fake-ip-filter` 和前置放行规则写进独立保留的覆写文件里，这样以后不管订阅怎么天天自动更新，你的个性补丁永远稳稳自动合并生效！"
sources: ["Mihomo 官方文档 dns.fake-ip-filter 语法规范", "常见局域网 mDNS / NTP / 联机服务域名收集", "全站 Mihomo 使用指南库"]
dataStatus: "measured"
relatedSlugs:
  - title: "Mihomo (Clash.Meta) 核心使用指南"
    href: "/guides/mihomo-guide/"
    description: "深入吃透内核规则体系、Sniffer 与 DNS 联动架构"
    tag: "二级专题"
  - title: "Clash 配置文件核心区块结构图解"
    href: "/guides/clash-config/"
    description: "看懂 proxies、proxy-groups、dns 与 rules 四大核心区"
    tag: "使用教程"
  - title: "Clash Verge Rev 安装配置与 TUN 教程"
    href: "/clients/clash-verge-rev-setup-and-tun/"
    description: "查看如何正确启用服务守护并定位 Merge 覆写菜单"
    tag: "客户端"
  - title: "TUN 模式开启失败与网卡报错排查"
    href: "/troubleshooting/tun-mode-failed/"
    description: "处理开启 TUN 瞬间报错及退回后残留假 IP 断网修复"
    tag: "故障排查"
  - title: "节点延迟正常却无法访问网页原因库"
    href: "/troubleshooting/latency-ok-no-traffic/"
    description: "逐一排查 DNS 解析错误与 Fake-IP 冲突引致的白屏问题"
    tag: "故障排查"
---

用过 Clash Verge Rev、FlClash 或者 OpenClash 的玩家几乎都有过一个奇妙却又抓狂的经历：

“平时不开 TUN 模式一切正常，一旦开了 TUN 虚拟网卡，怎么连公司后台 OA 系统打不开、家里的群晖 NAS 局域网网页连不上、偶尔连任天堂 Switch 和系统自动对时都失败了？”

打开电脑终端顺手 `ping` 了一下公司的内网域名，结果屏幕上赫然跳出一行莫名其妙的归属地址：`Pinging oa.company.local [198.18.0.47]` ——这便是今天文章要带你彻底制服的主角：**Mihomo `Fake-IP` 与它的救火搭档 `fake-ip-filter`**。

---

## 一、三句话秒懂：为什么会产生 `198.18.x.x` 假地址，又为什么会坏事？

1. **为了快且不泄露，Mihomo 发明了“先塞假凭证”策略**：当你开着 TUN 模式、在浏览器输入一个网址时，软件为了不耽搁哪怕 20 毫秒等待本地慢吞吞的 DNS 查询（同时也防止本机 DNS 泄露请求给运营商），直接“先斩后奏”，在 1 微秒内塞给你系统一个 **`198.18.x.x`**（RFC 保留用于基准测试的假 IP 段），并暗暗在自己小本本上记下“刚才 `198.18.0.47` 对应的其实是 `oa.company.local`”。
2. **常规浏览器网页完全吃这一套**：Chrome 把请求发去 `198.18.0.47` 时，TUN 网卡拦截后立刻查小本本还原域名，再决定走直连还是走新加坡专线，丝滑得飞起。
3. **但这 4 类特殊软件遇上假 IP 会当场崩溃**：
   - **企业内网 / 校园内网 / 局域网设备 (`*.local` / `*.lan` / NAS)**：有些内网工具拿到 `198.18` 假 IP 后直接绕过常规主机名验证、或者某些安全网关严查客户端 IP 是否真落在局域网私有段，一见假 IP 立刻拒接；
   - **依赖直接向系统读取原生 IP 的 P2P / 音视频连线工具**（如微信语音底层 P2P 探测、部分游戏主机 NAT 联机校验、网银本地加密狗控件）；
   - **网络时钟校时 (`time.windows.com`, `ntp.org`) 与网络连通性探针 (`captive.apple.com`, `msftconnecttest.com`)**：电脑 Wi-Fi 图标动不动误报黄色感叹号“无 Internet 访问”，十有八九就是系统探针拿到了一个假 IP！

---

## 二、标准答案：`fake-ip-filter` 实用精选黄金模板（即抄即用）

我们专门为你整理了一套**兼顾简洁精准、不无脑全盘放弃 Fake-IP 效率、且涵盖绝大部分高频痛点域名**的核心排除列表：

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter-mode: blacklist # 黑名单模式：命中的返回真 IP，未命中的走 Fake-IP
  fake-ip-filter:
    # 1. 局域网与常见私有设备后缀（NAS / 打印机 / 路由器管理页）
    - "*.lan"
    - "*.local"
    - "*.localdomain"
    - "*.example"
    - "*.invalid"
    - "*.localhost"
    - "*.test"
    - "*.home.arpa"
    - "router.asus.com"
    - "*.synology.me"

    # 2. 操作系统网络连通性检测（彻底消除 Windows 小地球与手机 Wi-Fi 感叹号误报）
    - "dns.msftncsi.com"
    - "www.msftncsi.com"
    - "www.msftconnecttest.com"
    - "*.msftconnecttest.com"
    - "*.msftncsi.com"
    - "captive.apple.com"
    - "connectivitycheck.gstatic.com"
    - "detectportal.firefox.com"

    # 3. 系统时钟同步服务 (NTP) —— 避免开启代理后系统时间漂移报错
    - "time.*.com"
    - "time.*.gov"
    - "time.*.edu.cn"
    - "time.*.apple.com"
    - "ntp.*.com"
    - "*.pool.ntp.org"
    - "+.ntp.org.cn"

    # 4. 微信 / 腾讯会议 / P2P 语音及 STUN 穿透服务
    - "localhost.ptlogin2.qq.com"
    - "localhost.sec.qq.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.stun.*.*.*.*"
    - "+.srv.nintendo.net"
    - "+.stun.playstation.net"
    - "xbox.*.microsoft.com"
    - "xbox.*.*.microsoft.com"
    - "lens.l.google.com"

    # 5. 你自己公司的内网私有域名或特定需真 IP 服务（按需取消注释并改写）
    # - "+.oa.mycompany.com"
    # - "+.internal.mycompany.net"
```

### 语法小科普：看懂符号才不会抄错

- **`*.lan`<strong>：匹配单级子域名（如 `nas.lan`），</strong>不会匹配**多层级的 `a.b.lan`；
- **`+.ntp.org.cn`**：这是 Clash/Mihomo 里极其方便的增强通配符——同时匹配根域名 `ntp.org.cn` 本身**以及它下面任意层级的所有子域名**！日常往里面追加你自己的企业私有域，最稳妥推荐统一写成 `"+.yourcompany.com"` 形式。

---

## 三、在 Clash Verge Rev 里放哪才不会被“下次更新订阅”擦掉？

新手最常犯的低级失误，就是傻傻点开机场订阅的原文件把上面这段贴进去，结果第二天软件自动一更新订阅，自己辛辛苦苦调好的过滤表瞬间没了。

<strong>正确注入方法（使用 Merge 全局或单订阅扩展覆写）：</strong>

1. 打开 **Clash Verge Rev** → 左侧进入 **订阅 (Profiles)**。
2. 看到最顶部的 **全局扩展覆写配置 (Global Extend Config)**（或者右键你想重点加补丁的那张机场订阅卡选择 **编辑扩展覆写配置 / Edit Extend Config**）。
3. 只需要在编辑器里填入下面这几行简短的追加语法（注意不要照抄把整份大文件重复写一遍，因为扩展覆写支持向现有数组自动智能合并）：

```yaml
prepend-dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.home.arpa"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "captive.apple.com"
    - "+.pool.ntp.org"
    - "+.stun.*.*"
    - "+.yourcompany.com" # 换成你公司内网域名后缀
```

*(注：如果您使用的是较为老旧的版本或特定前端不支持 `prepend-dns` 关键字，也可利用 Clash Verge Rev 的“全局扩展脚本 JavaScript”一键 `config.dns['fake-ip-filter'].unshift(...)` 插入数组首位。)*

4. 保存文件后，重新切换激活一下订阅或者点一下小闪电刷新配置，紧接着**打开 Windows 命令提示符输入 `ipconfig /flushdns` 清掉旧内存里残存的那几条 `198.18.0.x` 假记录**！再次 `ping` 您的 NAS 或打开企业内部系统，就会惊喜地发现熟悉的 `192.168.x.x` / `10.x.x.x` 真实内网地址瞬间回来了。

---

## 四、进阶防坑对照表：分清 `fake-ip-filter` 与 `rules` 职责边界

| 高频内网与局域网症状 | 真正病因所在位置 | 精准对症修改配置项 |
| :--- | :--- | :--- |
| **`ping oa.company.local` 返回 `198.18.0.x`** | 域名被 Fake-IP 池劫持拦截，未能向企业内网 DNS 问询 | 加入 `fake-ip-filter`（如 `"+.yourcompany.com"`）并清 DNS 缓存 |
| **返回真内网 IP，却被代理送往香港转发报错** | DNS 虽拿回真 IP，但 `rules` 未兜住企业公网或特定直连段 | 在 `rules` 顶部前置写入 `DOMAIN-SUFFIX,yourcompany.com,DIRECT` |
| **Windows 任务栏 Wi-Fi 图标显示无互联网连接感叹号** | 微软连通性探针域名返回了假 IP 触发误判 | 在 `fake-ip-filter` 中保留 `+.msftconnecttest.com` 与 `+.msftncsi.com` |

最后再次提醒一次许多教程容易遗漏的双保险逻辑：

- **`fake-ip-filter` 只解决了“让软件拿回真实物理 IP”这一半问题**；
- 如果你公司的私有内网域名，在公司内部 DNS 解析出来的偏偏不是标准的 `192.168/10/172.16` 私有地址段（比如某些大型集团或高校分配了一块真实的教育网公网 IP 段，却仅限校内网或公司 VPN 内部访问），那么客户端在拿回真实 IP 后，依然可能会因为没命中规则而被发去海外代理绕一圈失败！
- 遇到此类状况，只需把对应的公司/校园域名前置写进 [分流规则覆写里设成 `DIRECT`](/guides/routing-rules/) 即可，让它“既返回真实内网解析 IP，又原地直通内部专线”，彻底无感顺滑办公。
