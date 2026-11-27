import type { PillarTopicDoc } from './topics-commercial';

export const TECH_TOPICS: PillarTopicDoc[] = [
  // ================= VPN =================
  {
    pillar: 'vpn',
    slug: 'recommend',
    title: 'VPN 推荐评估框架 — 协议安全、开源透明度与适用场景',
    h1: 'VPN 与网络代理工具评估框架：如何按真实场景选择合规方案',
    description: '客观解析传统商业 VPN 与现代规则代理工具（Clash/sing-box）在分流精度、抗干扰能力与设备覆盖上的适用差异。',
    primaryKeyword: 'VPN 推荐',
    answer: '选择 VPN 或代理工具的核心在于匹配实际网络环境与设备需求：标准商业 VPN（基于 WireGuard/OpenVPN）强项在全局加密、企业内网接入与严格无日志审计场景；而面向复杂分流（国内直连+海外代理）及高频 AI/流媒体切区需求的用户，采用基于 Mihomo / Xray / sing-box 内核的规则代理工具通常具备更高的灵活性与连接效率。',
    conditions: ['请严格遵守所在地区法律法规及目标网络服务条款使用加密连接工具。'],
    sections: [
      {
        heading: '评估工具可靠性的四个核心维度',
        body: ['无论选择哪种形态的加密隧道，均应核对以下指标：'],
        bullets: [
          '协议栈现代化程度：优先支持 WireGuard、VLESS-Reality 或 TLS 1.3 等现代加密协议。',
          '客户端开源可审计性：桌面与移动端客户端建议优先选用开源社区可验证版本。',
          '分流颗粒度：是否支持国内直连分流以免影响微信、网银及本地政务网站速度。',
        ],
      },
    ],
    faq: [{ q: 'VPN 和机场代理客户端是一回事吗？', a: '不是。传统 VPN 工作在操作系统三层虚拟网卡全局接管，而代理客户端（如 Clash/v2rayN）主要工作在应用层或结合 TUN 做精准规则分流。详见「VPN 与代理服务区别」专篇。' }],
    related: [
      { title: 'VPN 与代理服务区别', href: '/vpn/vpn-vs-proxy/', tag: '概念' },
      { title: 'VPN 安全与隐私知识', href: '/vpn/security-privacy/', tag: '安全' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'free-vpn',
    title: '免费 VPN 风险分析 — 带宽限速、数据收集与恶意广告隐患',
    h1: '免费 VPN 能用吗？拆解免费服务背后的隐私变现与连接稳定性真相',
    description: '客观剖析所谓「永久免费无限流量 VPN」的真实运营成本结构，提醒防范流量劫持、设备充当出口节点与账号风险。',
    primaryKeyword: '免费 VPN',
    answer: '跨境服务器租用、国际带宽与维护均需持续真金白银投入。真正安全无恶意套路的免费方案仅限于**正规开源工具自带有限度公益节点、知名大厂提供的小流量免费版（如每月限 2–10GB）或自建合规服务器**；而市场上来历不明、宣称「永久免费不限速」的陌生 App，往往通过广告弹窗、出售浏览记录甚至将您的设备变成住宅代理肉鸡来盈利，隐私与账号安全风险极高。',
    conditions: ['绝对不要在来历不明的免费 VPN 下登录网上银行、主力支付或工作核心邮箱。'],
    sections: [
      {
        heading: '免费 VPN 常见三大技术与安全痛点',
        body: ['理解免费服务的天然限制：'],
        bullets: [
          '极度拥塞与频发断线：成千上万用户挤在寥寥几台超低配服务器上，晚高峰几乎不可用。',
          '出口 IP 被彻底拉黑：所有 AI 与流媒体平台均对免费公共出口 IP 实施严格拦截。',
          '权限过度索取：部分非正规免费安卓 VPN 索要通讯录、读取已安装应用列表等与联网无关的权限。',
        ],
      },
    ],
    faq: [{ q: '预算实在非常有限，有什么比野鸡免费 VPN 更安全的选择？', a: '建议选择开源正规客户端（Clash Verge Rev / v2rayNG / Hiddify）配合低门槛合规月付入门套餐（如 ¥5–¥8/月级别），既透明可控又避免恶意软件风险。' }],
    related: [
      { title: '便宜机场与低门槛方案', href: '/pricing/cheap/', tag: '对比' },
      { title: '第三方客户端安全指南', href: '/risks/third-party-client-security/', tag: '安全' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'mobile',
    title: '手机 VPN 与移动端代理使用指南 — 保活、耗电与切网优化',
    h1: '手机 VPN 使用与排障指南：降低耗电、防止熄屏断网与蜂窝切换假死',
    description: '全面解决手机端开启 VPN/代理后耗电快、锁屏断流以及从 Wi-Fi 走到 5G 时网页转圈的问题。',
    primaryKeyword: '手机 VPN',
    answer: '手机端运行 VPN/代理软件的核心优化点在于三处：关闭系统过度省电冻结以保持心跳、使用 Rule 规则分流（避免国内视频图片也经隧道中转造成无谓耗电与流量浪费），以及关闭冗余的本地 IPv6 探测减少网络切换时的路由重建耗时。',
    conditions: ['移动系统同一时间只允许激活一个系统级 VPN 通道。'],
    sections: [
      {
        heading: '移动端省电与稳定兼顾技巧',
        body: ['Android 与 iOS 通用实操原则：'],
        bullets: [
          '尽量用 `Rule`（规则）模式而非 `Global`（全局）模式，本地 App 流量直接走本地网卡不经过加解密计算，省电幅度显著。',
          '切勿同时装多个代理工具开启「按需连接」抢占系统 VPN 接口。',
        ],
      },
    ],
    faq: [{ q: '手机挂着 VPN 状态栏一直显示钥匙或 VPN 图标会费很多电吗？', a: '只要开启了规则分流且没有频繁执行全节点测速，待机时几乎不产生额外加密运算，增加的耗电通常仅占全天总耗电的 2%–5% 左右。' }],
    related: [
      { title: 'Android 网络故障专篇', href: '/troubleshooting/android-network/', tag: '安卓' },
      { title: 'iOS 网络故障专篇', href: '/troubleshooting/ios-network/', tag: 'iOS' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'android',
    title: '安卓 VPN 配置与排障 — VpnService、分应用代理与原生权限',
    h1: '安卓 VPN 技术解析：VpnService 接口、分应用代理与避坑提醒',
    description: '深度解析 Android 端代理软件如何借助 VpnService 接管流量，以及分应用代理设置、国产系统保活和正版下载渠道。',
    primaryKeyword: '安卓 VPN',
    answer: 'Android 端所有免 Root 代理软件（如 v2rayNG、FlClash、Hiddify、Karing、Clash Meta）均依赖系统 `VpnService` 虚拟网卡接口实现流量接管。最实用的高级功能是「分应用代理（Per-App Proxy）」——您可以明确指定只让指定浏览器与海外应用走代理，或绕过微信、淘宝与网银等国内常用软件，兼顾高速与零干扰。',
    conditions: ['Android 手机不可同时打开两个基于 VpnService 的软件（如手机自带海外 VPN 与 v2rayNG 同时开）。'],
    sections: [
      {
        heading: '安卓分应用代理与保活要点',
        body: ['提升安卓日常体验的两大设置：'],
        bullets: [
          '使用「绕过模式（Bypass）」把国内高频影音、金融、地图 App 勾选绕过，避免任何分流规则失误。',
          '在手机管家/电池设置里把客户端设为「允许后台高耗电 / 不优化」。',
        ],
      },
    ],
    faq: [{ q: '安卓手机怎么实现「热点共享给电脑/Switch 也能用代理」？', a: '免 Root 手机开热点默认无法直接穿透 VpnService 共享给下级设备；需要下级设备在连接手机 Wi-Fi 后手动填入手机端客户端开启「允许局域网连接」对应的内网 IP 与代理端口。' }],
    related: [
      { title: 'Android 客户端推荐合集', href: '/clients/android/', tag: '客户端' },
      { title: 'Android 网络故障修复', href: '/troubleshooting/android-network/', tag: '故障' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'windows',
    title: 'Windows VPN 与桌面代理指南 — 系统代理、TUN 与防火墙交互',
    h1: 'Windows 电脑 VPN 与代理架构指南：系统代理 vs Wintun 虚拟网卡',
    description: '全面理清 Windows 环境下浏览器系统代理、UWP 应用隔离、终端命令行环境变量与 TUN 模式驱动的关系。',
    primaryKeyword: 'Windows VPN',
    answer: '在 Windows 10/11 上使用网络连接工具存在两条技术路径：① **系统代理（System Proxy）**，仅在注册表写入 `127.0.0.1:7897`，对浏览器友好但无法接管命令行、游戏与部分微软商店 UWP 应用；② **TUN 虚拟网卡模式**（依赖 `wintun.dll` 与服务模式权限），在网卡层直接接管全部系统流量。普通办公浏览推荐系统代理，全终端/开发需求推荐开启服务模式下的 TUN。',
    conditions: ['开启公司内网 VPN（如 EasyConnect/AnyConnect）时请关闭 TUN 模式防止路由表冲突。'],
    sections: [
      {
        heading: 'Windows 双模式选型建议',
        body: ['根据日常工具决定开启哪一项：'],
        bullets: [
          '仅使用 Chrome / Edge 查资料与看视频：开启「系统代理」即可，稳定省心且不干扰内网环境。',
          '需要 Git、Docker、Python pip、Terminal 或部分桌面客户端全走规则：启用「服务模式 + TUN 模式」。',
        ],
      },
    ],
    faq: [{ q: 'Windows 退出 VPN 或代理后网页打不开了怎么最快恢复？', a: '打开 Windows 设置 → 网络和 Internet → 代理，关闭「使用代理服务器」即可秒恢复；若仍异常，执行 `netsh winsock reset` 后重启电脑。' }],
    related: [
      { title: 'Windows 客户端推荐合集', href: '/clients/windows/', tag: '客户端' },
      { title: 'TUN 模式启动失败修复', href: '/troubleshooting/tun-mode-failed/', tag: 'TUN' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'macos',
    title: 'macOS VPN 与苹果电脑代理指南 — Network Extension 与终端代理',
    h1: 'macOS VPN 与代理配置指南：芯片架构、增强模式与开发终端环境变量',
    description: '专为 Mac 用户编写的网络工具配置与排障手册，涵盖 Apple Silicon/Intel 区别、Surge/Clash Verge Rev 增强模式及 Terminal 代理设置。',
    primaryKeyword: 'macOS VPN',
    answer: 'macOS 环境使用 VPN 或代理客户端时需注意三点：下载安装包严格匹配 `arm64`（M1–M4）或 `x86_64`（Intel）；开启 TUN/增强模式时需前往「系统设置 → 隐私与安全性」批准 Network Extension 网络扩展；开发人员如不开 TUN，只需在客户端点击「复制终端代理命令（`export https_proxy=...`）」粘贴进 zsh 即可让终端顺畅走代理。',
    conditions: ['不要把不同客户端的增强模式同时打开，避免 `utun` 路由循环。'],
    sections: [
      {
        heading: 'macOS 开发与日常高效技巧',
        body: ['充分发挥 Mac 网络栈性能：'],
        bullets: [
          '在 Clash Verge Rev / FlClash / Surge Mac 中开启增强模式后，Homebrew、curl、Docker 与 iOS 模拟器均可自动走规则分流。',
          '异常退出软件导致 Safari 断网时，进入「系统设置 → Wi-Fi 详情 → 代理」手动取消勾选 HTTP/HTTPS/SOCKS 代理。',
        ],
      },
    ],
    faq: [{ q: '为什么 Mac 上命令行 `ping google.com` 依然超时，但浏览器打开飞快？', a: '因为传统的系统代理只支持 HTTP/SOCKS 应用层转发，不支持 ICMP Ping；即使开了 TUN 模式，部分客户端默认接管 TCP/UDP 而放行或 Fake-IP 处理 ICMP，因此不能用 `ping` 命令结果来判断代理是否连通，应使用 `curl -I https://www.google.com` 验证。' }],
    related: [
      { title: 'macOS 客户端合集', href: '/clients/macos/', tag: '客户端' },
      { title: 'macOS 网络故障专篇', href: '/troubleshooting/macos-network/', tag: '故障' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'reviews',
    title: 'VPN 与代理软件评测维度 — 透明度、加密套件与稳定性标准',
    h1: '如何客观评测一款 VPN 或代理客户端软件？五大工程指标',
    description: '建立独立于商业宣传的软件评测标尺：代码开源状态、内核维护频率、DNS 防泄漏机制、资源占用与崩溃率。',
    primaryKeyword: 'VPN 软件评测',
    answer: '评测一款网络代理软件或 VPN 客户端的优劣，重点不在 UI 动画多炫酷，而在五大硬指标：**① 仓库是否开源且持续维护；② 核心加密协议是否最新（如支持 TLS 1.3 / Reality / WireGuard）；③ TUN 模式下 DNS 是否真正防泄漏；④ 长时间高吞吐下的内存占用是否稳定不溢出；⑤ 报错日志是否清晰可读**。',
    conditions: ['闭源且拒绝说明网络底层实现的免费小众客户端不宜用于处理敏感数据。'],
    sections: [
      {
        heading: '主流开源客户端横向定位简表',
        body: ['按使用侧重快速分辨：'],
        bullets: [
          '极客规则与排障全能：Clash Verge Rev、Surge、Stash。',
          '多核心与单节点调试：v2rayN（桌面）、v2rayNG（安卓）。',
          '多订阅整合与跨平台轻量：FlClash、Hiddify、Karing。',
        ],
      },
    ],
    faq: [{ q: '同一机场订阅用不同客户端速度会有差别吗？', a: '正常情况下同一台电脑跑同一协议节点速度相近；但如果客户端内核版本较旧不支持最新协议或加密指令集（AES-NI/ChaCha20），或分流 DNS 配置不佳，就会产生明显的体感延迟差异。' }],
    related: [
      { title: '全部客户端实体数据库', href: '/clients/', tag: '实体库' },
      { title: '客户端兼容性查询工具', href: '/tools/client-compatibility/', tag: '工具' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'vpn-vs-proxy',
    title: 'VPN 与代理服务区别 — 三层虚拟网卡隧道 vs 应用层规则分流',
    h1: '彻底分清 VPN 与代理（Proxy / 机场）的技术本质区别',
    description: '从 OSI 网络模型解析传统 VPN 与 Shadowsocks/VMess/VLESS 代理的区别：为什么分流速度、兼容性和用途完全不同。',
    primaryKeyword: 'VPN 与代理服务区别',
    answer: '传统 VPN（如 OpenVPN、WireGuard、IPSec）工作在**网络层（第 3 层）**，会建立全盘接管的虚拟网卡，默认把所有进出流量一股脑打包送往远程服务器；而基于 VLESS/VMess/Shadowsocks/Trojan 的代理工具工作在**传输/应用层**（搭配 TUN 也可模拟三层接管），核心优势在于内建强大的**国内直连/海外分流引擎**与更灵活的伪装抗干扰特性。',
    conditions: ['企业内网办公通常必须使用公司指定的标准 VPN（IPSec/SSL VPN），不能用普通代理替代。'],
    sections: [
      {
        heading: '核心技术维度对比',
        body: ['直观对比两者的工程特性：'],
        bullets: [
          '分流速度：规则代理让国内电商/视频直接走本地宽带不绕路，综合网速体验远好于无分流的全局 VPN。',
          '抗封锁与传输特征：现代代理协议支持 TLS 伪装（如 Reality），在复杂网络环境下连通率明显优于特征明显的传统 OpenVPN。',
          '全应用兼容性：传统 VPN 天然接管全部软件和游戏；传统代理需开启 TUN 模式才能接管不走系统代理的应用程序。',
        ],
      },
    ],
    table: {
      headers: ['对比维度', '传统商业/企业 VPN', '现代规则代理（机场+客户端）'],
      rows: [
        ['典型协议', 'WireGuard / OpenVPN / IPSec', 'VLESS / Trojan / Shadowsocks / Hysteria 2'],
        ['工作层级', '网络层 (L3) 全流量虚拟网卡', '会话/应用层代理（可选 TUN 接管 L3）'],
        ['国内网站分流', '多数全局绕远路（除非手动配路由表）', '原生支持 GEOIP / RuleSet 毫秒级智能分流'],
        ['AI 与流媒体切区', '通常整机固定单一国家出口', '支持按域名策略组自动分流不同国家节点'],
      ],
    },
    faq: [{ q: '开了 Clash 的 TUN 模式是不是就变成 VPN 了？', a: '从效果上看，开启 TUN 模式后的代理客户端确实像 VPN 一样接管了整台设备的三层数据包，但它依然会在内核态按照您设置的 YAML 规则把国内流量直接放行直连，兼顾了全局接管与精准分流。' }],
    related: [
      { title: 'TUN 模式知识详解', href: '/guides/tun-mode/', tag: 'TUN' },
      { title: '分流规则原理科普', href: '/guides/routing-rules/', tag: '分流' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'game-accelerator',
    title: '游戏加速器原理与代理区别 — UDP 转发、NAT 类型与路由优化',
    h1: '游戏加速器与机场代理有什么区别？UDP 丢包、NAT 类型与延迟优化',
    description: '解释为什么普通看视频很快的机场拿去打外服联机游戏可能掉线或严格 NAT，以及如何查看测速图里的 FullCone UDP 指标。',
    primaryKeyword: '游戏加速器',
    answer: '网页与流媒体代理看重「高吞吐带宽与 TCP 连通」，允许几百毫秒缓冲；而网游联机极度依赖**「超低抖动（Jitter）、零丢包率、原生 UDP 转发与 FullCone (NAT1) 类型」**。普通代理如果节点不支持 UDP 或仅是 RestrictedCone/Symmetric NAT，联机游戏就会出现无法匹配、语音断开或严重瞬移。',
    conditions: ['专业游戏联机建议优先使用专为游戏路由优化的合规游戏加速器；仅部分支持 FullCone UDP 的专线机场可兼顾轻度联机。'],
    sections: [
      {
        heading: '测速图里的 UDP 类型怎么看？',
        body: ['参考本站实测图片底部或右侧的 `UDP类型` 字段：'],
        bullets: [
          'FullCone（完全圆锥型 / NAT1）：对 P2P 联机、语音通话与主机游戏最友好。',
          'PortRestrictedCone / RestrictedCone：限制性较强，部分 P2P 房主匹配可能受阻。',
          'Unknown：通常代表节点未开启 UDP 转发或测试探测失败，此类节点打游戏必定报错。',
        ],
      },
    ],
    faq: [{ q: '怎么让主机游戏或 Steam 走专线节点？', a: '需在支持游戏转发的软路由（如 OpenClash + 游戏规则集）中开启 UDP 转发并选择标明支持 FullCone UDP 的低抖动近邻节点（如香港/日本），或直接采用专用合规加速器。' }],
    related: [
      { title: '网络抖动 (Jitter) 科普', href: '/network/jitter/', tag: '指标' },
      { title: '节点丢包率解析', href: '/network/packet-loss/', tag: '丢包' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'connection-issues',
    title: 'VPN 连接故障排查 — 握手超时、驱动冲突与端口阻断',
    h1: 'VPN 连接故障系统排查：驱动异常、协议被阻与路由冲突修复',
    description: '无论传统 VPN 还是开启 TUN 的代理工具连不上、连上无网或频繁断开，按网卡驱动、认证时钟与防火墙放行顺序解决。',
    primaryKeyword: 'VPN 连接故障',
    answer: 'VPN 连接故障的排查重心在于「虚拟网卡是否成功创建」「认证凭据/系统时间是否一致」以及「UDP/TCP 握手端口是否被本地网络放行」。依次清理多余残留 VPN 配置、核对系统时间与防火墙规则，可解决 90% 以上的连接卡死问题。',
    conditions: ['不要在手机或电脑同时激活两款以上 VPN 客户端。'],
    sections: [
      {
        heading: '常见 VPN 故障四步排除法',
        body: ['逐一验证：'],
        bullets: [
          '检查虚拟网卡驱动：Windows 设备管理器网络适配器中是否出现 Wintun / WireGuard / TAP 警告黄标。',
          '核对握手协议：如在校园网/公司网络下 WireGuard UDP 端口被屏蔽，需切回基于 TCP 443 端口的加密隧道。',
          '清除旧配置残留：在系统 VPN 列表里删除废弃条目后重新授权连接。',
        ],
      },
    ],
    faq: [{ q: 'VPN 连上了显示已连接，但任何内网外网都打不开？', a: '这是典型的路由表冲突或未下发有效 DNS，检查本机网关设置与客户端 DNS 模块是否正常工作。' }],
    related: [
      { title: 'TUN 模式启动失败修复', href: '/troubleshooting/tun-mode-failed/', tag: 'TUN' },
      { title: '交互式故障诊断中心', href: '/diagnose/', tag: '诊断' },
    ],
  },
  {
    pillar: 'vpn',
    slug: 'security-privacy',
    title: 'VPN 安全与隐私知识 — 日志边界、DNS 泄漏与 IPv6 逃逸防护',
    h1: '加密连接安全与隐私防护：防 DNS 泄漏、IPv6 逃逸与客户端审计',
    description: '全面梳理保护网络隐私的关键技术点：如何防止 DNS 查询暴露给本地运营商、IPv6 直连逃逸以及挑选开源客户端。',
    primaryKeyword: 'VPN 安全与隐私',
    answer: '保障加密连接下的网络隐私不仅靠服务商承诺「无日志」，更取决于本地客户端配置是否严密。重点防范两大技术泄漏点：**DNS 泄漏**（域名解析没走加密隧道）与 **IPv6 逃逸**（部分站点通过本地直连 IPv6 绕过代理规则暴露真实地址），同时坚持使用源码公开的正版客户端。',
    conditions: ['任何加密工具均不能替代日常账户安全意识（如避免重复密码与点击钓鱼链接）。'],
    sections: [
      {
        heading: '强化本地隐私边界的三项设置',
        body: ['建议在日常客户端配置中默认开启：'],
        bullets: [
          '启用桌面端 TUN 模式 + Fake-IP 或加密 DoH 接管所有域名解析，防止浏览器直连本地 ISP DNS。',
          '在不支持纯洁 IPv6 出口的代理配置中禁用 IPv6（`ipv6: false`），杜绝双栈回退泄漏。',
          '定期检查订阅链接私密性，不向非信任转换站提交个人订阅。',
        ],
      },
    ],
    faq: [{ q: '打开浏览器无痕模式能防止 DNS 泄漏吗？', a: '不能。浏览器无痕模式只保证不在本地硬盘留存历史记录和 Cookie，底层的 DNS 解析和网络请求依然遵循系统与代理设置。' }],
    related: [
      { title: 'DNS 泄漏知识与防护', href: '/troubleshooting/dns-leak/', tag: 'DNS' },
      { title: 'IPv6 连接异常修复', href: '/troubleshooting/ipv6-issues/', tag: 'IPv6' },
    ],
  },

  // ================= SERVICES (AI & STREAMING) =================
  {
    pillar: 'services',
    slug: 'chatgpt',
    title: 'ChatGPT 机场与线路需求 — IP 风控、地区限制与节点切换策略',
    h1: 'ChatGPT 访问故障与线路需求：为什么香港节点经常报错以及如何稳定使用',
    description: '结合实测截图解析 ChatGPT（OpenAI）对香港 IP 限制（仅 APP）、机房 IP 风控（1020 / Something went wrong）与分流策略。',
    primaryKeyword: 'ChatGPT 机场',
    answer: 'OpenAI 明确不在香港及中国大陆地区提供网页版直接服务（2026-08-19 光速云 MiaoKo 实测截图亦直接显示香港节点仅标注 `仅APP(HK)`）。因此使用 ChatGPT 时**切勿选用香港节点**，应通过分流规则将 `openai.com`、`chatgpt.com` 与 `oaistatic.com` 固定指向**新加坡、日本、台湾或美国**等受支持地区节点。',
    conditions: ['平台支持地区、账号风控等级与订阅条款以 OpenAI 官方最新政策为准，本站不保证任何机场全部节点永久免验证使用。'],
    sections: [
      {
        heading: '基于实测数据的 ChatGPT 节点选择规律',
        body: ['结合本站实测图集得出的实战经验：'],
        bullets: [
          '香港节点：网页版通常直接提示区域不可用（实测多为仅 APP 或受限），务必避开。',
          '新加坡 / 日本 / 美国：在多数专线机场（如光速云、暮光加速、灵动云历史实测）中解锁率明显更高。',
          '固定单节点原则：不要对 OpenAI 策略组开启自动负载均衡（Load-Balance），否则同一会话频繁换出口 IP 极易触发人机验证或风控退出。',
        ],
      },
    ],
    faq: [{ q: '用光速云上 ChatGPT 该选哪个节点？', a: '参考光速云 2026-08-19 MiaoKo 实测截图，香港专线节点显示仅 APP(HK)，而新加坡（SG）、日本（JP）与美国（US）节点均显示绿底解锁 OpenAI，建议在 Clash 策略组里固定选择新加坡或日本节点。' }],
    related: [
      { title: 'ChatGPT 网络错误排查', href: '/services/chatgpt-network-error/', tag: '排障' },
      { title: '光速云 AI 实测矩阵', href: '/brands/guangsuyun/', tag: '实测' },
    ],
  },
  {
    pillar: 'services',
    slug: 'claude',
    title: 'Claude 机场与账号风控机制 — IP 纯净度与地区要求说明',
    h1: 'Claude 访问异常与网络要求：高风控门槛下的节点选择注意事项',
    description: 'Anthropic Claude 对出口 IP 纯净度与地区一致性要求极为严格，详解如何防止切节点导致账号封禁或区域限制。',
    primaryKeyword: 'Claude 机场',
    answer: '相比其他 AI 平台，Anthropic（Claude）对代理出口 IP 的风险评分（Fraud Score）和地区一致性审查更为苛刻。若使用过于拥挤的共享低价 IP、频繁切换不同国家出口登录同一账号，或出口位于不受支持的地区（含香港），极易遇到访问拦截或账号停用。建议绑定干净的美国、日本或新加坡原生/低风险节点并长期保持地区固定。',
    conditions: ['账号注册地、手机号验证与付费方式同样受 Anthropic 服务条款约束，网络节点只是必要条件之一。'],
    sections: [
      {
        heading: '使用 Claude 必须遵守的三条网络纪律',
        body: ['降低误伤概率：'],
        bullets: [
          '避免使用自动测速自动切换（url-test）作为 Claude 分流策略，建议手动锁定单个稳妥的美国或日本节点。',
          '关闭代理链路上的 IPv6（很多机场 IPv6 段风控评分极高）。',
          '在品牌档案中，留意标注「视节点而定」（如二猫云、隐形人、SOGO云）与明确强调 AI 场景（如光速云、速界）的实际差异，先月付验证再重度使用。',
        ],
      },
    ],
    faq: [{ q: '为什么网页端打开 claude.ai 直接转圈或跳 Cloudflare 拦截？', a: '通常是因为当前选中节点的出口 IP 已被大量自动化爬虫滥用而被 Cloudflare 临时限制，切换同地区其他编号节点或换美国/日本低拥挤节点往往即可恢复。' }],
    related: [
      { title: 'Claude 访问异常专项排查', href: '/services/claude-access-error/', tag: '排障' },
      { title: '原生 IP 知识解析', href: '/network/native-ip/', tag: 'IP 原理' },
    ],
  },
  {
    pillar: 'services',
    slug: 'gemini',
    title: 'Gemini 机场与地区可用性 — 港澳限制、实测分化与解决思路',
    h1: 'Google Gemini 网络可用性解析：为什么不同机场节点差异巨大？',
    description: '结合 2026-08-19 真实 MiaoKo 实测数据，分析 Gemini 对香港、日本、美国及新加坡节点的不同解锁反馈与账号地区影响。',
    primaryKeyword: 'Gemini 机场',
    answer: 'Gemini 在代理环境下的可用率明显低于 ChatGPT——不仅香港节点默认不支持，连部分日本或美国机房 IP 也会在实测中返回「失败」（例如光速云 2026-08-19 MiaoKo 实测截图显示香港/日本/美国批次多数 Gemini 失败，而新加坡、马来西亚与土耳其节点成功解锁）。同时 Google 账号本身的归属地设置也会影响访问资格。',
    conditions: ['部分品牌在资料中对 Gemini 统一标注「视节点而定」，购买前应结合节点级实测与账号自身地区综合评估。'],
    sections: [
      {
        heading: 'Gemini 节点与账号双维度检查',
        body: ['确保同时满足以下两方面条件：'],
        bullets: [
          '出口 IP 地区：优先测试新加坡（SG）、马来西亚、台湾（部分）或未受限的美国节点，避开港澳节点。',
          'Google 账号自身地区：若您的 Google 账号关联地区曾被判定为中国大陆或香港，即便换了新加坡节点也可能报错，需核对 Google 服务条款关联地区设置。',
        ],
      },
    ],
    faq: [{ q: '为什么同一家机场，我朋友新加坡节点能用 Gemini，我连日本节点却显示地区不支持？', a: '不同地区落地机房的 IP 段归属与 Google 封禁状态不同。请把策略组里的 `gemini.google.com` 与 `generativelanguage.googleapis.com` 手动切换至实际测试通过的新加坡或特定美区节点。' }],
    related: [
      { title: 'Gemini Something went wrong 修复', href: '/services/gemini-something-went-wrong/', tag: '报错' },
      { title: '光速云 MiaoKo 实测拆解', href: '/brands/guangsuyun/', tag: '证据' },
    ],
  },
  {
    pillar: 'services',
    slug: 'ai-requirements',
    title: 'AI 工具网络需求解析 — TLS 指纹、IP 声誉与分流精细度',
    h1: 'AI 生产力工具对代理网络有哪些硬性技术要求？',
    description: '深度解析现代 AI Web 应用与 API 对网络连接的四大敏感指标：IP 风险值（IPrisk）、WebSocket/SSE 长连接稳定性、DNS 一致性与防跳区。',
    primaryKeyword: 'AI 工具网络需求',
    answer: '与普通网页浏览或流媒体看视频不同，AI 工具（ChatGPT、Claude、Gemini、Cursor 等）对网络提出了四项更高要求：① **低风险出口 IP（IPrisk Low）**；② **支持长周期流式输出（SSE/WebSocket 不中断）**；③ **单会话期间出口 IP 固定不跳变**；④ **禁用污染或不一致的 IPv6 出口**。',
    conditions: ['即便是高质量专线机场，如果客户端分流规则把静态资源域名和 API 域名分给了两个不同国家的节点，依然会触发安全异常。'],
    sections: [
      {
        heading: '看懂 MiaoKo 测试里的 IPType 与 IPrisk 字段',
        body: ['以光速云 08-19 实测截图左侧两列为例：'],
        bullets: [
          'IPType（商宽/机房IP vs 家宽/住宅IP）：机房 IP 带宽极大但更易受 AI 网站集体限流；低风险商宽或原生 IP 表现更稳。',
          'IPrisk（如 LOW(1) / LOW(9) vs MEDIUM(30)）：风险数值越低，触发 Cloudflare 人机验证和 AI 拒访的概率越小。',
        ],
      },
    ],
    faq: [{ q: '在 IDE（如 Cursor / VS Code Copilot）里调用 AI 经常断流超时怎么办？', a: '开发工具默认不读取浏览器代理插件，请务必开启客户端的「TUN 模式」或在 IDE 设置中配置 HTTP Proxy 为客户端混合端口（如 `http://127.0.0.1:7897`）。' }],
    related: [
      { title: 'AI 服务连接失败排查', href: '/services/ai-connection-failed/', tag: '排查' },
      { title: 'TUN 模式知识指南', href: '/guides/tun-mode/', tag: '教程' },
    ],
  },
  {
    pillar: 'services',
    slug: 'ai-connection-failed',
    title: 'AI 服务连接失败排查 — 分流遗漏、DNS 污染与 SSE 中断',
    h1: 'AI 服务连接失败通用排查：客户端分流、DoH 与长连接断开修复',
    description: '其他海外网站都能正常访问，唯独 AI 工具白屏、无法发送消息或连接失败？逐层排查分流规则遗漏、Quic/HTTP3 冲突与浏览器缓存。',
    primaryKeyword: 'AI 服务连接失败',
    answer: '当常规海外网站畅通而 AI 网页/客户端无法连接时，按以下顺序排查最有效：① 将运行模式临时切为全局或核对 AI 域名规则集是否更新；② 检查浏览器开启的 QUIC / HTTP3 是否与部分节点冲突；③ 清理对应站点的 Cookie 并确认本地时间准确无误；④ 切换至确定支持该 AI 地区的低风险节点。',
    conditions: ['勿在多个标签页同时用不同节点高频并发请求同一 AI 账号。'],
    sections: [
      {
        heading: '四步快速定位 AI 连接卡死',
        body: ['对照客户端日志与浏览器 F12 面板操作：'],
        bullets: [
          '检查分流规则：OpenAI/Claude/Gemini 往往涉及认证域（如 `auth0.com`、`accounts.google.com`）与 CDN 资源域，规则不全会导致一半直连一半代理而握手失败。',
          '清理浏览器本地存储：切换有效节点后先按 `Ctrl+Shift+R` 强制刷新或用无痕窗口登录验证。',
          '客户端日志检查：若看到 `timeout` 或 `EOF`，切换非拥挤线路或关闭客户端里的 Mux。',
        ],
      },
    ],
    faq: [{ q: '手机 App 端能连上 AI，电脑网页版却一直报错怎么办？', a: '重点检查电脑端浏览器插件端口、系统代理以及是否开了系统级广告拦截插件（部分广告拦截插件会误杀 AI 页面的遥测/SSE 接口）。' }],
    related: [
      { title: 'ChatGPT 网络错误专篇', href: '/services/chatgpt-network-error/', tag: 'ChatGPT' },
      { title: 'Gemini 报错排查', href: '/services/gemini-something-went-wrong/', tag: 'Gemini' },
    ],
  },
  {
    pillar: 'services',
    slug: 'chatgpt-network-error',
    title: 'ChatGPT 网络错误排查 — Something went wrong / 1020 / 流式中断',
    h1: 'ChatGPT Network Error / 1020 / 流式回复中断：完整原因与解决',
    description: '修复 ChatGPT 网页提示 Something went wrong、Error 1020、Network error 或长回复写到一半突然卡住的问题。',
    primaryKeyword: 'ChatGPT 网络错误',
    answer: 'ChatGPT 出现 `Network error` 或回复写到一半断流，主要源自两个方面：一是单条 SSE 流式连接在节点发生抖动丢包或超过 60 秒超时限制被中断；二是当前节点出口 IP 触发了 Cloudflare 1020 防护。解决办法是切换新加坡/日本/美国低延迟节点、关闭本地自动切节点组、并确保客户端规则将 `chatgpt.com` 与认证域名绑定在同一节点。',
    conditions: ['若使用 Clash 策略组，切勿把 ChatGPT 放在 `url-test` 自动测速切线组里，应改用手动 `select` 固定节点。'],
    sections: [
      {
        heading: '三类典型 ChatGPT 报错对应处置',
        body: ['按界面文字精准处理：'],
        bullets: [
          'Access Denied / Error 1020：当前出口 IP 在 Cloudflare 拦截名单或使用了香港地区节点 → 切换新加坡/美国其他编号节点 + 无痕窗测试。',
          'Network error（长代码/长文回复写到一半报错）：连接发生抖动断开或浏览器插件干扰 → 换更稳的专线节点，或先让模型分段输出。',
          'Unable to load history：认证域或本地缓存异常 → 清理 `chatgpt.com` Cookie 重新登录。',
        ],
      },
    ],
    faq: [{ q: '开了新加坡节点还是提示区域不支持怎么办？', a: '可能是浏览器残留了上一次用香港节点时写入的地域 Cookie 或浏览器缓存了旧 DNS，请关闭标签页、清除站点 Cookie、刷新客户端 DNS 后在无痕窗口重试。' }],
    related: [
      { title: 'ChatGPT 机场与线路需求', href: '/services/chatgpt/', tag: 'ChatGPT' },
      { title: 'DNS 解析失败排查', href: '/troubleshooting/dns-error/', tag: 'DNS' },
    ],
  },
  {
    pillar: 'services',
    slug: 'claude-access-error',
    title: 'Claude 访问异常排查 — 地区不支持、Cloudflare 拦截与会话断开',
    h1: 'Claude 访问异常解决：地区限制弹窗、验证循环与连接断开处理',
    description: '针对 Claude 提示 App unavailable in your region、无限转圈验证或被踢回登录页的网络层排查步骤。',
    primaryKeyword: 'Claude 访问异常',
    answer: 'Claude 页面报错绝大多数是出口 IP 地区不受支持（如误用了香港节点或台湾部分被错判地区节点），或该节点共享用户太多触发 Cloudflare 质询循环。解决方法是将 Claude 相关域名全部锁死在单一支持的美国/日本/新加坡纯净节点上，并关闭客户端 IPv6 防止副栈暴露。',
    conditions: ['切勿短时间内频繁切换十几个国家节点反复登录同一个 Claude 账号。'],
    sections: [
      {
        heading: '安全排查 Claude 异常三步法',
        body: ['避免触发多余风控：'],
        bullets: [
          '确认出口节点位于美国、日本、新加坡或欧洲受支持地区（绝对避开香港）。',
          '检查是否开启了「增强广告拦截/脚本重写」破坏了页面人机校验脚本加载。',
          '使用支持稳定美/日/新节点且风控评价较好的服务商。',
        ],
      },
    ],
    faq: [{ q: 'Claude 提示地区不支持，换了美国节点还是显示怎么办？', a: '浏览器缓存在本地 LocalStorage 里的区域标记尚未过期，先退出或清除 `claude.ai` 站点全部浏览器数据再刷新即可。' }],
    related: [
      { title: 'Claude 机场与风控机制', href: '/services/claude/', tag: 'Claude' },
      { title: 'AI 工具网络需求解析', href: '/services/ai-requirements/', tag: '需求' },
    ],
  },
  {
    pillar: 'services',
    slug: 'gemini-something-went-wrong',
    title: 'Gemini Something went wrong 排查 — 地区限制与节点实测对比',
    h1: 'Gemini 报错「Something went wrong」或地区不可用怎么解决？',
    description: '详解打开 Gemini 提示 Something went wrong 或 Gemini is not currently supported in your country 的节点地区与 Google 账号关联排查。',
    primaryKeyword: 'Gemini Something went wrong',
    answer: 'Gemini 出现 `Something went wrong` 常见有两个独立原因：① **网络出口 IP 被判为香港或高风险机房段**（光速云 2026-08-19 实测中香港、部分日美节点均返回失败，而新加坡节点解锁）；② **当前登录的 Google 账号关联地区处于受限区域**。需同时排查「节点归属地」与「Google 账号地区」。',
    conditions: ['遵守 Google 服务条款与地区适用范围。'],
    sections: [
      {
        heading: '排查 Gemini 报错的正确顺序',
        body: ['不要盲目反复刷新报错页：'],
        bullets: [
          '先切到新加坡或测试通过的美/欧节点（如实测显示新加坡节点解锁率通常明显高于香港）。',
          '在无痕模式登录目标 Google 账号测试，如果无痕模式换新加坡节点依然提示地区受限，需核查 Google 账号本身的关联国家/地区条款（可在 Google 政策页查询当前账号归属）。',
          '确保 Clash/Mihomo 规则中将 `gemini.google.com`、`aistudio.google.com` 与 `*.googleapis.com` 统一指向同一个支持节点。',
        ],
      },
    ],
    faq: [{ q: 'Google 搜索都能打开，为什么单单 Gemini 报错？', a: '因为 Google 搜索在香港和全球大多数 IP 下都开放，但 Gemini 作为 AI 产品有独立的地区准入列表与严苛的风控 IP 黑名单，两个服务的准入策略并不一致。' }],
    related: [
      { title: 'Gemini 机场与地区可用性', href: '/services/gemini/', tag: 'Gemini' },
      { title: '光速云 08-19 实测解锁矩阵', href: '/brands/guangsuyun/', tag: '实测' },
    ],
  },
  {
    pillar: 'services',
    slug: 'netflix',
    title: 'Netflix 可用性与全解锁 vs 仅自制剧区分',
    h1: 'Netflix 解锁排查：如何区分全解锁、仅自制剧与代理检测拦截',
    description: '解释为什么连上机场节点却搜不到热门非自制剧集，或播放时弹出代理工具拦截错误码（E114/M7111-5059）。',
    primaryKeyword: 'Netflix 可用性',
    answer: 'Netflix 对代理 IP 采取分级管控：当节点 IP 被识别为已知机房或代理段时，账号仍可登录，但片库会被大幅削减至「仅 Netflix 自制剧（Originals）」；只有通过地区原生/DNS解锁检测的节点才能完整浏览全区片库。如遇到播放报 `M7111-5059`（检测到使用了代理或解锁工具），切换同地区标明支持流媒体的节点即可。',
    conditions: ['不同国家/地区片库内容与字幕受当地版权方与 Netflix 会员协议限制。'],
    sections: [
      {
        heading: '快速判断当前节点属于哪种 Netflix 解锁',
        body: ['实用自检方法（无需复杂脚本）：'],
        bullets: [
          '在 Netflix 搜索栏搜索一部经典非自制大作（例如《绝命毒师 Breaking Bad》或《老友记》），能搜到并正常播放通常说明该节点为全解锁状态；若只能搜到《怪奇物语》《纸牌屋》等自制剧，则为仅自制剧状态。',
          '参考本站 2026-07-18 无忧链接与 2026-08-19 光速云实测图中的 `INTL_netflix` 列标记（如 `解锁(HK)` / `解锁(SG)`）。',
        ],
      },
    ],
    faq: [{ q: '为什么台湾节点看 Netflix 却跳出了西班牙语或欧洲片库？', a: '例如灵动云 2026-07-20 实测记录中就曾出现「台湾落地识别偏欧（NF/D+ 识别 ES）」的情况，这是由于节点使用的广播 IP 地理库被上游识别为欧洲所致，换其他地区节点即可。' }],
    related: [
      { title: '原生 IP 知识解析', href: '/network/native-ip/', tag: 'IP 原理' },
      { title: '流媒体兼容性指南', href: '/services/streaming-compatibility/', tag: '流媒体' },
    ],
  },
  {
    pillar: 'services',
    slug: 'youtube',
    title: 'YouTube 加速与「送中(CN)」问题解析',
    h1: 'YouTube 播放卡顿与区域被识别为「送中 (CN)」原因及处理',
    description: '为什么连着新加坡或台湾节点看 YouTube 却没有后台播放/离线缓存、评论区位置乱跳甚至 4K 转圈？解析送中原理与修复方法。',
    primaryKeyword: 'YouTube 加速与播放问题',
    answer: '所谓 YouTube「送中 (CN)」，是指大量大陆用户在开启 Google 位置记录或某些软件时挂着同一节点，导致 Google 地理算法把该节点 IP 的定位校准回中国大陆。其直接表现就是 YouTube 无法开通/使用 Premium 后台播放与部分区域功能（正如光速云 08-19 VLESS 测试与无忧链接 HKG-01 实测截图中实际观察到的 `送中(CN)` 标记）。',
    conditions: ['YouTube 播放 4K 卡顿需优先核对单线程延迟与带宽，而送中问题只能通过切换未送中地区节点解决。'],
    sections: [
      {
        heading: '解决播放卡顿与送中的两个方向',
        body: ['分别处理：'],
        bullets: [
          '遇到「送中(CN)」：对照实测状态（如切换到日本、美国或未送中的香港节点），并在手机设备使用时留意不要在代理下长期同步手机定位服务。',
          '遇到 4K 视频频繁缓冲：右键视频开启「详细统计信息 (Stats for Nerds)」，观察 `Connection Speed` 是否低于 `15000 Kbps`；若偏低，切换邻近低延迟节点并检查浏览器是否开启了硬件加速。',
        ],
      },
    ],
    faq: [{ q: '节点送中会影响正常看普通 YouTube 视频吗？', a: '一般普通观看与 4K 播放完全不受影响，主要影响 YouTube Premium 会员在部分国家的区域权益（如后台播放与免广告识别）、YouTube Music 以及账号跨区判定。' }],
    related: [
      { title: 'Mbps 与 MB/s 换算工具', href: '/tools/bandwidth-converter/', tag: '工具' },
      { title: '节点速度慢排查', href: '/troubleshooting/slow-speed/', tag: '速度' },
    ],
  },
  {
    pillar: 'services',
    slug: 'disney-plus',
    title: 'Disney+ 区域与连接报错（Error 83 / 黑屏）排查',
    h1: 'Disney+ 连接报错 83 与地区识别偏差：完整网络诊断指南',
    description: '解决 Disney+ 登录提示 Sorry, something went wrong、Error 83 或某些台湾节点显示失败的原因分析。',
    primaryKeyword: 'Disney+ 区域与连接问题',
    answer: 'Disney+ 对机房 IP 的拦截往往比 Netflix 更严格。若遇到登录转圈、提示服务在当前地区不可用或报错 `Error 83`，通常是因为当前节点出口 IP 未能通过 Disney+ 的地区检测（例如在 2026-08-19 实测中，部分台湾节点就出现 Disney+ `失败` 而香港/新加坡/日本/美国正常解锁）。请切换至新加坡、日本或香港解锁节点并确保分流规则覆盖完整。',
    conditions: ['部分地区账号（如特定早期区域账号）与目标节点地区的跨区兼容性受 Disney+ 平台规则约束。'],
    sections: [
      {
        heading: '排查 Disney+ 错误的三步操作',
        body: ['逐步定位：'],
        bullets: [
          '参考实测状态：优先切换至新加坡、香港、日本或美国明确解锁节点。',
          '确保客户端规则包含 `disneyplus.com`、`bamgrid.com` 与 `dssott.com` 等全部关联域名。',
          '如电脑端报 Error 83，尝试重启浏览器或改用无痕模式验证是否本地 Cookie 残留导致。',
        ],
      },
    ],
    faq: [{ q: '为什么明明用的是支持 Disney+ 的机场，看了一半突然报 Error 83？', a: 'Error 83 在网飞/迪士尼中常与设备兼容性、DRM 证书检验以及短暂出口 IP 变动有关；先清理站点缓存并重新锁死一个已验证的节点重登测试。' }],
    related: [
      { title: '流媒体服务兼容性指南', href: '/services/streaming-compatibility/', tag: '兼容' },
      { title: 'Netflix 可用性解析', href: '/services/netflix/', tag: 'Netflix' },
    ],
  },
  {
    pillar: 'services',
    slug: 'tiktok',
    title: 'TikTok 网络与地域问题 — 黑屏无网、IP 关联与直播带宽要求',
    h1: 'TikTok 网络故障与跨境业务要求：解决黑屏刷新失败与地区偏离',
    description: '解决 TikTok 打开黑屏无视频（No Internet Connection）、账号地区漂移以及电商直播场景下的专线低抖动要求。',
    primaryKeyword: 'TikTok 网络问题',
    answer: '使用 TikTok 遇到「有网但一直转圈黑屏」，不仅要看代理节点本身（如 2026-07 灵动云历史实测就出现过部分节点 TikTok 失败，而无忧链接、光速云等在品牌资料中强调支持跨区），更常见原因在于客户端分流规则缺少最新 TikTok 域名集，以及移动端未拔除大陆 SIM 卡或保留了系统定位信息导致被 TikTok App 本身拦截。',
    conditions: ['TikTok 直播、商业店铺投放等高合规要求业务需严格遵守目标平台服务条款，普通共享机场节点仅适合轻度浏览参考。'],
    sections: [
      {
        heading: 'TikTok 黑屏与风控排查四要点',
        body: ['逐一排查软件环境与代理规则：'],
        bullets: [
          '更新客户端规则集（RuleSet），确保包含 `tiktokv.com`、`byteoversea.com`、`tiktokcdn.com` 等全部媒体域名。',
          '手机端注意关闭定位权限与语言/时区对齐策略，部分版本客户端需配合正确配置以防环境检测失效。',
          '跨境电商/直播等高要求场景建议关注具备独享原生 IP 定制方案的服务（如光速云定制版）以减少共享 IP 关联风险。',
        ],
      },
    ],
    faq: [{ q: '网页版 TikTok 能打开，手机 App 却一直无网络怎么回事？', a: '手机 App 会做更深度的本地 SIM 卡国家代码（MCC）与设备环境探测；同时检查手机端是否开了分应用代理却漏了把 TikTok 放进代理名单。' }],
    related: [
      { title: '光速云定制独享方案档案', href: '/brands/guangsuyun/', tag: '档案' },
      { title: '原生 IP 知识解析', href: '/network/native-ip/', tag: 'IP' },
    ],
  },
  {
    pillar: 'services',
    slug: 'streaming-compatibility',
    title: '流媒体服务兼容性指南 — 测试方法与平台服务条款边界',
    h1: '流媒体多平台兼容性指南：RegionRestrictionCheck 与合规边界',
    description: '系统说明流媒体解锁能力为什么会动态变化，以及如何正确解读实测矩阵里的「解锁 / 仅自制 / 失败 / 未测试」。',
    primaryKeyword: '流媒体服务兼容性',
    answer: '没有任何一家机场可以向所有用户保证「全部节点 100% 永久解锁所有流媒体平台」。主流流媒体（Netflix、Disney+、YouTube、HBO Max、Spotify、Bahamut 等）每天都在动态更新机房 IP 黑名单与地理数据库。查看评测时应重点看最近批次的实测节点级分布（如 MiaoKo 自定义基础流媒体矩阵），而非只看文案宣传表。',
    conditions: ['使用流媒体服务时必须遵守目标平台的账号注册地区要求、付费订阅协议及服务条款。'],
    sections: [
      {
        heading: '看懂流媒体测试矩阵的五种状态',
        body: ['准确解读实测证据：'],
        bullets: [
          '解锁（地区名）：在测试时刻通过该地区完整片库或服务检测。',
          '仅自制 / 部分支持：仅开放平台自有版权内容或限定特定地区。',
          '送中 (CN)：IP 被 Google 等归类为中国大陆。',
          '失败 / 不可用：目标平台直接拒绝服务或连接报错。',
          'Not Tested（未测试）：缺少独立实测数据，本站绝不默认推演为支持。',
        ],
      },
    ],
    faq: [{ q: '自己怎么在家测试某个节点是否解锁流媒体？', a: '最直观的方法是切换至该节点，然后用浏览器无痕窗口实际访问对应流媒体官网（如搜索 Netflix 非自制剧、打开 Disney+ 登录页检查是否弹出不支持区域提醒），比纯看第三方脚本更贴合您的真实账号环境。' }],
    related: [
      { title: '评测方法与数据分级', href: '/methodology/', tag: '规范' },
      { title: 'AI 与流媒体品牌矩阵对比', href: '/brands/', tag: '品牌库' },
    ],
  },

  // ================= NETWORK =================
  {
    pillar: 'network',
    slug: 'iepl',
    title: 'IEPL 专线原理解析 — 为什么晚高峰更稳定',
    h1: '什么是 IEPL 专线？底层原理、成本构成与普通中转的核心区别',
    description: '深入浅出讲解 IEPL（国际以太网专线）如何绕开公网拥塞，以及选购 IEPL 机场时如何辨别真伪与合理价格区间。',
    primaryKeyword: 'IEPL 专线',
    answer: 'IEPL（International Ethernet Private Line，国际以太网专线）是由运营商提供的点对点二层内网跨境通道。用户流量先进入国内 BGP 入口机房，再通过物理/虚拟专线直达海外机房，**全程不经过拥堵的公网国际出口（GFW 跨境路由）**。因此 IEPL 节点在晚高峰期的丢包率极低、延迟抖动极小，抗干扰能力显著优于纯公网直连与普通公网隧道中转。',
    conditions: ['真正的 IEPL 专线按 Mbps 带宽向一级运营商采购，成本远高于普通 VPS，选购时需警惕虚假全专线宣传。'],
    sections: [
      {
        heading: 'IEPL 专线的三大用户体感优势',
        body: ['在实际网络诊断与日常使用中，IEPL 的价值体现在：'],
        bullets: [
          '全天候低抖动：白天 25ms 的节点，晚高峰 21:00 依然维持在 25–35ms，不会暴涨到 300ms。',
          '低 TCP 重传率：看 4K 视频拉进度条响应极快，长连接 SSH/AI 输出很少莫名卡死断流。',
          '跨运营商友好：搭配国内 BGP 多线入口后，电信、联通、移动用户均能就近接入。',
        ],
      },
    ],
    faq: [{ q: '用了 IEPL 专线为什么有时候还是会慢？', a: '专线解决的是「国内入口到海外落地这一段跨境公路不堵车」，但如果① 您本机到国内入口的宽带信号差；② 机场售卖过多用户把专线总带宽池跑满了；③ 目标海外网站本身限速，依然会觉得慢。' }],
    related: [
      { title: 'IPLC 专线原理对比', href: '/network/iplc/', tag: '对比' },
      { title: '光速云双线路架构评测', href: '/brands/guangsuyun/', tag: '案例' },
    ],
  },
  {
    pillar: 'network',
    slug: 'iplc',
    title: 'IPLC 专线原理解析 — 与 IEPL 的差异及宣传口径辨析',
    h1: '什么是 IPLC 专线？内网穿透原理与 IEPL 异同对比',
    description: '解释 IPLC（国际私用出租线路）的技术含义，并剖析为何部分机场资料同时混写 IEPL 与 IPLC。',
    primaryKeyword: 'IPLC 专线',
    answer: 'IPLC（International Private Leased Circuit，国际私用出租线路）是一层物理层/点对点专线电路，比 IEPL 更早期，同样不经公网互联网国际出口，具备极低时延与高隔离性。在现代机场商业语境中，由于运营商产品升级为以太网架构（IEPL），许多服务商口头与文案会将两者混用统称为「专线/内网专线」（例如光速云资料中简介写 IEPL 而极速/定制版明细写 IPLC）。',
    conditions: ['普通消费者无需过度纠结商家写的是 IPLC 还是 IEPL，重点应放在实测晚高峰延迟抖动与单线程吞吐表现。'],
    sections: [
      {
        heading: 'IEPL 与 IPLC 在实际选型中的共同点与差异',
        body: ['技术与商业视角下的辨析：'],
        bullets: [
          '共同点：均属于高成本跨境内网通道，绕开公网拥塞与常规特征干扰。',
          '差异：IPLC 偏向传统点对点电路独占，IEPL 偏向基于 MPLS/以太网的灵活带宽调度。',
          '核实要点：正因部分低价套餐仅在部分节点用中转而高价套餐用专线，阅读评测时需注意区分不同套餐的线路权重。',
        ],
      },
    ],
    faq: [{ q: 'IPLC 专线节点真的完全不会被阻断吗？', a: '跨境内网段极难受公网干扰，但「国内中转入口服务器」的公网 IP 若遭到过高频攻击或端口滥用，入口端仍可能发生波动或需要更换入口域名，因此仍需做好日常订阅更新。' }],
    related: [
      { title: 'IEPL 专线原理', href: '/network/iepl/', tag: '专线' },
      { title: '中转线路架构解析', href: '/network/relay/', tag: '中转' },
    ],
  },
  {
    pillar: 'network',
    slug: 'bgp',
    title: 'BGP 线路与多线优化 — 三网智能调度原理',
    h1: 'BGP 多线入口与三网优化：为什么有的节点电信快、有的移动快？',
    description: '通俗解释国内 BGP 入口机房的作用，以及为什么三网（电信、联通、移动）需要不同的入口路由调度。',
    primaryKeyword: 'BGP 线路',
    answer: 'BGP（边界网关协议）多线机房同时接入了中国电信、中国联通与中国移动的骨干网络。当机场在国内接入端采用高质量 BGP 入口时，无论您家里装的是移动宽带、电信光纤还是联通网络，流量都能以最低跳数、不跨网绕路的方式直接进入中转服务器，从而避免跨网拥塞引起的延迟飙升。',
    conditions: ['部分品牌（如小明Cloud 资料明确分列香港/新加坡用 Gomami、美国用 DMIT、日本/台湾用 NEBURST 三网精品线路）会针对不同运营商做混合调度。'],
    sections: [
      {
        heading: '三网用户在选节点时的实用技巧',
        body: ['结合光速云 08-19 电信/移动/联通实测图可见：'],
        bullets: [
          '同一组 62 个节点在长沙电信、广西移动与河北联通测试下的延迟排序和最高速度各不相同。',
          '遇到晚高峰慢时，试着在机场列表里寻找明确标有「电信/联通/移动」专属入口或「BGP 多线」字样的节点单独测试。',
        ],
      },
    ],
    faq: [{ q: '家里换了宽带运营商（比如电信换移动），为什么原来好用的节点变慢了？', a: '因为国内三大运营商的国际出口与到各大国内中转入口的互联带宽完全不同！换宽带后务必重新对节点列表做一次测速优选，或者切到带 BGP 多线优化的入口节点。' }],
    related: [
      { title: '节点测速方法论', href: '/network/speedtest/', tag: '测速' },
      { title: '晚高峰网络卡顿诊断', href: '/troubleshooting/peak-hour-congestion/', tag: '卡顿' },
    ],
  },
  {
    pillar: 'network',
    slug: 'relay',
    title: '中转线路架构解析 — 隧道加密与性价比定位',
    h1: '什么是公网中转机场？技术原理、优缺点与与专线对比',
    description: '详解「国内服务器中转 + 海外落地机」的隧道转发架构，分析其如何以较低成本改善直连丢包并保留多节点扩展性。',
    primaryKeyword: '中转线路',
    answer: '公网中转架构是指：客户端先将流量加密发往一台国内商业机房服务器（中转入口），再由中转服务器通过加密隧道转发给海外落地机。由于商业机房的国际出口带宽质量通常好于家庭宽带，中转线路能够明显减少本地直连海外节点的丢包，同时采购成本远低于 IEPL 专线，是 10–20 元高性价比价位段的主力技术架构。',
    conditions: ['公网中转的跨境那一段依然走公网国际出口，因此在极端高峰时段稳定性略逊于纯物理专线。'],
    sections: [
      {
        heading: '中转架构的适用场景与故障特征',
        body: ['了解您手上的配置：'],
        bullets: [
          '日常成本低：支撑起了高性价比月付、部分大流量套餐。',
          '故障特征：一旦国内中转入口机房出现线路清洗或端口阻断，挂靠在该入口下的所有地区节点会同时超时，此时等待服务商切换备用入口域名并更新订阅即可。',
        ],
      },
    ],
    faq: [{ q: '怎么区分机场是公网中转还是 IEPL 专线？', a: '普通用户无法直接查看服务端物理路由，但可以从两个侧面观察：一是晚高峰 21:00–22:30 的连续丢包率与延迟波动幅度（公网中转延迟常随高峰大幅上扬，而专线相对稳定）；二是价格成本结构（极低价大流量盘通常难以承受纯专线成本）。' }],
    related: [
      { title: '直连线路优缺点', href: '/network/direct/', tag: '直连' },
      { title: 'IEPL 专线原理', href: '/network/iepl/', tag: '专线' },
    ],
  },
  {
    pillar: 'network',
    slug: 'direct',
    title: '直连线路优缺点解析 — 为什么容易晚高峰丢包超时',
    h1: '直连节点（Direct Route）深度解析：原理、抗干扰局限与优化建议',
    description: '解释什么是无中转直连节点，为什么极低价机场或自建节点容易在晚高峰卡顿甚至 IP 被阻断。',
    primaryKeyword: '直连线路',
    answer: '直连线路是指您的电脑或手机不经过任何国内中转服务器，直接从家庭宽带通过公网连接海外节点服务器（如直接连美国或日本 VPS）。优点是链路短、无中转成本（能做到极低月费）且理论非高峰期表现不错；缺点是受家庭宽带国际出口 QoS、晚高峰严重丢包和端口阻断影响极深，除非海外服务器接入了电信 CN2 GIA 等昂贵回程优化。',
    conditions: ['直连节点在 VLESS-Reality 等现代抗识别协议配合优质优化线路（如 DMIT/CN2 GIA）下，仍有一定可用性，但面对大规模高并发仍不及专线省心。'],
    sections: [
      {
        heading: '直连线路遇到故障的常见表现',
        body: ['典型的直连网络病症：'],
        bullets: [
          '白天测速 200Mbps，晚上八点直接跌到 1Mbps 甚至全部 Timeout。',
          '同一个节点，移动宽带连得飞快，电信宽带却死活握手超时。',
        ],
      },
    ],
    faq: [{ q: '直连优化线路（比如 CN2 GIA / 三网精品）和中转哪个好？', a: '高质量三网精品直连（如 DMIT 美西三网优化）在单点延迟和原生 IP 上表现优秀，而优质 IEPL/BGP 中转则在抗跨网抖动与亚太极低延迟上更有优势。' }],
    related: [
      { title: '中转线路架构解析', href: '/network/relay/', tag: '中转' },
      { title: '节点超时排查', href: '/troubleshooting/node-timeout/', tag: '排查' },
    ],
  },
  {
    pillar: 'network',
    slug: 'hong-kong',
    title: '香港节点延迟与用途 — 低延迟主力与 AI 限制须知',
    h1: '香港节点全面指南：极低物理延迟优势与 ChatGPT/Gemini 受限提醒',
    description: '香港节点延迟最低（常仅 20–40ms）且吞吐极高，但不支持网页版 ChatGPT 与 Gemini。教你合理规划香港节点分流用途。',
    primaryKeyword: '香港节点',
    answer: '香港节点由于紧邻中国大陆骨干网入口（如深圳/广州），拥有所有海外节点中最低的物理延迟（实测常在 20ms–45ms）与最高单线程下载速率（实测常达 400–550Mbps），是日常网页浏览、GitHub/代码拉取、YouTube/Netflix 4K 的绝对主力；**唯一重大限制是 OpenAI（网页版）与 Google Gemini 对香港 IP 实施地区限制**，需将 AI 流量分流给新/日/美节点。',
    conditions: ['参考 2026-08-19 实测截图，香港专线节点对 OpenAI 多返回 `仅APP(HK)`、Gemini 返回 `失败`。'],
    sections: [
      {
        heading: '香港节点最佳分工策略',
        body: ['在 Clash / Shadowrocket 规则中这样配置最合理：'],
        bullets: [
          '日常通用代理组（Proxy）：首选香港节点，网页秒开零卡顿体感。',
          'OpenAI / Gemini / Claude 策略组：严禁指向香港，改指新加坡、日本或美国节点。',
        ],
      },
    ],
    faq: [{ q: '为什么有时候香港节点看 YouTube 也会提示送中？', a: '因为使用香港节点的大陆用户基数最大，极易触发 Google IP 位置归属漂移，遇到单个香港节点送中时切换另一个编号或暂时用日本节点即可。' }],
    related: [
      { title: '新加坡节点特性', href: '/network/singapore/', tag: '新加坡' },
      { title: 'Gemini 报错解决', href: '/services/gemini-something-went-wrong/', tag: 'AI' },
    ],
  },
  {
    pillar: 'network',
    slug: 'japan',
    title: '日本节点特点与路由 — AI 办公、日区流媒体与软银/IIJ 差异',
    h1: '日本节点深度指南：低延迟次主力、AI 解锁与常见路由特性',
    description: '东京/大阪节点延迟约 50–80ms，兼顾较快网页体验与 OpenAI/Claude 及日区流媒体（Abema/巴哈等）支持。',
    primaryKeyword: '日本节点',
    answer: '日本（东京/大阪）节点是仅次于香港的第二大亚太核心节点，典型延迟在 50ms–80ms 之间。相比香港，日本属于 OpenAI、Anthropic Claude 等主流 AI 服务的官方正式开放地区（部分测试批次 Gemini 视节点而定），同时支持日区 Netflix、AbemaTV 与 Steam 日区生态，非常适合作为「日常办公 + AI 通用组」主力。',
    conditions: ['日本公网直连路由（如部分廉价 IIJ/NTT 线路）在晚高峰易受跨洋出口波动影响，选专线/优化线路更稳。'],
    sections: [
      {
        heading: '日本节点的三大优势场景',
        body: ['在流媒体与 AI 实测中的典型价值：'],
        bullets: [
          'AI 工具友好：ChatGPT 与 Claude 在日本节点普遍具备较高解锁率。',
          '亚洲近邻低延迟：55ms 左右的延迟比美国节点（140ms+）在交互响应上快一倍以上。',
          '日区特有内容：支持日语区限定动漫平台（如 08-19 截图展示 JP 节点对部分本土平台的解锁）。',
        ],
      },
    ],
    faq: [{ q: '日本节点比新加坡节点快吗？', a: '对北方联通/电信用户而言日本延迟往往略低于新加坡，而对华南地区用户而言新加坡与日本接近且带宽普遍充裕，建议按实际测速选择。' }],
    related: [
      { title: '新加坡节点特性', href: '/network/singapore/', tag: '新加坡' },
      { title: 'ChatGPT 机场与线路需求', href: '/services/chatgpt/', tag: 'AI' },
    ],
  },
  {
    pillar: 'network',
    slug: 'singapore',
    title: '新加坡节点特性 — 亚太 AI 全能枢纽与流媒体均衡表现',
    h1: '新加坡节点解析：为什么 Gemini 与 ChatGPT 测试中新加坡表现突出？',
    description: '分析新加坡节点的地理位置延迟（约 40–60ms）、在 OpenAI/Gemini/Netflix 解锁测试中的高通过率以及需要注意的送中现象。',
    primaryKeyword: '新加坡节点',
    answer: '新加坡节点是亚太区域兼顾速度与 AI 服务覆盖率的关键枢纽。实测延迟通常仅 40–55ms、下载速率常达 380–440Mbps；更难得的是在 2026-08-19 光速云实测中，**新加坡组节点是极少数同时全面解锁 OpenAI、Google Gemini、Netflix 与 Disney+ 的地区**。需要注意个别批次 VLESS 新加坡节点可能出现 YouTube 送中(CN)现象。',
    conditions: ['使用新加坡节点遇到 YouTube 地域提示时，仅将 YouTube 规则分流去香港/日本即可，保留新加坡给 AI 专用组。'],
    sections: [
      {
        heading: '新加坡节点实战定位',
        body: ['为什么建议专门建一个新加坡策略组：'],
        bullets: [
          'Gemini 与 ChatGPT 双修首选地区。',
          '东南亚及国际云服务（AWS/GCP 亚太区）直连低延迟。',
        ],
      },
    ],
    faq: [{ q: '为什么光速云 08-19 图里新加坡节点能解锁 Gemini 而日本美国失败？', a: '因为 Google 对不同数据中心 IP 段（ASN）的风控判定严格程度各异，光速云新加坡节点使用的特定段（如 KOMI-NET 相关段）在该测试时刻被识别为正常受支持区域。' }],
    related: [
      { title: 'Gemini 报错解决', href: '/services/gemini-something-went-wrong/', tag: 'Gemini' },
      { title: '光速云深度评测', href: '/brands/guangsuyun/', tag: '实测' },
    ],
  },
  {
    pillar: 'network',
    slug: 'taiwan',
    title: '台湾节点特点与注意项 — 巴哈姆特解锁与常见 IP 归属偏差',
    h1: '台湾节点深度解析：本地流媒体价值与常见广播 IP 识别偏移问题',
    description: '介绍台湾节点的低延迟（~40ms）与独家繁体中文流媒体价值，并结合实测分析为何部分台湾节点出现识别为 GB/ES 或送中。',
    primaryKeyword: '台湾节点',
    answer: '台湾节点延迟约 37ms–45ms，核心独有价值在于访问繁体中文专属内容（如巴哈姆特动画疯 `bahamut`）。但在实测样本中，台湾节点是较容易出现**「IP 地理库偏差」**的地区——例如 08-19 实测中部分台湾节点在 Disney+ 返回失败或被识别为 GB/US，07-20 灵动云实测曾被识别为西班牙 ES，且台湾节点也常见 YouTube 送中(CN)。',
    conditions: ['需要严格台湾原生 IP 时务必检查实测截图中的归属地括号标注，如 `解锁(TW)` 而非 `解锁(US)` 或 `解锁(GB)`。'],
    sections: [
      {
        heading: '如何正确使用台湾节点',
        body: ['避免踩中归属偏差坑：'],
        bullets: [
          '仅在观看巴哈姆特、台区限定内容或需要繁体中文推荐流时选用明确标为台湾原生解锁的节点。',
          '若出现流媒体区域异常，优先切回香港、新加坡或日本节点。',
        ],
      },
    ],
    faq: [{ q: '台湾节点为什么显示是台湾01，Netflix 却显示英国或美国区？', a: '这是上游租用了跨区广播 IP 段导致第三方地理库把该段 IP 映射到了其他国家，并非客户端显示错误。' }],
    related: [
      { title: '原生 IP 知识解析', href: '/network/native-ip/', tag: '原生 IP' },
      { title: 'YouTube 送中排查', href: '/services/youtube/', tag: 'YouTube' },
    ],
  },
  {
    pillar: 'network',
    slug: 'united-states',
    title: '美国节点延迟与价值 — 跨太平洋物理下限与 AI/美区独占优势',
    h1: '美国节点技术评估：为什么延迟 140ms+ 依然是刚需节点？',
    description: '从光速物理定律解释美国节点 130–180ms 延迟的必然性，及其在美区 AI 首发功能、美区流媒体与美区服务中的不可替代价值。',
    primaryKeyword: '美国节点',
    answer: '中国大陆到美国西海岸（洛杉矶/圣何塞）跨太平洋光缆单程约 1 万公里，受光纤折射率与光速物理限制，**往返 RTT 物理下限天然在 120ms–160ms 以上**，且单线程测速通常明显低于港日新节点。但美国节点是绝大多数前沿 AI 产品（ChatGPT/Claude/Sora 等）首发最宽松、风控最低、且美区流媒体片库最完整的核心刚需区域。',
    conditions: ['不要拿美国节点 150ms 的延迟和香港 25ms 直接比数字大小，两者受物理距离限制不在同一量级。'],
    sections: [
      {
        heading: '美国节点选优与避坑要点',
        body: ['提升美国节点使用流畅度：'],
        bullets: [
          '优先选美西节点（洛杉矶 LAX / 圣何塞 SJC），延迟比美东（纽约）低 60ms 以上。',
          '搭配支持多线程并发或 BBR 优化的传输协议（如 VLESS-Reality / Hysteria 2）可改善跨洋吞吐衰减。',
          '遇到个别美国节点测速跌到 KB 级（如 08-19 测速中美国02曾出现 16KB 异常），及时切换同组其他编号节点。',
        ],
      },
    ],
    faq: [{ q: '有机场宣传美国节点延迟只有 30ms 是真的吗？', a: '绝对是虚假宣传或仅测了国内中转入口的 ICMP 假延迟！光速在光纤中传播往返中美一趟物理最低极限就超过 100ms，30ms 绝无可能到达美国本土。' }],
    related: [
      { title: '低延迟节点判断方法', href: '/network/low-latency/', tag: '原理' },
      { title: 'Claude 访问异常排查', href: '/services/claude-access-error/', tag: 'AI' },
    ],
  },
  {
    pillar: 'network',
    slug: 'low-latency',
    title: '低延迟节点判断方法 — 区分真连接延迟与虚假 Ping 值',
    h1: '如何识别真正的低延迟节点？看懂 ICMP Ping、TLS RTT 与 HTTPS 体感延迟',
    description: '防止被虚假低延迟数字误导：讲解客户端测速延迟与专业测试工具中 TLS RTT 和 HTTPS Ping 的本质差异。',
    primaryKeyword: '低延迟节点',
    answer: '判断节点是否真正「低延迟」，绝不能只看常规 ICMP Ping 或纯 TCP 握手（那可能只是国内入口服务器的响应时间）。真正代表用户打开网页手感的指标是 **URL-Test 真连接延迟** 或 **HTTPS 延迟**（完整建立 TLS 加密隧道并穿过落地服务器拿到目标网页首个应答包的耗时）。通常港台新日节点真连接在 150ms–350ms 内属于流畅水平。',
    conditions: ['记住：客户端测速显示 20ms 通常是纯 TCP 到入口，而专业测试图里 HTTPS 延迟 200ms–500ms 才是端到端体感。'],
    sections: [
      {
        heading: '三类延迟指标真实含义对比',
        body: ['学会看专业图表底部注释：'],
        bullets: [
          'TLS RTT（单次数据交换延迟）：反映链路基础往返时间（香港专线常 22ms–75ms）。',
          'HTTPS 延迟（单次请求体感延迟）：包含 TLS 建立与远端 HTTP 请求完整往返耗时（香港常见 80ms–500ms）。',
          '异常告警：如果某节点 TLS RTT 只有 30ms 但 HTTPS 延迟高达 1500ms 以上，往往说明落地机拥堵或上游解析很慢。',
        ],
      },
    ],
    faq: [{ q: '为什么我在电脑上测同一节点延迟 120ms，朋友测只有 45ms？', a: '延迟取决于物理距离、本地运营商路由跳数以及测速采用的协议/URL 差异（他在广东直连香港，您在北方或跨了运营商就会多出数十毫秒）。' }],
    related: [
      { title: '节点测速方法论', href: '/network/speedtest/', tag: '方法' },
      { title: '节点延迟正常但无法使用', href: '/troubleshooting/latency-ok-no-traffic/', tag: '故障' },
    ],
  },
  {
    pillar: 'network',
    slug: 'speedtest',
    title: '节点测速方法论 — 单线程 vs 多线程与非晚高峰局限',
    h1: '节点测速科学方法论：如何正确解读机场测速截图与自测带宽',
    description: '解读 MIA-TEST-BOT 与 MiaoKo 测速面板的每个参数（并发线程、测试时间、带宽上限），避免被单次非高峰截图误导。',
    primaryKeyword: '节点测速',
    answer: '一份具备参考价值的节点测速记录必须同时交代五大前提：**① 测试精确时间（是否处于 20:00–23:00 晚高峰）；② 测试地宽带运营商（电信/联通/移动）与本地上限；③ 测试并发线程数（单线程 vs 6/32 线程）；④ 所用传输协议；⑤ 是否真实保留了超时/0B 异常节点**。脱离这五项条件单独对比测速数值没有任何科学意义。',
    conditions: ['本站严禁将白天或凌晨测速图改写为晚高峰表现，也禁止在无可控基准下对比不同工具的测速表。'],
    sections: [
      {
        heading: '读懂测速截图的三个专业细节',
        body: ['对照本站「评测方法」核查：'],
        bullets: [
          '单线程 vs 32 线程：单线程考验节点链路与 TCP 稳定性，32 线程更能测出出口总带宽峰值（但日常网页浏览很少开 32 条连接下载同一资源）。',
          '平均速度 vs 最高速度：如果最高速度 60MB/s 而平均速度只有 8MB/s，说明带宽在测试过程中发生了断崖下跌，稳态不佳。',
          '时间窗口标注：例如 2026-08-11 08:52 属于早间闲时，而 22:33 或 21:04 才更接近晚间真实负载。',
        ],
      },
    ],
    faq: [{ q: '为什么静态网站不提供在线一键「测速所有机场」功能？', a: '因为浏览器运行在您的本地设备上且受同源策略与协议栈限制，静态网页无法直接代表用户发起 Shadowsocks/VLESS 握手去测远程节点。任何纯前端生成测速条的网站都只是在用假随机数字欺骗用户。' }],
    related: [
      { title: '评测方法与测试条件说明', href: '/methodology/', tag: '规范' },
      { title: 'Mbps 与 MB/s 换算工具', href: '/tools/bandwidth-converter/', tag: '工具' },
    ],
  },
  {
    pillar: 'network',
    slug: 'packet-loss',
    title: '节点丢包率解析 — 为什么延迟不高却频频加载卡死',
    h1: '节点丢包率（Packet Loss）全解：TCP 重传、视频断流与协议对抗',
    description: '解释什么是网络丢包、1%–5% 丢包为什么能让 500M 宽带瞬间瘫痪，以及如何通过协议切换缓解丢包卡顿。',
    primaryKeyword: '节点丢包率',
    answer: '丢包率是指发出的数据包未能到达接收端的百分比。在 TCP 协议下，即使只有 **2%–3% 的轻度丢包**，就会触发拥塞控制算法将传输窗口（CWND）直接减半并不断等待超时重传，表现为「延迟数字看起来不高，但网页图片加载极其缓慢、视频卡在 480P 或通话反复断字」。',
    conditions: ['Hysteria 2 等基于 QUIC/UDP 的拥塞控制协议在轻中度丢包下的吞吐抗压能力通常强于传统 TCP，但若遇运营商全面 UDP QoS 限流则需切回 TCP 专线。'],
    sections: [
      {
        heading: '发现节点高丢包时的实操对策',
        body: ['按以下顺序缓解：'],
        bullets: [
          '从公网直连或普通拥堵中转节点，切换为 IEPL/IPLC 专线节点。',
          '测试不同协议：例如在一翻云等支持三协议的机场里对比 VLESS-Reality 与 Hysteria 2 的晚高峰流畅度。',
          '检查本地是否有人在同时跑 BT 下载或网盘满速上传占满了上行带宽（上行打满会直接引发下行回包丢包）。',
        ],
      },
    ],
    faq: [{ q: '电脑上用 CMD `ping 节点IP` 丢包 100% 是不是节点丢包率 100%？', a: '不一定，很多服务器出于防扫描安全考虑在防火墙里直接禁用了 ICMP Ping 回显（Drop Ping），这会导致 `ping` 显示 100% 丢包但代理业务端口（如 443）其实完全正常。' }],
    related: [
      { title: '网络抖动 (Jitter) 科普', href: '/network/jitter/', tag: '抖动' },
      { title: '晚高峰网络卡顿排查', href: '/troubleshooting/peak-hour-congestion/', tag: '卡顿' },
    ],
  },
  {
    pillar: 'network',
    slug: 'jitter',
    title: '网络抖动 (Jitter) 解析 — 对视频会议、语音与游戏的影响',
    h1: '什么是网络抖动（Jitter）？为什么比平均延迟更决定实时通话质量',
    description: '科普延迟波动（Jitter）对 Zoom/Teams 会议、SSH 终端敲命令以及实时语音通话体验的影响机制。',
    primaryKeyword: '网络抖动',
    answer: '平均延迟决定「反应快不快」，而网络抖动（Jitter，即前后数据包延迟的方差波动）决定「流不流畅」。如果一个节点一秒 30ms、下一秒突然跳到 450ms，虽然平均延迟看似不大，但 Zoom 视频会议、Telegram 语音或 SSH 远程编程输入会感到剧烈的卡顿、回音甚至断线重连。',
    conditions: ['无线 Wi-Fi 信号干扰（2.4GHz 隔墙）也会人为制造巨大的本地网络抖动，排查时建议先用网线或 5GHz 测试。'],
    sections: [
      {
        heading: '降低代理链路抖动的三大做法',
        body: ['适合远程办公与开发者参考：'],
        bullets: [
          '优先用有线千兆网线或近距离 5GHz Wi-Fi，先消除本地最后十米的无线抖动。',
          '选择具备专线底座与冗余带宽的近邻节点（香港/新加坡/日本）。',
          '在 Clash 中固定选择单个低抖动节点用于会议，避免使用频繁切线的自动测速组。',
        ],
      },
    ],
    faq: [{ q: '多大的抖动算健康水平？', a: '理想专线环境下抖动应控制在 5ms–15ms 以内；若连续波动幅度动辄超过 100ms，说明线路正处于路由切换或晚高峰严重排队拥塞中。' }],
    related: [
      { title: '游戏加速器与 UDP 特性', href: '/vpn/game-accelerator/', tag: '游戏' },
      { title: '机场稳定性判断指南', href: '/recommend/stability-guide/', tag: '稳定性' },
    ],
  },
  {
    pillar: 'network',
    slug: 'multiplier',
    title: '线路倍率原理 — 0.5x、1x 与 2x–5x 倍率如何影响套餐',
    h1: '机场节点倍率全解：为什么有些节点 1 倍而有些标 2x / 5x？',
    description: '解释节点名称中的 0.5x / 1x / 2x / 5x 倍率含义，及对可用总流量的计算影响。',
    primaryKeyword: '线路倍率',
    answer: '节点倍率是机场用来平衡不同成本线路流量消耗的结算系数。当使用 `1x` 倍率节点下载 10GB 文件，后台扣减 10GB 套餐流量；若使用 `2x` 高成本专线或原生家宽节点下载 10GB，后台会按 **20GB** 扣除；反之若使用 `0.5x` 低成本下载节点，则仅扣除 **5GB**。',
    conditions: ['若节点名称未标注倍率或资料已明确写全线 ×1（如光速云极速版、星岛梦、无忧链接、唯兔云），一般按 1 倍计算，最终以面板扣除日志为准。'],
    sections: [
      {
        heading: '理性利用节点倍率省流量',
        body: ['实用管理策略：'],
        bullets: [
          '日常文字 AI 与网页浏览几乎不耗流量，可放心使用高质量 1x 或低风控落地节点。',
          '需要下载超大安装包或离线看长视频时，优先查看列表中有无 `1x` 或 `0.5x` 节点专门分流下载。',
        ],
      },
    ],
    faq: [{ q: '节点名字写着 `×1` 还会扣双倍吗？', a: '不会，×1 即代表标准 1:1 等额计费；唯需留意上传和下载流量在大多数面板中是相加共同计入总额的。' }],
    related: [
      { title: '节点倍率计算器', href: '/tools/multiplier-calculator/', tag: '工具' },
      { title: '流量计算与计费周期', href: '/pricing/billing-cycle/', tag: '计费' },
    ],
  },
  {
    pillar: 'network',
    slug: 'dns-principles',
    title: 'DNS 解析原理与分流 — Fake-IP、Redir-Host 与 DoH 防污染',
    h1: '代理环境下的 DNS 解析原理：Fake-IP、Redir-Host 与加密 DNS 详解',
    description: '用通俗模型讲透为什么代理客户端必须自带一套 DNS 引擎，以及 Fake-IP 模式加速网页打开与防泄漏的底层原理。',
    primaryKeyword: 'DNS 原理',
    answer: '常规上网是「先问本地 DNS 拿到真实 IP → 再连接目标 IP」。在代理分流环境下，如果直接把海外域名交给国内运营商 DNS 查询，拿到的往往是被污染的错误地址，导致后续规则失效。因此 Clash/Mihomo 等现代客户端引入了 `Fake-IP` 与 `DoH/DoT` 加密解析：**先给海外域名秒回一个 `198.18.x.x` 虚拟假 IP 让浏览器立刻发出请求，随后代理内核把真实域名直接通过加密通道交给远端节点去解析连接**，既快又防 DNS 泄漏。',
    conditions: ['Fake-IP 在特定内网设备（NAS/部分网游或局域网穿透）上可能遇到映射冲突，可通过 `fake-ip-filter` 排除对应域名。'],
    sections: [
      {
        heading: 'Fake-IP 与 Redir-Host 两种模式怎么选？',
        body: ['各自适用场景：'],
        bullets: [
          'Fake-IP（主流推荐）：首屏响应最快，彻底杜绝本地 DNS 泄漏海外域名，绝大多数网页与流媒体首选。',
          'Redir-Host：返回真实 IP 映射，对部分强依赖真实 IP 校验的内网开发工具、特殊网游或局域网设备兼容性更好，但响应略慢且需更严密的上游加密 DNS 配置。',
        ],
      },
    ],
    faq: [{ q: '为什么开了 Fake-IP，Windows `nslookup google.com` 返回的是 `198.18.0.x`？', a: '这正是 Fake-IP 正常工作的标志！`198.18.0.0/15` 是 IETF 保留给测试用的网段，Mihomo 用它作为占位符接管请求并在隧道远端完成真实域名访问，完全正常。' }],
    related: [
      { title: 'DNS 解析失败排查', href: '/troubleshooting/dns-error/', tag: '排查' },
      { title: 'DNS 泄漏防护指南', href: '/troubleshooting/dns-leak/', tag: '安全' },
    ],
  },
  {
    pillar: 'network',
    slug: 'native-ip',
    title: '原生 IP 知识解析 — 原生 IP、广播 IP、住宅 IP 与机房 IP 区别',
    h1: '什么是原生 IP？区分原生 IP、广播 IP、家宽住宅 IP 与机房 IP',
    description: '彻底厘清机场宣传里高频出现的原生 IP 概念：为什么有些便宜节点不能解锁地域服务，而住宅 IP 又为什么昂贵。',
    primaryKeyword: '原生 IP 知识',
    answer: '所谓「原生 IP（Native IP）」，严格意义上指该 IP 段的注册国家（Whois / RIR 归属地）与服务器实际所在的物理机房国家完全一致；而「广播 IP（Anycast / 跨区迁移 IP）」则是把原本注册在美国或欧洲的 IP 段广播到香港/台湾/新加坡机房使用。流媒体与部分地方平台往往优先信任原生 IP（与住宅家宽 ISP IP），而广播 IP 容易出现区域误判。',
    conditions: ['不要把「机房原生 IP」自动等同于「家庭住宅宽带 IP（Residential IP）」，真正独享住宅静态 IP 成本极高。'],
    sections: [
      {
        heading: '四类常见落地 IP 属性对比',
        body: ['按风控信任度大致排序：'],
        bullets: [
          '独享住宅 / 家宽 ISP IP：归属于当地电信运营商宽带用户池，AI 与流媒体信任度最高，常见于高端定制方案（如光速云定制版）或特定住宅落地。',
          '商宽 / 机房原生 IP：注册地与机房地一致的数据中心 IP，可稳定解锁大多数主流流媒体。',
          '广播 IP：注册地与物理落地不一致，容易出现「连着台湾节点但 Netflix 识别为西班牙/美国」的跨区偏差。',
          '高滥用共享机房 IP：频繁触发 Cloudflare 人机校验与 AI 平台限制。',
        ],
      },
    ],
    faq: [{ q: '原生 IP 一定能解锁 ChatGPT 和 Gemini 吗？', a: '不一定。一方面要看该原生 IP 所在国家是否在 AI 平台支持名单内（例如香港原生 IP 依然不支持网页版 ChatGPT 和 Gemini）；另一方面还要看该 IP 段是否曾被其他共享用户过度滥用而进入风控黑名单。' }],
    related: [
      { title: 'AI 工具网络需求解析', href: '/services/ai-requirements/', tag: 'AI' },
      { title: '台湾节点归属偏差案例', href: '/network/taiwan/', tag: '案例' },
    ],
  },

  // ================= GUIDES =================
  {
    pillar: 'guides',
    slug: 'client-install',
    title: '代理客户端安装标准教程 — 全平台官方源校验与安全初始化',
    h1: '代理客户端安装全平台教程：安全下载、架构选择与首次启动检查',
    description: '手把手指导 Windows、macOS、Android、iOS、Linux 与 OpenWrt 用户从唯一官方仓库正确安装正版代理客户端。',
    primaryKeyword: '客户端安装教程',
    answer: '安全安装代理客户端的核心步骤只有三步：① 在本站 [客户端实体库](/clients/) 确认对应系统的主流维护版本（如 Windows/Mac 首选 Clash Verge Rev 或 v2rayN，Android 选 v2rayNG/FlClash，iOS 用 Shadowrocket）；② 严格核对芯片架构（Windows 选 `x64`、Mac 选 Apple Silicon `arm64` 或 Intel `x64`、Android 选 `arm64-v8a`）；③ 仅从官方 GitHub Releases 或 App Store 下载。',
    conditions: ['切勿从搜索引擎竞价广告站或未知群文件下载安装包。'],
    sections: [
      {
        heading: '各平台安装包后缀对照表',
        body: ['下载前看清文件名后缀，避免下载错架构打不开：'],
        bullets: [
          'Windows：优先选 `.exe` 安装包或 `.7z`/`.zip` 绿色便携包（常见架构为 `x64`）。',
          'macOS：Apple M1/M2/M3/M4 芯片务必下载 `aarch64` / `arm64` 后缀的 `.dmg`；老款 Intel Mac 下载 `x64` / `x86_64`。',
          'Android：绝大部分现代手机选择 `arm64-v8a.apk` 或 `universal.apk`。',
          'Linux：Ubuntu/Debian 选 `.deb`，Fedora/RHEL 选 `.rpm`，通用桌面选 `.AppImage`（赋予执行权限运行）。',
        ],
      },
    ],
    faq: [{ q: '安装完 Clash Verge Rev 后需要再额外单独去下载 Mihomo 内核吗？', a: '不需要！Clash Verge Rev、FlClash、Hiddify、Karing 的官方发布包里均已直接打包内置了对应内核，安装完直接导入订阅即可使用。' }],
    related: [
      { title: '六大平台客户端实体库', href: '/clients/', tag: '官方源' },
      { title: '机场订阅导入教程', href: '/guides/subscription-setup/', tag: '下一步' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'subscription-setup',
    title: '机场订阅设置教程 — 通用导入、自动更新与格式转换安全提醒',
    h1: '机场订阅怎么导入客户端？通用流程、自动刷新设置与防泄露指南',
    description: '详解如何从机场仪表盘获取并导入订阅地址到 Clash、v2rayN 与 Shadowrocket，设置合理更新间隔并防范订阅泄露。',
    primaryKeyword: '机场订阅教程',
    answer: '导入订阅的标准做法是：登录机场官网面板 → 找到「一键导入」或「复制订阅地址」 → 若使用 Clash Verge Rev/FlClash 请复制 Clash 专用格式；若使用 v2rayN/v2rayNG/Shadowrocket 请复制通用订阅 → 打开客户端「订阅 / 配置」页粘贴链接并更新。同时建议在订阅设置中开启「每 12–24 小时自动更新」，确保节点入口变更时自动同步。',
    conditions: ['仅支持专属客户端的机场（如隐形人、飞猫云等）无订阅链接，请直接下载官网专属客户端登录即可。'],
    sections: [
      {
        heading: '导入订阅后不生效的三个细节检查',
        body: ['新手常忽略的最后一公里：'],
        bullets: [
          '导入配置后还必须**点击选中激活该配置文件**（不能只拉取下来却还停留在默认空白配置）。',
          '更新间隔别设太短（例如每 10 分钟），否则极易触发订阅服务器的 HTTP 403 频控。',
          '如果官网「一键导入」唤起客户端失败，请直接复制完整网址回客户端里手动新建配置粘贴。',
        ],
      },
    ],
    faq: [{ q: '我的机场只给了通用订阅（vless:// 或 base64），可以导入 Clash Verge Rev 吗？', a: '新版 Clash Verge Rev、Karing 与 Hiddify 均增强了对通用订阅的自动识别能力；若导入仍提示 YAML 格式错误，先确认机场后台是否提供「Clash 订阅」专用链接按钮。' }],
    related: [
      { title: '订阅更新失败排查', href: '/troubleshooting/subscription-failed/', tag: '排障' },
      { title: '订阅 HTTP 200 空内容解决', href: '/troubleshooting/subscription-http-200-empty/', tag: '空节点' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'clash-config',
    title: 'Clash 配置知识精讲 — YAML 结构、Proxies、策略组与 Rules',
    h1: '看懂 Clash / Mihomo YAML 配置文件：端口、DNS、策略组与规则结构',
    description: '带您读懂机场下发的 Clash YAML 配置文件核心段落，掌握手动修改混合端口、配置独立 AI 策略组与覆写排障能力。',
    primaryKeyword: 'Clash 配置知识',
    answer: '一份标准 Clash/Mihomo 配置文件（YAML 格式）核心由五大段落组成：基础端口与模式（`mixed-port`、`mode: rule`、`ipv6`）、DNS 引擎（`dns`）、节点列表（`proxies`）、策略分组（`proxy-groups`）以及分流规则（`rules`）。理解这些字段的缩进与优先级，是排查规则误放行、端口冲突与 DNS 错误的基础。',
    conditions: ['YAML 语法对空格缩进极其敏感，手动修改或写覆写时严禁混用 Tab 制表符。'],
    sections: [
      {
        heading: '五大核心字段速览',
        body: ['排障时最常检查的配置块：'],
        bullets: [
          '`mixed-port: 7897`：HTTP 与 SOCKS5 混合监听端口，若遇端口冲突可改这里。',
          '`dns: { enable: true, enhanced-mode: fake-ip }`：控制客户端 DNS 接管与防泄漏的核心开关。',
          '`proxy-groups`：包含 `select`（手动选点）、`url-test`（自动测速最低延迟）和 `fallback`（故障自动回退）。',
          '`rules`：按从上到下顺序逐条匹配，最后通常以 `MATCH,Proxy` 兜底。',
        ],
      },
    ],
    faq: [{ q: '直接手改订阅下载下来的 YAML 文件后，下次更新订阅会被覆盖掉吗？', a: '会的！因此不要直接去改原始订阅文件，在 Clash Verge Rev 中应使用「覆写（Merge / Script）」功能把您的自定义规则叠加进去，这样每次更新订阅后依然自动生效。' }],
    related: [
      { title: 'Mihomo 使用指南', href: '/guides/mihomo-guide/', tag: 'Mihomo' },
      { title: '分流规则原理', href: '/guides/routing-rules/', tag: '规则' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'shadowrocket-guide',
    title: 'Shadowrocket（小火箭）使用指南 — 订阅、连通性测试与分流配置',
    h1: 'Shadowrocket（小火箭）完全使用指南：订阅添加、全局路由与排障设置',
    description: 'iPhone/iPad 小火箭日常使用与排障手册：掌握全局路由（配置 vs 代理）、连通性测试（PING vs HTTPS）以及订阅自动更新设置。',
    primaryKeyword: 'Shadowrocket 使用指南',
    answer: '在 iOS 端使用 Shadowrocket（小火箭）时，最核心的正确配置是把主界面「全局路由」设置为 **配置（Config）**（不要长期设成「代理」，否则访问国内 App 都会绕远），并在「设置 → 订阅」打开「打开时更新」。测速时请进入「设置 → 延迟测试方法」将默认的 TCP 改为 **CONNECT（HTTPS/HTTP 延迟）**，才能反映真实可用性。',
    conditions: ['仅从海外区 App Store 个人账号购买正版并保持最新版以支持 Hysteria 2 与 VLESS-Reality。'],
    sections: [
      {
        heading: '小火箭高频排障三项设置',
        body: ['遇到掉线或测速不准时重点检查：'],
        bullets: [
          '测速绿色但打不开网页：把延迟测试方法从 TCP 改回 CONNECT 实测节点是否真通。',
          '更新订阅报 403/失败：打开订阅条目关闭或开启「通过代理更新」，或更换 User-Agent。',
          '开启「按需连接」断流：若不需要锁死永远后台挂着，建议先关闭按需连接以减少 Wi-Fi/5G 切换假死。',
        ],
      },
    ],
    faq: [{ q: '小火箭界面里「配置（Config）」和「代理（Proxy）」有什么区别？', a: '选「配置」表示按分流规则走（国内直连、海外走节点）；选「代理」相当于全局模式，所有流量不分青红皂白全部推给海外节点。日常请始终使用「配置」。' }],
    related: [
      { title: 'Shadowrocket 实体档案', href: '/clients/shadowrocket/', tag: '档案' },
      { title: 'iOS 网络故障专篇', href: '/troubleshooting/ios-network/', tag: 'iOS' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'v2rayn-guide',
    title: 'v2rayN 使用指南 — 核心切换、路由模式与系统代理设置',
    h1: 'v2rayN 完全使用指南：多核心调度、真连接测速与 Tun 模式排障',
    description: '桌面端经典工具 v2rayN 实操教程：分清系统代理（自动配置 vs 清除）、Tun 模式、多核心（Xray/sing-box）以及真连接测试。',
    primaryKeyword: 'v2rayN 使用指南',
    answer: 'v2rayN 适合管理通用订阅与单节点分享链接。使用时务必注意底部状态栏两个关键下拉项：**系统代理**选「自动配置系统代理」（不用时选清除），**路由**选「绕过大陆（Bypass mainland）」。测速时请使用 **「测试服务器真连接延迟 (`Ctrl+R`)」** 而非单纯 `Tcping`，才能一眼识别假通节点。',
    conditions: ['开启底部「Tun 模式」前需以管理员身份启动 v2rayN。'],
    sections: [
      {
        heading: 'v2rayN 新手常见报错处理',
        body: ['三个关键细节：'],
        bullets: [
          '导入机场 Clash 链接节点数为 0：在机场后台改复制「通用订阅（Base64）」地址。',
          '提示无法启动 Core：检查电脑是否安装了对应 .NET 运行库，且 xray.exe 未被杀毒隔离。',
          '时间校验报错（VMess/TLS）：校准 Windows 系统时间后按 `Ctrl+R` 重测。',
        ],
      },
    ],
    faq: [{ q: 'v2rayN 里按 `Ctrl+P` (Tcping) 和 `Ctrl+R` (真连接) 有什么区别？', a: 'Tcping 只测入口 TCP 端口握手，即使落地已断线也显示几毫秒；真连接则穿过代理节点实际请求一次 `gstatic.com/generate_204`，结果远比 Tcping 可信。' }],
    related: [
      { title: 'v2rayN 实体档案', href: '/clients/v2rayn/', tag: '档案' },
      { title: '客户端无法启动修复', href: '/troubleshooting/client-wont-start/', tag: '排障' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'mihomo-guide',
    title: 'Mihomo 使用指南 — 内核特性、Sniffer 嗅探与 DNS 覆写要点',
    h1: 'Mihomo（原 Clash.Meta）核心使用指南：Sniffer、Geodata 与 TUN 调优',
    description: '面向 Clash Verge Rev、FlClash、OpenClash 用户的 Mihomo 内核调优指南，解析域名嗅探 Sniffer、Geodata 自动更新与 TUN Stack 选择。',
    primaryKeyword: 'Mihomo 使用指南',
    answer: 'Mihomo 是当前 Clash 图形端背后真正处理流量的核心引擎。提升其稳定性最核心的三个配置项是：**① 开启 `sniffer` 流量嗅探**（解决部分设备或软件绕过 DNS 直接用 IP 发请求导致分流失效的问题）；**② 开启 `geodata-mode` 或 RuleSet 规则集自动更新**；**③ 在 Windows/Linux TUN 模式下优先测试 `mixed` 或 `system` 网络栈**。',
    conditions: ['修改配置覆写前请保留原配置文件副本以便出错回滚。'],
    sections: [
      {
        heading: 'Mihomo 常见配置冲突避免',
        body: ['平稳升级与运行要点：'],
        bullets: [
          '不要把十年前老旧 Clash 的失效策略或已移除的 `experimental` 字段直接生搬硬套进新版 Mihomo。',
          '使用 Rule-Providers（规则集）替代在主配置塞进上万条静态规则，可大幅减少配置文件解析内存与启动时间。',
        ],
      },
    ],
    faq: [{ q: 'Sniffer（域名嗅探）在什么情况下特别有用？', a: '当您使用软路由或手机接管部分应用（这些应用自己内置了硬编码 IP 或忽略系统 DNS 直接连 IP）时，开启 Sniffer 能从 TLS ClientHello 里把真实访问域名提取出来，让分流规则重新准确命中。' }],
    related: [
      { title: 'Mihomo 内核实体档案', href: '/clients/mihomo/', tag: '档案' },
      { title: 'Clash 配置知识', href: '/guides/clash-config/', tag: 'YAML' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'routing-rules',
    title: '分流规则原理 — Rule、Global、Direct 与 RuleSet 机制',
    h1: '代理分流规则原理详解：为什么平时要用 Rule 模式而非 Global 全局',
    description: '剖析客户端如何决定一条请求走国内直连、代理节点还是拒绝广告，教你理解规则匹配顺序与 AI 分组策略。',
    primaryKeyword: '分流规则原理',
    answer: '代理软件三大核心模式中：**Direct** 是全部直连不走节点；**Global** 是全部流量强行绕远走海外节点（会拖慢国内视频、网银且浪费大量套餐流量）；**Rule（规则模式）** 则是通过内置或远程规则集（如 GeoIP CN、Domain-Suffix）精准判定——国内站点毫秒级本地直连，海外与 AI 站点自动走指定策略组节点。',
    conditions: ['规则是按「自上而下、首条命中即停止」原则匹配的，自定义直连/代理规则必须插在顶部。'],
    sections: [
      {
        heading: '理解规则匹配的三层防线',
        body: ['典型流量进入客户端后按此顺序判定：'],
        bullets: [
          '1. 精准域名规则（DOMAIN / DOMAIN-SUFFIX）：如 `openai.com` → 走指定 AI 节点组；`taobao.com` → `DIRECT`。',
          '2. 国家 IP 归属规则（GEOIP,CN）：若域名没在规则里，客户端解析出目标 IP 属于中国大陆 → `DIRECT`。',
          '3. 最终兜底规则（MATCH）：未命中前面任何规则的冷门海外网站 → 自动送往主代理组。',
        ],
      },
    ],
    faq: [{ q: '打开一个冷门新海外学术网站发现很慢，怎么确认它到底走了没走代理？', a: '在客户端「连接 (Connections)」界面搜索该网站域名，如果策略列显示为 `DIRECT`，说明被错当成直连或漏了规则，手动把该域名加入自定义代理规则顶部即可。' }],
    related: [
      { title: 'Clash 配置知识', href: '/guides/clash-config/', tag: 'YAML' },
      { title: 'DNS 解析原理', href: '/network/dns-principles/', tag: 'DNS' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'tun-mode',
    title: 'TUN 模式知识指南 — 虚拟网卡原理、权限与系统代理对比',
    h1: '什么是 TUN 模式？虚拟网卡底层原理、适用场景与耗能权衡',
    description: '全面对比代理客户端的「系统代理」与「TUN 模式」：什么时候必须开 TUN，为什么需要管理员/服务模式权限。',
    primaryKeyword: 'TUN 模式知识',
    answer: '「系统代理」仅是一个被动提示，只对主动读取系统设置的应用（Chrome/Edge）有效；而 **TUN 模式** 会在操作系统内核创建一个真实可见的虚拟网卡并接管默认路由，从而强制捕获终端命令行（Git/npm/curl）、UWP 微软商店应用、桌面游戏及不认系统代理的第三方软件的所有 TCP/UDP 流量。',
    conditions: ['开启 TUN 模式在 Windows 需要服务模式或管理员权限，且一般建议关闭冲突的其他 VPN/加速器。'],
    sections: [
      {
        heading: '系统代理 vs TUN 模式选型速查',
        body: ['按需切换，不必盲目全开：'],
        bullets: [
          '日常只用浏览器：开「系统代理」即可，零驱动依赖、无需管理员权限、对公司内网冲突最小。',
          '开发编程（终端/Docker/IDE 插件）或非浏览器桌面程序联网：开启「TUN 模式」。',
        ],
      },
    ],
    faq: [{ q: '开了 TUN 模式之后还要同时开着「系统代理」开关吗？', a: '不需要！开启 TUN 后所有流量已在网卡层被自动截获，同时开系统代理属于多余的二次转发，建议在用 TUN 时顺手关掉系统代理开关。' }],
    related: [
      { title: 'TUN 模式启动失败修复', href: '/troubleshooting/tun-mode-failed/', tag: '修复' },
      { title: 'Clash Verge 连接故障', href: '/troubleshooting/clash-verge/', tag: 'CVR' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'system-proxy',
    title: '系统代理设置指南 — HTTP/SOCKS 端口监听与绕过列表配置',
    h1: '系统代理（System Proxy）工作原理、端口对齐与内网绕过设置',
    description: '详解系统代理在 Windows 与 macOS 中的工作方式，如何排查端口不一致导致的 Connection refused 及保留内网地址直连。',
    primaryKeyword: '系统代理设置',
    answer: '启用「系统代理」后，客户端会在系统网络设置里自动填入 `127.0.0.1` 及混合监听端口（如 Clash Verge Rev 默认 `7897`、v2rayN 默认 `10808`），同时写入一串绕过列表（Bypass，如 `localhost;127.*;192.168.*;10.*`）确保访问路由器管理后台与局域网设备时不经过代理。',
    conditions: ['退出代理软件前若遇异常崩溃，需进入系统代理设置手动关闭开关才能恢复正常网页访问。'],
    sections: [
      {
        heading: '系统代理排障要点',
        body: ['常见问题的预防：'],
        bullets: [
          '确保浏览器插件（SwitchyOmega）的端口与客户端混合端口一模一样，或直接让插件选择「使用系统代理」。',
          '确保 Bypass 绕过列表中包含了本地内网段（如 `192.168.*`、`*.local`），防止打开公司内网或路由器后台报错。',
        ],
      },
    ],
    faq: [{ q: '为什么重启电脑后系统代理自动打开了但软件没开，导致上不了网？', a: '因为客户端没有开启「开机自启」，或者上次关机前没有先关闭代理软件。建议在软件中关闭系统代理后再退出，或者排查自启设置。' }],
    related: [
      { title: '系统代理冲突解决', href: '/troubleshooting/system-proxy-conflict/', tag: '冲突' },
      { title: '端口占用排查', href: '/troubleshooting/port-conflict/', tag: '端口' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'client-upgrade',
    title: '客户端版本升级指南 — 内核变更备份、配置迁移与回退策略',
    h1: '代理客户端升级注意事项：备份本地配置、识别停更软件与平滑迁移',
    description: '防止升级新版本后配置文件失效或断网：教你做好升级前备份、从已停更的 Clash for Windows 安全迁移至 Clash Verge Rev。',
    primaryKeyword: '客户端版本升级',
    answer: '代理客户端及底层内核（Mihomo / sing-box / Xray）迭代迅速，大版本升级有时会废弃旧配置字段（例如 sing-box 1.11 升 1.12 或旧 CFW 迁移至 Clash Verge Rev）。安全升级的黄金原则是：**升级前先导出/备份配置文件夹、保持原有可用安装包留底、先升级客户端再更新一次机场订阅**。',
    conditions: ['如使用已停止维护的旧软件（如原版 Clash for Windows / Clash for Android），请迁移至活跃维护的 Clash Verge Rev / FlClash / Clash Meta for Android。'],
    sections: [
      {
        heading: '从旧版客户端迁移四步走',
        body: ['零断网平滑过渡：'],
        bullets: [
          '先到机场官网复制好最新的有效订阅链接保存。',
          '下载正版新客户端，先导入订阅测试连通性（此时暂不卸载旧软件，但不要同时运行两个）。',
          '确认新客户端工作顺畅后，再完整卸载旧软件并清理其残留系统代理。',
        ],
      },
    ],
    faq: [{ q: '软件提示有新版本更新时，在软件内点自动更新安全吗？', a: '前提是您的软件本身是从官方 GitHub 正版安装的，软件内建更新器会拉取官方 GitHub Releases；如果网络环境拉取 GitHub 安装包超时，手动挂着现有代理去官网下载覆盖安装是最稳妥的做法。' }],
    related: [
      { title: '全部客户端官方源列表', href: '/clients/', tag: '客户端' },
      { title: '客户端无法启动修复', href: '/troubleshooting/client-wont-start/', tag: '修复' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'speedtest-method',
    title: '客户端节点测速正确方法 — URL-Test 延迟与真实下载对比',
    h1: '如何在自己电脑上正确测试节点速度？区分延迟测试与真实下载测试',
    description: '手把手教您在 Clash Verge Rev、v2rayN 和 Shadowrocket 中选择正确的测速接口，并正确测量晚高峰单节点真实吞吐。',
    primaryKeyword: '节点测速方法',
    answer: '客户端内置的「闪电测速」只测量几十字节请求的响应延迟（ms），并不能测出下载带宽（MB/s）。正确的个人节点测试分为两步：**① 使用 URL-Test（`cp.cloudflare.com/generate_204`）筛选出延迟最低且真连通的 3–5 个候选节点；② 逐个切换选中后，在浏览器通过 Speedtest 或大文件拉取实测 10–20 秒稳态下载速度**（注意测试会消耗对应套餐流量）。',
    conditions: ['避免同时点击全量几十上百个节点频繁测速，既耗流量又容易把路由器 NAT 表或订阅风控拉满。'],
    sections: [
      {
        heading: '测速时的三个流量与精度注意项',
        body: ['避免无效浪费：'],
        bullets: [
          '用 4K 视频播放统计或小体积测试文件验证 10 秒即可，跑一次完整千兆 Speedtest 多线程可能直接耗掉 1GB–2GB 流量。',
          '测试 AI/流媒体用时，优先在无痕窗口实测能否正常加载页面，而非只看毫秒值。',
        ],
      },
    ],
    faq: [{ q: '用测速网站 Speedtest 测出来的节点速度为什么比平时下载快很多？', a: '因为 Speedtest 默认采用多线程并发测压以压榨物理线路峰值，而普通网盘下载或单路视频流多为单线程，受限于 TCP 延迟积，实际体验通常接近单线程测速。' }],
    related: [
      { title: 'Mbps 与 MB/s 换算工具', href: '/tools/bandwidth-converter/', tag: '工具' },
      { title: '节点测速方法论', href: '/network/speedtest/', tag: '原理' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'network-diagnostics',
    title: '网络诊断方法总览 — 四层定位法排除节点与系统故障',
    h1: '代理网络故障系统诊断方法：四层排除法定位根因',
    description: '掌握通用网络工程师诊断思维：从物理链路层、本地操作系统层、客户端规则与 DNS 层，到远程节点与上游服务商层的系统排障路径。',
    primaryKeyword: '网络诊断方法',
    answer: '解决一切代理网络故障的高效思维模型是**「自底向上四层排除法」**：① 物理与本地层（关代理百度能不能开？手机热点能不能连？）；② 系统权限与时间层（系统时钟准不准？端口有没有被占用？）；③ 客户端解析与分流层（Fake-IP/DoH 冲不冲突？是否错设 Direct？）；④ 外部订阅与服务商层（剩余流量够不够？HTTP 状态码是多少？）。',
    conditions: ['每次只改一个变量并验证效果，切忌同时胡乱修改十几个设置。'],
    sections: [
      {
        heading: '四层排障工作流对应工具',
        body: ['结合本站站内工具使用：'],
        bullets: [
          '症状不明时：先走一遍「8 步交互式故障诊断中心」。',
          '有报错日志时：先用「日志脱敏工具」安全提取报错，再用「错误代码查询」匹配修复指南。',
          '核对基本步骤：按照「断网自查六步核对清单」逐条勾选完成。',
        ],
      },
    ],
    faq: [{ q: '排障过程中什么时候需要重启电脑？', a: '绝大多数规则修改只需在客户端内点击「重启内核」即可；只有在 Windows 执行过 `netsh winsock reset`、卸载过冲突加速器驱动或刚安装好系统级虚拟网卡驱动无效时，才需要完整重启操作系统。' }],
    related: [
      { title: '8 步故障诊断中心', href: '/diagnose/', tag: '核心入口' },
      { title: '断网自查六步清单', href: '/tools/checklist/', tag: '清单' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'multi-device',
    title: '多设备使用指南 — 局域网共享、软路由接管与配置同步',
    h1: '多设备使用代理网络指南：电脑手机共享、局域网允许接入与软路由方案',
    description: '在家里或工作室有电脑、手机、平板、电视盒子甚至 Switch/PS5 时，如何低成本高效让全部设备稳定接入代理网络。',
    primaryKeyword: '多设备使用指南',
    answer: '多设备同时接入代理主要有三种部署方式：① **独立客户端各自导入**（适合设备总数 3–5 台且套餐不限设备数）；② **局域网共享 Allow LAN**（在主力电脑/软路由开启允许局域网连接，将电视/游戏机的网关或 HTTP 代理指向电脑内网 IP:端口）；③ **OpenWrt 软路由透明代理**（全家 Wi-Fi 下所有设备零配置自动分流）。',
    conditions: ['使用软路由透明代理或各自独立导入时，务必确认所选机场支持第三方订阅链接（避开仅专属客户端机场）。'],
    sections: [
      {
        heading: '开启电脑「允许局域网连接」的三个关键条件',
        body: ['让手机或主机借用电脑代理：'],
        bullets: [
          '在 Clash Verge Rev / v2rayN 设置中打开 `Allow LAN（允许局域网连接）`。',
          '确保 Windows 防火墙放行混合端口（如 7897）的专用局域网入站访问。',
          '手机/主机的 Wi-Fi 高级代理设置填入电脑的局域网 IP（如 `192.168.1.105`）和该端口号（仅支持普通网络接管，电脑关机后即断开）。',
        ],
      },
    ],
    faq: [{ q: '把家里的电脑和平板同时连进软路由算占用 2 台设备数吗？', a: '在网关透明代理模式下，所有局域网设备都通过路由器这一个代理客户端向外建连，通常在机场面板后台仅体现为同一路由器出口 IP 并发，不会因为多一台电视或平板而被判多地登录踢线。' }],
    related: [
      { title: 'OpenClash 软路由客户端', href: '/clients/openclash/', tag: '软路由' },
      { title: '多设备机场推荐', href: '/recommend/multi-device/', tag: '选型' },
    ],
  },
  {
    pillar: 'guides',
    slug: 'log-analysis',
    title: '网络日志分析指南 — 从 Debug 日志定位 DNS、TLS 与超时',
    h1: '客户端网络日志分析教程：读懂 Mihomo / Xray 常见报错关键字',
    description: '教你打开客户端日志面板并从滚屏信息里瞬间提取真正有用的错误关键词，并提醒发帖求助前先做敏感信息脱敏。',
    primaryKeyword: '网络日志分析',
    answer: '当网页打不开且页面仅显示模糊错误时，客户端「日志 (Logs)」面板才藏着真正答案。将日志级别临时调为 `Info` 或 `Warning/Error` 后刷新出错网页，重点盯住四类英文关键字：`timeout`（超时）、`refused`（端口未开）、`reset / EOF`（拆线/并发）、`lookup / DNS`（解析异常）。根据这些词汇即可在本站词典中精准定位对策。',
    conditions: ['日常排障结束后可将日志级别调回 `Info` 或 `Warning`，避免 `Debug` 高频输出占用磁盘和 CPU。'],
    sections: [
      {
        heading: '常见日志关键字速查对照',
        body: ['看到这些英文就对号入座：'],
        bullets: [
          '`bind: address already in use` → 本地端口被其他软件占用了。',
          '`tls: handshake failure` / `x509` → 系统时间偏差或证书握手异常。',
          '`dial tcp ...: i/o timeout` → 目标端口无响应或 IPv6 阻塞。',
          '`using DIRECT` → 请求压根没走节点，检查分流规则。',
        ],
      },
    ],
    faq: [{ q: '把日志发给客服或发到交流群前要注意什么？', a: '如果报错日志里正好打印出了您的订阅链接（含 `token=`）或节点真实服务器 UUID/密码，直接发送相当于公开送出账号凭据！务必先使用本站的「日志敏感信息脱敏工具」一键抹除后再发送。' }],
    related: [
      { title: '日志敏感信息本地脱敏工具', href: '/tools/log-sanitizer/', tag: '脱敏' },
      { title: '网络错误代码查询词典', href: '/tools/error-codes/', tag: '词典' },
    ],
  },
];
