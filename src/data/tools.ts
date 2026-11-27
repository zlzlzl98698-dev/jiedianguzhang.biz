export interface ToolDefinition {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: '计算工具' | '查询词典' | '本地实用';
  widgetKind: 'calc' | 'lookup' | 'compare';
  widgetMode: string;
  howToUse: string[];
  basis: string;
  example: string;
  faq: { q: string; a: string }[];
  relatedLinks: { title: string; href: string; description: string }[];
}

export const TOOLS_LIST: ToolDefinition[] = [
  {
    slug: 'traffic-calculator',
    title: '代理流量消耗计算器 — 估算每月所需 GB 额度',
    shortTitle: '流量消耗计算器',
    description: '根据每日 1080P/4K 视频播放时长、AI 对话频率与代码/网盘同步需求，估算每月代理流量消耗并匹配合理套餐。',
    category: '计算工具',
    widgetKind: 'calc',
    widgetMode: 'traffic',
    howToUse: ['输入您每日看 YouTube/Netflix 等流媒体的预估小时数。', '填写每日使用 ChatGPT/Claude 等网页及 API 次数。', '如有同步网盘或拉取镜像习惯，补充每月固定下载量（GB）。'],
    basis: '按行业常规码率估算：1080P 流媒体约 1.5GB/小时，4K 视频约 7.0GB/小时，常规文字 AI 每次交互约 4MB 含页面静态资源加载。实际消耗会受视频压缩编码（AV1/VP9/H.264）与节点倍率影响。',
    example: '若每天看 1 小时 1080P 视频（约 45GB/月）加上日常 AI 办公与网页浏览（约 12GB/月），总消耗约 57GB/月，选择 60–100GB/月入门年付或 150GB 月付即可从容覆盖。',
    faq: [
      { q: '为什么实际后台扣除的流量比计算结果多一倍？', a: '请检查所用节点是否带有 2x 或更高倍率标签（例如部分专线落地标注 ×2 倍率），高倍率节点会将实际字节数乘以倍率扣除。' },
      { q: '开启全局模式会显著增加代理流量吗？', a: '是的。全局模式会让国内视频、系统更新和网盘下载全部走代理隧道消耗流量，建议日常保持规则分流（Rule）模式。' },
    ],
    relatedLinks: [
      { title: '节点倍率计算器', href: '/tools/multiplier-calculator/', description: '计算 2x/5x 倍率对可用流量的实际压缩' },
      { title: '流量计算与计费周期说明', href: '/pricing/billing-cycle/', description: '区分每月重置与年付一次性总额' },
    ],
  },
  {
    slug: 'monthly-cost',
    title: '套餐月均成本计算器 — 折算年付/季付实际月花费',
    shortTitle: '套餐月均成本计算器',
    description: '输入套餐总价、付费月数与优惠码折扣，准确核算年付或两年付折合月均花费，避免把折算价误认为单月月付价。',
    category: '计算工具',
    widgetKind: 'calc',
    widgetMode: 'monthly-cost',
    howToUse: ['输入商品标称总价（如光速云轻量版 ¥99）。', '填写包含的月数（年付填 12，季付填 3）。', '如可叠加 8 折优惠码，折扣填写 80；不打折保持 100。'],
    basis: '折合月均成本 =（标称总价 × 折扣比例）÷ 周期总月数。该结果仅反映资金摊销水平，不代表可以按此单价单月购买。',
    example: '光速云极速版 ¥25/月若选择年付 8 折（25 × 12 × 0.8 = ¥240），折合月均成本为 ¥20.00/月，但需一次性支付 ¥240。',
    faq: [
      { q: '宣传的「8元/月」为什么进去买要 99 元？', a: '这是业界常见年付折算标价法（¥99÷12 ≈ ¥8.25/月）。本站所有评测均会明确区分「年付折合价」与「普通月付价」。' },
    ],
    relatedLinks: [
      { title: '年付机场风险与成本分析', href: '/pricing/annual/', description: '评估年付折扣与资金锁定风险' },
      { title: '每 GB 成本计算器', href: '/tools/cost-per-gb/', description: '进一步横向比较不同档位的流量单价' },
    ],
  },
  {
    slug: 'cost-per-gb',
    title: '每 GB 流量成本计算器 — 横向比较套餐真实单价',
    shortTitle: '每 GB 成本计算器',
    description: '核算任意月付、年付或一次性不限时流量包的每 GB 实际支出，帮助识别高性价比套餐与单价倒挂陷阱。',
    category: '计算工具',
    widgetKind: 'calc',
    widgetMode: 'cost-per-gb',
    howToUse: ['输入实付金额与标称 GB 数值。', '如果属于包年但每月重置流量（例如年付 ¥99 每月 69GB），勾选按月重置并填写 12 个月。', '如果属于一次性不限时包或全年总额度包（例如 ¥20 全年共 600GB），取消勾选按月重置。'],
    basis: '按月重置年付：总流量 = 月流量 × 12；一次性不限时包或总包：总流量 = 标称流量。每 GB 成本 = 支付总价 ÷ 周期内可支配总流量。',
    example: '星岛梦不限时 100G 售价 ¥100，合 ¥1.00/GB；而月付 150G 售价 ¥25，若每月用满合 ¥0.17/GB。因此不限时包适合低频备用，日常高频仍应选周期重置套餐。',
    faq: [
      { q: '为什么有些机场高价档位每 GB 反而更贵？', a: '部分套餐高档位附加了企业独享 IP 或低拥塞配额（如定制专线 ¥680/500GB），其定价体现的是带宽独占与原生 IP 成本，而非纯流量走量。' },
    ],
    relatedLinks: [
      { title: '不限时机场套餐适用分析', href: '/pricing/non-expiring/', description: '不限时流量包的回本周期模型' },
      { title: '32 家机场套餐性价比对比', href: '/pricing/cost-comparison/', description: '同价位品牌单价横向对照' },
    ],
  },
  {
    slug: 'multiplier-calculator',
    title: '节点倍率计算器 — 换算 0.5x/2x/5x 节点真实可用流量',
    shortTitle: '节点倍率计算器',
    description: '根据套餐剩余流量与所选节点的流量倍率，快速换算实际可下载传输的数据体积。',
    category: '计算工具',
    widgetKind: 'calc',
    widgetMode: 'multiplier',
    howToUse: ['输入面板当前剩余可用流量（GB）。', '输入节点名称旁标注的倍率数字（如 1、1.5、2 或 0.5）。'],
    basis: '实际可传输流量 = 剩余账面流量 ÷ 节点倍率。当倍率为 0.5x 时，100GB 账面流量可传输 200GB 数据；当倍率为 2x 时，仅可传输 50GB 数据。',
    example: '部分高成本 IPLC 或原生家宽落地节点可能设置 2x–3x 倍率。若您有 150GB 流量且全程挂在 2x 节点看 4K 视频，实际仅能承载 75GB 下载量。',
    faq: [
      { q: '所有机场节点默认都是 1 倍吗？', a: '不一定。部分品牌（如光速云极速版、星岛梦、无忧链接、唯兔云）在资料中明确全线 1 倍流量，但其他未注明的服务商可能在冷门高价地区启用 1.5x–5x 倍率，请以客户端节点名称后缀为准。' },
    ],
    relatedLinks: [
      { title: '线路倍率原理详解', href: '/network/multiplier/', description: '为什么专线与特定落地会设倍率' },
      { title: '流量消耗计算器', href: '/tools/traffic-calculator/', description: '先估算您的基础月度流量需求' },
    ],
  },
  {
    slug: 'bandwidth-converter',
    title: 'Mbps 与 MB/s 换算工具 — 看懂测速截图与下载速率',
    shortTitle: 'Mbps 与 MB/s 换算工具',
    description: '在带宽比特速率（Mbps）与文件下载字节速率（MB/s）之间实时双向换算，准确解读机场测速截图数值。',
    category: '计算工具',
    widgetKind: 'calc',
    widgetMode: 'bandwidth',
    howToUse: ['在左侧输入宽带或测速工具显示的 Mbps 数值（如 500 Mbps），或直接在右侧输入下载器显示的 MB/s 数值。'],
    basis: '网络传输速率以比特（bit）为单位，文件大小与浏览器下载以字节（Byte）为单位，换算基准为 1 Byte = 8 bits（即 1 MB/s = 8 Mbps）。',
    example: '测速表记录香港节点下载 529 Mbps，除以 8 后对应理论文件下载峰值约 66.1 MB/s；MiaoKo 测速截图右侧直接显示的「平均速度 42.75MB」即指 42.75 MB/s（约合 342 Mbps）。',
    faq: [
      { q: '为什么我 1000M 宽带测速只有 400Mbps？', a: '跨境代理吞吐受本地宽带国际出口、单线程 vs 多线程并发、加密算法 CPU 占用以及服务器端口共享负载影响，无法按本地内网跑满来等同预期。' },
    ],
    relatedLinks: [
      { title: '节点测速方法论', href: '/network/speedtest/', description: '单线程与多线程测速区别解析' },
      { title: '节点速度慢排查指南', href: '/troubleshooting/slow-speed/', description: '排查本地网卡、线程与加密瓶颈' },
    ],
  },
  {
    slug: 'http-status',
    title: '订阅 HTTP 状态码查询 — 快速定位 200 空内容 / 403 / 404 / 502',
    shortTitle: 'HTTP 状态码查询',
    description: '检索订阅更新与客户端面板通信过程中常见的 HTTP 状态码，明确错误发生在客户端、WAF 防火墙还是机场面板后端。',
    category: '查询词典',
    widgetKind: 'lookup',
    widgetMode: 'http-status',
    howToUse: ['在搜索框中输入客户端报错的数字状态码（如 403、404、502 或 200）。', '对照常见原因与快速修复建议执行排查。'],
    basis: '基于 HTTP/HTTPS 订阅拉取标准状态语义与常见机场面板（V2Board / SSPanel / Xboard）及 Cloudflare WAF 拦截特征整理。',
    example: '收到 HTTP 403 不代表机场跑路，最常见原因只是 Cloudflare 拦截了默认 User-Agent 或订阅请求太频繁触发了限流。',
    faq: [
      { q: 'HTTP 200 为什么还会更新失败或没节点？', a: 'HTTP 200 仅代表网络层面成功收到响应体，常见于流量耗尽后服务器下发了空列表，或订阅格式（Clash YAML vs Base64）与当前软件不匹配。' },
    ],
    relatedLinks: [
      { title: '订阅更新失败总指南', href: '/troubleshooting/subscription-failed/', description: '完整订阅链路排查步骤' },
      { title: '订阅 403 错误解决', href: '/troubleshooting/subscription-403/', description: 'UA 修改与代理拉取方法' },
    ],
  },
  {
    slug: 'error-codes',
    title: '代理网络错误代码查询词典 — Timeout / Refused / Reset / DNS',
    shortTitle: '网络错误代码查询',
    description: '针对 Clash/Mihomo、Xray/v2rayN、sing-box 日志中出现的英文报错进行中文解释与逐项排查指引。',
    category: '查询词典',
    widgetKind: 'lookup',
    widgetMode: 'error-codes',
    howToUse: ['复制客户端日志里的英文关键报错词（如 timeout、refused、reset、NXDOMAIN）。', '在输入框实时过滤查看释义与对应排障文章。'],
    basis: '结合 TCP/IP 协议栈状态机（SYN/RST/FIN）、TLS 1.2/1.3 握手阶段以及本地监听 Socket 绑定错误汇总。',
    example: '遇到 `bind: address already in use` 说明本地 7890/7897 端口已被另一个客户端或残留进程占用，修改混合端口或关闭冲突软件即可恢复。',
    faq: [
      { q: 'Connection reset 和 Connection timeout 有什么区别？', a: 'timeout 是数据包发出后石沉大海无回音（常见于端口不通或丢包黑洞）；reset 是收到对端或中间设备发回的 RST 强制拆线包（常见于超设备数被踢或特征阻断）。' },
    ],
    relatedLinks: [
      { title: '网络日志分析教程', href: '/guides/log-analysis/', description: '教您看懂 Mihomo 与 Xray 日志关键字段' },
      { title: '交互式故障诊断中心', href: '/diagnose/', description: '组合症状自动定位根因' },
    ],
  },
  {
    slug: 'client-compatibility',
    title: '代理客户端兼容性查询 — 平台、内核、协议与订阅格式矩阵',
    shortTitle: '客户端兼容性查询',
    description: '按操作系统与协议（VLESS-Reality、Hysteria 2、Shadowsocks、Trojan）快速筛选兼容的开源与官方客户端。',
    category: '查询词典',
    widgetKind: 'lookup',
    widgetMode: 'client-compat',
    howToUse: ['先选择您的操作系统平台（Windows / Android / iOS / macOS / Linux / OpenWrt）。', '再输入服务商提供的协议或核心名（如 Hysteria 2、VLESS、sing-box）过滤匹配客户端。'],
    basis: '依据本站客户端实体库维护状态、官方 GitHub / App Store 发行说明与内核协议支持矩阵构建。',
    example: '如果机场新引入了 Hysteria 2 节点，您却在使用停止维护的老旧 Clash 原版，则必须切换至支持 Mihomo 或 sing-box 内核的 Clash Verge Rev、FlClash 或 Karing。',
    faq: [
      { q: '为什么有些机场在矩阵里搜不到兼容客户端？', a: '部分服务商（如隐形人、飞猫云、SOGO云、Firefly 等）采用闭源专属客户端路线，不提供第三方订阅链接，因此不兼容 Clash/v2rayN 等通用客户端。' },
    ],
    relatedLinks: [
      { title: '六大平台代理客户端大全', href: '/clients/', description: '查看各客户端官方源与防坑提醒' },
      { title: '品牌客户端兼容性对照', href: '/brands/compatibility/', description: '32 家机场第三方订阅支持汇总' },
    ],
  },
  {
    slug: 'checklist',
    title: '网络故障检查清单 — 断网时按序勾选的 6 步排障表',
    shortTitle: '网络故障检查清单',
    description: '把杂乱无章的尝试变成标准化流程：从物理网络、系统时间、端口冲突到热点交叉对比，逐条勾选定位故障层。',
    category: '本地实用',
    widgetKind: 'lookup',
    widgetMode: 'checklist',
    howToUse: ['遇到突发断网时，从第 1 项开始按顺序在您的设备上实际验证并勾选完成项。'],
    basis: '遵循自底向上（物理网络层 → 操作系统时间与端口层 → 客户端规则与 DNS 层 → 外部订阅与服务商层）的分层排障标准。',
    example: '第 6 步「切手机热点测试」是最有效的分水岭：若热点秒连而家宽超时，问题锁定在家宽路由或本地防火墙；若两者均全部超时，才需要联系服务商确认入口。',
    faq: [
      { q: '为什么每次都要先核对系统时间？', a: '因为 TLS 证书有效期与 VMess 时间戳验证窗口通常仅允许 90 秒左右误差，主板电池没电或双系统时间差会直接导致全部节点同时握手失败。' },
    ],
    relatedLinks: [
      { title: '网络诊断方法总览', href: '/guides/network-diagnostics/', description: '系统化学习网络分层定位' },
      { title: 'Windows 网络故障专篇', href: '/troubleshooting/windows-network/', description: 'Winsock 与代理残留清理' },
    ],
  },
  {
    slug: 'log-sanitizer',
    title: '客户端日志敏感信息脱敏工具 — 本地剔除订阅 Token 与 IP',
    shortTitle: '日志脱敏工具',
    description: '在浏览器本地自动将报错日志中的订阅 Token、UUID、密码及公网 IP 替换为脱敏占位符，防止向他人求助时泄露账号凭据。',
    category: '本地实用',
    widgetKind: 'lookup',
    widgetMode: 'log-sanitizer',
    howToUse: ['从 Clash Verge Rev、v2rayN 或 Shadowrocket 复制报错日志片段并粘贴到左侧输入框。', '右侧实时生成脱敏后安全文本，确认无个人订阅链接与密钥后再发给客服或社区。'],
    basis: '完全基于浏览器端正则表达式替换处理，零网络请求、不上传任何原始文本到远程服务器。',
    example: '将 `subscribe?token=abc123...` 自动转换为 `subscribe?token=[REDACTED]`，既保留了 HTTP 报错路径结构供排查，又防止他人直接盗用您的订阅额度。',
    faq: [
      { q: '万一不小心把完整订阅链接发出去了怎么办？', a: '请立即登录机场官网控制台点击「重置订阅链接 / 重置 UUID」，使旧链接立即失效。' },
    ],
    relatedLinks: [
      { title: '订阅泄露风险与应急处理', href: '/risks/subscription-leak/', description: '发现流量异常消耗时的处置流程' },
      { title: '网络日志分析指南', href: '/guides/log-analysis/', description: '自行先看懂日志关键报错字段' },
    ],
  },
  {
    slug: 'brand-compare',
    title: '机场品牌参数与套餐交互对比工具 — 32 品牌横向比对',
    shortTitle: '品牌套餐对比工具',
    description: '同时选取最多 3 家机场品牌，直接对比运营年份、起步定价、专线类型、传输协议、第三方订阅支持及数据核实状态。',
    category: '本地实用',
    widgetKind: 'compare',
    widgetMode: 'compare',
    howToUse: ['分别在三个下拉菜单中选择想要比较的品牌（默认展示主推光速云与热选品牌）。', '纵向核对各品牌在第三方客户端兼容性、优惠码与数据状态（Measured/Vendor/Historical）上的差异。'],
    basis: '数据实时读取本站统一的 32 品牌结构化实体库，严禁展示未经核实的虚拟评分。',
    example: '通过对比可直观看出：光速云支持自研与第三方订阅并留存有实测截图，而隐形人仅限专属客户端且无公开测速截图，小明Cloud 则主打极低月付大流量。',
    faq: [
      { q: '静态工具能直接帮我在线测这些机场现在的速度吗？', a: '不能。静态网页受浏览器安全策略与服务端架构限制，无法代表您的本地网络对远程代理节点执行真实 TCP/TLS 测速，本站绝不用随机数字伪装测速结果。' },
    ],
    relatedLinks: [
      { title: '32 家机场品牌库总览', href: '/brands/', description: '按条件筛选全部机场档案' },
      { title: '光速云旗舰评测', href: '/brands/guangsuyun/', description: '查看主推品牌完整实测图与套餐' },
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_LIST.find((t) => t.slug === slug);
}
