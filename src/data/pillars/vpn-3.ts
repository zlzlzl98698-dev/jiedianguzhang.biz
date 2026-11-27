import type { PillarTopicDoc } from './types';

export const VPN_TOPICS_3: PillarTopicDoc[] = [
  {
    pillar: 'vpn',
    slug: 'windows',
    title: 'Windows VPN 与电脑代理深度配置 — Wintun 驱动、系统代理残留与杀毒误报治理',
    h1: 'Windows VPN 与代理全攻略：系统代理 vs TUN 虚拟网卡选择、冲突进程清除与开源校验',
    description:
      '系统解决 Windows 10/11 环境下运行 VPN 与现代代理软件最常遇到的“开了连不上、命令行不走代理、关机后断网”与 Defender 误报问题，给出桌面选型标准。',
    primaryKeyword: 'Windows VPN',
    answer:
      'Windows 10/11 作为插件繁多、注册表代理接口复杂的系统环境，运行 VPN 与代理工具要避开 90% 的故障只需守住三条工程铁律：**第一，彻底停用并卸载已经归档带高危漏洞的老旧原版 Clash for Windows，改用基于现代 Mihomo / sing-box / Xray 内核且仍在积极维护的 Clash Verge Rev、v2rayN 或 FlClash**；**第二，分清「系统代理（只管浏览器和普通软件）」与「TUN 虚拟网卡（管终端 CLI / Git / Docker / 游戏）」的边界——Windows 启用 TUN 必须以管理员权限提权或安装服务模式放行 Wintun 驱动**；**第三，遇到开关关掉后连微信国内网页也彻底断网，立刻检查 Windows 设置里的“使用代理服务器”残余开关是否未归零或卸载遗留浏览器代理扩展**。',
    conditions: [
      '切勿同时后台驻留两款桌面加速/VPN工具（如一边挂着 Steam 游戏加速器/网易UU，一边开 Clash Verge Rev 的 TUN 模式），否则路由表必定打架全断。',
      '公司域控或安装极严国产安全卫士的办公电脑，可能会直接拦截 Wintun 网卡驱动注入与修改系统代理，此时应仅测试非管理员用户态 HTTP 系统代理模式，并遵守单位网络合规。',
    ],
    dataStatus: 'measured',
    sources: ['Windows Proxy & Wintun Driver 技术文档', 'ALL_CLIENTS Win 平台支持库', 'Win10/11 网络排障专篇'],
    sections: [
      {
        heading: '一、搞懂 Windows 网络出口的三道关卡，80% 连不上网秒定位',
        body: [
          '在 Windows 桌面世界里，不是说把代理客户端点成“已连接”全电脑软件就乖乖听话全走通道了。微软系统在历史演进中同时保留了互不统属的多种入网途径，明白它们的区别能直接治好“浏览器能上 Google，一打开 PowerShell / Git / VS Code 插件就超时”或者“延迟绿着却一个网页都打不开”的所有疑难杂症：',
        ],
        table: {
          caption: 'Windows 三大主流代理接入模式运行层与适用软件对照',
          headers: ['接入模式', '技术实现原理（操作系统层级）', '哪些 Windows 应用自动走这套配置？', '最常见失效卡顿元凶'],
          rows: [
            ['1. 系统代理（System Proxy）', '向 Windows 注册表写入本地环回地址 `127.0.0.1:7890`（HTTP/SOCKS 端口）', 'Edge、Chrome、Firefox（选使用系统代理）、部分常规微软商店桌面应用', '① 浏览器装了 SwitchyOmega 等插件抢夺控制权；② 强制死机强杀进程没自动还原关闭该选项，致关软件后全机断网！'],
            ['2. 增强型 TUN 模式（虚拟网卡）', '依托 `Wintun` 轻量内核网卡接口在三层截获全系统出站 IP 数据包', '几乎全部！含 PowerShell/CMD 终端、Git Bash、Docker Desktop、Python pip、各类游戏客户端', '① 未使用「管理员身份运行」或未成功安装配套系统服务模式（Service Mode），驱动压根没起来；② 被火绒/360/Defender 拦下核心进程'],
            ['3. 手动端口环境变量注入', '只在特定终端临时注入 `HTTP_PROXY` / `HTTPS_PROXY` 或在专业软件内单独填 `127.0.0.1:10808`', '开发者高频使用的 WSL2、Git、cURL、Telegram Desktop 内部代理设定等', '客户端更改过本地默认监听端口号（如从 7890 改去 7897），导致写死的软件接口连接报错 `Connection Refused`'],
          ],
        },
      },
      {
        heading: '二、为什么在 Windows 上装完正版开源软件会被安全中心弹窗阻止甚至删文件？',
        body: [
          '很多初次升级到 Clash Verge Rev 或 v2rayN 的 Windows 11 用户一解压文件夹就遇到 Windows Defender 弹窗警告“保护你的电脑（SmartScreen）”，或者在打开 TUN 模式那一刹那发现核心执行文件 `mihomo.exe` 不翼而飞被自动隔离进恢复区了。理解背后原因能防止瞎慌乱删或者去下反而不安全的捆绑“已破免杀”毒包：',
        ],
        subheadings: [
          {
            title: '1. 缺乏高价商业代码签名（Code Signing Certificate）导致误报常态',
            body: [
              '由于主流开源代理壳软件属于全球开发者社区义务维护、零商业收费的非营利工具，团队极少会每年花费高昂费用去向数字证书机构采购商业 EV 代码签名。Windows Defender 对于没有购买商业签名却高频读写系统注册表、挂载 Wintun 驱动并对外建立大规模加密并发链接的新编译 `.exe` 二进制文件，极易以启发式规则（Heuristic detection）报成未知风险文件顺手放进隔离栏。',
            ],
          },
          {
            title: '2. 正确处置流程：严查下载源头的 GitHub 原版一致性，绝不关闭整机防病毒！',
            body: [
              '正确的做法绝对不是“关闭全部系统防病毒裸奔电脑”，而是：① **100% 核对程序压缩包来自该项目正牌 GitHub Releases（比对 SHA-256 哈希指纹与官方开源仓库页一致）**；② 放进固定不乱动的新建目录（如 `D:\Apps\ClashVerge\`）；③ 在 Windows 安全中心仅针对这一个经过校验的干净目录设置单文件夹「排除项」恢复误删的内核文件。切记：绝不要给系统盘全局文件夹或下载文件夹（`Downloads`）开全盘排除免杀！',
            ],
          },
        ],
      },
      {
        heading: '三、Windows 主流软件选型与安装避坑矩阵（2026 更新基准）',
        body: [
          '根据当前社区活跃维护度、新协议跟进速度和界面易用性，Windows 桌面选型非常明确集中：',
        ],
        orderedSteps: [
          '首选桌面综合体验标杆：**Clash Verge Rev**（基于 Tauri + Mihomo 核心）。体积极小、内存占用远低于过去基于 Electron 的庞大旧版软件，直接带有服务模式（Service Mode）完美免弹窗一键开启 TUN 模式，完整接管 VLESS-Reality、Hysteria 2 与 AnyTLS 最新主流节点协议。',
          '老牌开发者及极简纯代理工具偏好：**v2rayN**（经典极客选择）。同时支撑 Xray 与 sing-box / Mihomo 双引擎自由切换，无需复杂华丽皮肤即可极快测速和切节点、非常方便排查底层的具体端口报文。',
          '跨 Win / Mac / Android 全一致极简需求：**FlClash** 或 **Karing / Hiddify**。如果您在手机上已经习惯这类跨平台一致性界面，在 Windows 装同一款可以极大简化学习迁移记忆成本。',
          '务必即刻清理淘汰的历史软件：多年前已永久停更的原版 `Clash for Windows（CFW）` 及陈旧停摆版 `SSR` 客户端应即刻彻底卸载清除，免除安全隐患及新节点不认的故障困局。',
        ],
      },
      {
        heading: '四、遇到 Windows 经典疑难杂症“三招急救工具箱”',
        body: [
          '当 Windows 电脑碰上挂着工具却连不上、或者一关闭程序整个系统瞬间完全断网失联时，依次执行下面三招快速拉直：',
        ],
        bullets: [
          '第 1 招（解决关闭代理后国内网站彻底打不开）：同时按下 `Win + I` 打开 Windows 设置 → 进入「网络和 Internet → 代理」→ 看一看下方「手动设置代理 — 使用代理服务器」是不是还处于「开」并且填着 `127.0.0.1:7890`！若是直接手动掰成「关」点保存即可一秒恢复正常上网。',
          '第 2 招（解决本地端口冲突与服务模式无权限）：排查是不是装过其他旧加速器占了 `7890` / `7897` 端口（执行命令行 `netstat -ano | findstr 789` 查看是谁霸占端口）；并在客户端右键选「以管理员身份运行」重新点一次安装服务模式（Service Mode）再开 TUN。',
          '第 3 招（强制校验 Windows 自动网络对时同步）：Windows 与 Linux 换装双系统或者笔记本电池老化断电后极其容易发生系统时钟错乱偏差好几个小时，当超过 ±90 秒时 VMess/TLS 节点立即 100% 全部超时。右键屏幕右下角时间 → 调整日期和时间 → 手动猛点一次 **“立即同步”**。',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'Windows',
      heading: '四、Windows 平台全站核准主流兼容代理与加密客户端明细列表',
      subtitle: '拉取 ALL_CLIENTS 库支持 Windows 生态的活跃正版软件，包含底层内核、配置后缀支持度及唯一安全的下载来源规范。',
    },
    pitfalls: [
      {
        myth: '“在百度、360 搜索输入‘Clash 下载中文官网’，点开排第一页的绿色安装大按钮下的软件一样能用”',
        reality: '全网高危特大重灾区！过去两年里，大量恶意黑灰产专门买下 `clashforwindows.org`、`clash-verge.com.cn` 等以假乱真的仿冒中文官网甚至在百度开推广位，里面下下来的安装包一模一样能用，但后台悄无声息捆绑了加密货币剪贴板劫持木马或银行窃密后门！记住所有开源客户端的真唯一下载地只能是 GitHub 对应开源仓库，切忌任何站外野鸡“中文官网”。',
      },
      {
        myth: '“电脑上开着浏览器插件 SwitchyOmega 跟 Clash Verge Rev 同时管理网页代理是最专业的叠 Buff 做法”',
        reality: '新手最容易自造假故障的根源！当您忘记以前装在 Chrome 浏览器上的 SwitchyOmega 插件且让它停在老的 `1080` 端口状态，而现在的新版软件监听在 `7897` 端口且已经开启系统代理，插件优先级会强行盖过系统配置把网页流打向黑洞端口报错！用了现代分流客户端就直接停用或卸掉多余的代理浏览扩展。',
      },
    ],
    checklist: {
      title: 'Windows 电脑安全稳定用好代理软件的六道日常规章',
      items: [
        '确认软件100%从官方 GitHub Releases 核对作者后下载，彻底与流氓中文安装下载站切割。',
        '若启用 Defender 排除目录，仅精准放行单个独立核实后的纯净应用安装目录，切勿全盘关杀毒。',
        '需要终端/Git/WSL/Docker/全电脑游戏走代理时，正确启用管理员授权安装系统服务并开启 TUN 模式；仅刷网页则用系统代理即可。',
        '彻底清理旧遗留的 SwitchyOmega 等浏览器代理插件以及冲突的旧游戏加速驻留虚拟网卡。',
        '每次遇节点全超时先看右下角时间自动对时是否偏差、并查端口占用情况。',
        '软件彻底退出后如发现国内网也掉线，第一时间检查 Windows 系统「代理设置」开关有没有正确归零复位。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'Windows 专版客户端库、系统排障与 TUN 网卡配置教程',
        items: [
          { title: 'Windows 客户端推荐选型与安装手册', href: '/clients/windows/', badge: '软件库', note: '横向对比 Clash Verge Rev、v2rayN、FlClash、Hiddify 及 NekoBox' },
          { title: 'Windows 网络与系统代理/端口故障专篇', href: '/troubleshooting/windows-network/', badge: 'Win排障', note: '涵盖代理设置无法关闭、端口占用、错误代码以及网卡修复命令' },
          { title: 'TUN 模式开启失败（Wintun 驱动权限）修复', href: '/troubleshooting/tun-mode-failed/', badge: 'TUN排障', note: '彻底搞定 Windows 11 下服务模式打不开与虚拟网卡没网现象' },
          { title: 'Clash Verge Rev 官方安装及进阶攻略', href: '/clients/clash-verge-rev/', badge: 'Win标杆', note: 'Windows 最强现代 Mihomo 客户端完整实战操作文档' },
        ],
        plannedL3: ['WSL2（Windows Subsystem for Linux）访问宿主机 7897 代理端口镜像配置模板', 'Windows 11 防火墙入站/出站精细放行规则与彻底重置 Netsh 残余路由指令'],
      },
    ],
    faq: [
      {
        q: 'Windows 11 系统更新到新版之后，我原来的 TUN 模式忽然彻底失效打不开外网了是怎么回事？',
        a: 'Windows 大版本特征升级经常会重建网络栈驱动配置导致原先注册好的 `Wintun` 虚拟网卡权限或后台系统服务脱钩失灵。解决步骤非常固定：① 先在软件设置里关闭 TUN 并卸载服务模式（Service Mode）；② 以管理员身份右键重启软件，重新点一次安装服务模式与开启 TUN；③ 若依然无效，进 Windows 设置「网络重置」或暂时退回仅开“系统代理（System Proxy）”保证浏览器通畅再升级最新一版客户端。',
      },
      {
        q: 'Clash Verge Rev 新版默认的混合代理端口从 7890 改成 7897 了吗？这会影响什么？',
        a: '是的，为避免和大量旧残留或冲突进程抢端口，部分新客户端（如 Clash Verge Rev 后续默认配置）将混合端口改设到了 `7897`（或允许自定义）。它本身自动写入系统代理不会影响 Chrome/Edge，但如果你在第三方工具（如 Git `.gitconfig`、IDM 下载器、Telegram 独立端口设置或终端代理变量）里**手动写死过 `127.0.0.1:7890`**，就务必把数字对应改同步到软件界面右上角显示的真实当前监听端口号，或者在 Clash 设置把监听端口手动改回你顺手的 `7890`。',
      },
      {
        q: 'Windows 下装好 Clash Verge Rev 开启后，浏览器访问所有网站都不出错但依然是国内 IP、完全走不出国门是怎么回事？',
        a: '最常见的两大低级原因：① 只把订阅成功加了进来，却忘了进软件侧边栏「设置」里打开那个核心的总开关 **`系统代理（System Proxy）`** 或 **`TUN 模式`**！（只选了节点而未开启总接入开关，本地浏览器完全不知道该把包发给你本地端口）；② 浏览器安装了类似某些“校园加速扩展”、“第三方极简 proxy 插件”或使用了非跟随系统设置的特定安全独立模式（如 Firefox 默认有时选的是「无代理」而不是「使用系统代理设置」，去 Firefox 设置里搜 `proxy` 改选自动/系统即可恢复）。',
      },
      {
        q: 'Windows 电脑开启了代理但不想让微软系统更新（Windows Update）或微信桌面版大文件同步偷跑昂贵的机场套餐流量，怎么处理最有效？',
        a: '常规 `Rule` 规则默认就已经将 `microsoft.com` 大文件更新域名和国内微信 CDN 划归 `DIRECT` 直连了；但前提是**千万别贪省事把模式点到 `Global（全局）`**！另外如果您因为写了代码需要开启强力的 `TUN 增强模式` 全接管，请切记去系统查看你的 `geosite:cn` 规则数据库保持最新，并检查在连接监视窗口里面微信 `WeChat.exe` 与 `svchost` 跑大流量时右侧对应命中标记是不是白底黑字的 `DIRECT`（若错走代理则及时添加单条 `PROCESS-NAME` 豁免直连规则）。',
      },
      {
        q: '我的 Windows 笔记本是从休眠合盖直接唤醒打开的，为什么每次唤醒后经常有半分钟左右外网节点全部变红连不通？',
        a: '因为休眠挂起期间系统切断所有物理网卡电源导致所有长连接状态早已死锁作废，且部分主板电源老化或系统唤醒对时延迟几秒会产生短暂假超时。通常耐心等 Wi-Fi 完全连接稳固后约 5–10 秒，客户端内核重启新一轮探测即可恢复；若久不恢复顺手在系统托盘右键图标把 TUN 模式或核心点击重启一下（Restart Core）即可立刻重焕新生。',
      },
      {
        q: '在 Windows 电脑里装了两个版本或者想把原来用的 `v2rayN` 平滑换成 `Clash Verge Rev`，必须先完全卸载旧软件吗？',
        a: '不需要必须彻底卸载删除硬盘里的旧配置目录，但必须遵守**“绝不同时点开运行两个软件”**的工程铁律！您可以把 `v2rayN` 当作备用应急工具安静存放在文件夹里、取消它的「开机自启动」并确认里面已经完全彻底关闭了「系统代理」与「Tun 模式」且退出右下角托盘图标；然后再开启运行 `Clash Verge Rev`！万一以后需要单独测试裸节点链接或者比较某个单核心差异，再把 Verge 彻底退掉打开 v2rayN，二者就能安全零冲突长期共存于同一台 Windows 电脑。',
      },
      {
        q: 'Windows 上使用 WSL2（Windows Subsystem for Linux）与 Docker Desktop 开发时，打开代理软件系统代理完全不管用怎么办？',
        a: '这是微软 WSL2 与 Docker 虚拟机网卡架构引发的标准经典疑难杂症：WSL2 本质是一台运行在 Hyper-V 虚拟交换机后端的独立轻量 Linux 虚拟机，它眼里看到的 Windows 宿主机并非 `127.0.0.1`！最轻松的解法有两条：① 直接以管理员在 Clash Verge Rev 启用 **TUN 增强模式**，同时打开客户端「设置」里的 **`Allow LAN（允许局域网连接）`**，让虚拟网卡从底层三层包路由顺道接管 WSL2 流量；② 在 Windows 11 最新版的 `.wslconfig` 配置文件开启现代 **`networkingMode=mirrored` ＋ `autoProxy=true`** 镜像网络模式，让 WSL2 直接无痛共用宿主机系统代理和 `127.0.0.1` 回环地址，一劳永逸免除查宿主机网关 IP 的麻烦！',
      },
      {
        q: '当 Windows 10/11 发生极其严重的未知断网、怎么卸载所有软件连普通本地网卡都彻底报感叹号无连接时，系统最终级兜底修复大招是什么？',
        a: 'Windows 官方直接预装了最稳妥的两层重塑机制：① 先按 `Win + I` 打开「设置 → 网络和 Internet → 高级网络设置 → 网络重置（Network Reset）」（或者右键开始菜单打开管理员终端按序执行两条系统重塑命令：`netsh winsock reset` 与 `netsh int ip reset`，随后完整重启一遍 Windows 系统）。重启完成后操作系统会将所有被冲突加速软件、失效驱动残余或异常注册表钩子破坏掉的 TCP/IP 协议栈与虚拟网卡全部刷新还原为出厂纯净状态！',
      },
      {
        q: '为什么我在 Windows 电脑桌面连接成功并打开浏览器一切飞快，可是一使用 Windows 自带的 PowerShell `Invoke-WebRequest`、Node `npm install` 或者 Python `requests` 脚本下载开发依赖时依然报超时失败？',
        a: '这属于 Windows 开发领域老生常谈的「应用层协议识别盲区」：**大量跨平台语言运行时和命令行终端根本不去读取 Windows 图形设置里的“注册表系统代理钩子”！** 只要您没开启整机内核接管的 TUN 模式，命令行就会继续固执地裸连直冲出口撞墙！两条极简优雅解决方法任挑一条：① 直接在 `Clash Verge Rev` 打开服务模式（Service Mode）绿灯并点亮 **`TUN 模式`**，零修改全命令行一键穿透；② 不想全机走 TUN 时，在当前 PowerShell 窗口先执行一句 `$env:HTTP_PROXY="http://127.0.0.1:7897"; $env:HTTPS_PROXY="http://127.0.0.1:7897"`（注意核实自己客户端左上或底部实显混口数字！），当即瞬间秒通！',
      },
      {
        q: '在公司有域名策略管控且没给我分配管理员密码权限的办公笔记本上，到底有哪些合规轻量的用网方法能做到免安装使用？',
        a: '首先要绝对尊重所在用人单位内部 IT 网络管理及网络安全合规制度。在符合业务合理查询文档工作范畴下，普通受限非管理员电脑上通常完全无法启用安装需要系统底层驱动写入的 Wintun 服务及商业 VPN 虚拟网卡软件。如果您只是需要一个不向系统盘 `C:\Program Files` 写入任何注册表自启或内核驱动模块的绿软查阅公开开发技术资料，可选用 **`v2rayN` 或 `Clash Verge Rev` 官方绿色便携免解压目录版（Portable `.zip`）**，放在自己可读写的文档文件夹里仅仅点开纯用户态的「系统代理（System Proxy）」（只改当前登录用户的浏览端口指针不改内核级硬件配置），用完随手关闭并清除系统代理开关不留丝毫残迹。',
      },
    ],
    related: [
      { title: 'Windows 客户端完整比选清单', href: '/clients/windows/', tag: '软件推荐' },
      { title: 'Windows 网络与权限残留专篇', href: '/troubleshooting/windows-network/', tag: '系统排障' },
      { title: 'TUN 虚拟网卡开启失败救治指南', href: '/troubleshooting/tun-mode-failed/', tag: 'TUN排障' },
      { title: 'Clash Verge Rev 全套部署参考', href: '/clients/clash-verge-rev/', tag: '主力软件' },
    ],
    showAffiliate: false,
  },
  {
    pillar: 'vpn',
    slug: 'macos',
    title: 'macOS VPN 与苹果电脑代理攻略 — M系列/Intel 芯片架构、终端分流与 Gatekeeper 放行',
    h1: 'macOS（苹果电脑）VPN 与代理终极指南：芯片架构匹配、命令行代理与增强模式局域网共存',
    description:
      '全面覆盖 Apple Silicon（M1/M2/M3/M4）与 Intel Mac 芯片选型细节：教您解决“已损坏无法打开”安全提示、Safari/微信异常，及让终端/Homebrew/Git 自动高速连通。',
    primaryKeyword: 'macOS VPN',
    answer:
      '在 macOS 上获得极度安静、省电且符合原生苹果工学的加密代理体验，有四点架构核心直接决定了顺畅程度：**1）安装 DMG 时严格核对苹果自研 M 系列芯片选 `aarch64 / arm64`（性能功耗表现远胜依赖 Rosetta 转译的 x64 版），Intel 老机才选 `x64/x86_64`**；**2）遇到初次双击提示“来自身份不明开发者或已损坏”，绝非真的文件坏掉，这是苹果 Gatekeeper 隔离签名验证，切勿装来历不明的破壳版，经核查源头后于隐私安全性点击“仍要打开”即可**；**3）Apple 开发高频需求中，开 TUN（增强模式）最省事全包圆终端命令，但记得检查“跳过局域网段”以保隔空投送（AirDrop）和本地 NAS 文件共享不失灵**；**4）推荐主流首选 Clash Verge Rev、Mihomo Party、FlClash 或 Surge（极高稳定性收费旗舰）**。',
    conditions: [
      '关闭苹果「iCloud 专用代理（Private Relay）」与第三方 VPN 冲突重叠功能，否则极易出现 Safari 打不开海外网页但 Chrome 飞快的诡异割裂体验。',
      'macOS 下部分公司安全接入或软件开启 TUN 虚拟接口后会生成 `utun` 网卡，彻底断开若未自动清除路由请检查网络偏好里是否遗留未删除服务。',
    ],
    dataStatus: 'measured',
    sources: ['macOS Gatekeeper & NetworkExtension 技术准则', 'ALL_CLIENTS macOS 支持软件全表', 'macOS 常见网络排障归档'],
    sections: [
      {
        heading: '一、苹果电脑选型装包第一步：绝不能下错 M 系列芯片包与误判安全警告',
        body: [
          '从 Intel 处理器彻底转向自研 Apple Silicon（M1/M2/M3/M4 系列）之后，macOS 代理软件的安装选型比过去多了一项极其关键的硬件对应要求——选错安装包不仅让 MacBook 发烫掉电更快，有时甚至无法顺利激活后台核心进程。',
        ],
        subheadings: [
          {
            title: '1. `arm64 / aarch64`（M1–M4 芯片）vs `x64 / x86_64`（Intel 老机）怎么一秒分辨？',
            body: [
              '点击屏幕左上角  苹果图标 → 关于本机：如果处理器栏写着 **Apple M1 / M2 / M3 / M4**（无论 Pro/Max/Ultra），去 GitHub Releases 页面寻找 `.dmg` 安装文件时务必认准名称后缀带着 **`aarch64`** 或 **`arm64`** 或者全兼容 **`universal`** 的安装包（以原生 ARM64 指令集运行 Mihomo/sing-box，几乎零内存发热）；如果写的是 **Intel Core i5/i7/i9**，必须下带着 **`x64`** 或 **`x86_64`** 字样的文件。',
            ],
          },
          {
            title: '2. 为什么刚从 GitHub 拖进「应用程序」打开就弹窗“无法打开，因为无法验证开发者 / 文件已损坏”？',
            body: [
              '苹果系统的 Gatekeeper（门禁）安全保护会对任何没有向 Apple 每年缴纳开发者会费并提交公证公章（Notarized）的纯开源免费应用加注一层隔离标记（`com.apple.quarantine`）。它**并不意味着软件被改坏或者带毒**！',
              '安全处置做法：只要确认下载来源属于正版官方 GitHub 发布页，先点击系统弹窗「好」，随后去「系统设置 → 隐私与安全性」拉到最下方找到拦截提示点击 **“仍要打开（Open Anyway）”**。千万不要随手从不靠谱网页或淘宝花钱找人买所谓的“已破解绿色直装包”，那类修改包反而是安全黑洞！',
            ],
          },
        ],
      },
      {
        heading: '二、macOS 生态主流代理与 VPN 工具实力榜对照（开源免费 vs 苹果专属商业精品）',
        body: [
          '苹果电脑用户的选择不仅涵盖免费跨平台开源神器，还独占几款被开发与运维人士评价极高的商业买断旗舰工具：',
        ],
        table: {
          caption: 'macOS 平台主要工具特性、内核架构及最适合群体对照矩阵',
          headers: ['工具名称', '授权模式', '底层核心 / 架构特征', '苹果生态突出优点与体验亮眼点', '主要不足或门槛'],
          rows: [
            ['Clash Verge Rev', '开源免费（GitHub）', 'Tauri（极简轻量原生Webview）+ Mihomo 核心', '体积极轻不怎么吃内存；原生支持 M 系列芯片、TUN 增强授权及无缝切换新协议；免费全开源安全透明', '需理解基本 Clash 规则或依靠机场直接下发一键配置模板'],
            ['FlClash / Mihomo Party', '开源免费（GitHub）', 'Flutter / Electron + Mihomo 现代内核', '界面审美极符合现代审美，开箱配置交互对苹果新人极其友好，跨平台体验流畅', 'Mihomo Party 基于 Electron 内存相比 Tauri 稍重一丢丢'],
            ['Surge for Mac', '高价商业收费买断制', '全自研独立闭源原生 Swift/Objective-C 底层栈', '极致 macOS 原生丝滑、性能极稳、自带极其强大的 HTTP 抓包、网络调试与自动化规则引擎，且含独立增强版网关功能', '售价较昂贵（几十至上百美元级别），纯粹日常上外网看剧写一般代码其实大材小用'],
            ['Stash for macOS', '付费买断授权（Mac App Store）', '原生苹果生态兼容 Clash YAML 规范', '全中文精致 Apple 原生界面体验，和 iPhone/iPad 端 Stash 配置通过 iCloud 实时高度融合同步', '属于 App Store 收费闭源商业工具（但苹果生态审查相对规范可控）'],
            ['Shadowrocket / Quantumult X (M系列运行)', 'App Store 外区买断付费移植端', '部分 M 系列 Mac 允许直接运行 iOS 购入的小火箭/圈X版', '花一份 iOS 的钱白送桌面备用入口，极其省心且轻巧', '毕竟属于移动界面映射，没有真正原生 macOS 桌面级增强模式及复杂进程分流能力完美'],
          ],
        },
      },
      {
        heading: '三、Apple 开发痛点专治：Safari 正常但终端 `git clone` / `brew` 卡死 + AirDrop 失效解法',
        body: [
          '作为全球工程师与设计师最常使用的工作主机，macOS 在使用 VPN/代理过程中暴露最多的两个局部问题集中体现在命令行终端与苹果生态内网协同上面：',
        ],
        orderedSteps: [
          '问题 1（命令行完全不认软件开关）：当你仅仅打开「设置为系统代理（System Proxy）」时，浏览器 Safari / Chrome 会听话读系统设置走代理端口，但 Terminal / iTerm2 里的 `curl`、`git`、`npm`、`brew install` 默认完全无视 macOS 图形系统代理直连出国卡死！解决办法有两条：① 最省事是直接在客户端打开 **「TUN 模式 / 增强模式」**，让 `utun` 虚拟网卡从内核底接管所有命令行出入流量（前提是在规则里开启默认局域网直连）；② 不开 TUN 时，在客户端点一下复制“终端环境变量导出命令”，顺手贴进终端即可生效：',
        ],
        bullets: [
          '临时终端环境变量法（比如监听端口是 7897 时）：`export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897`（贴进终端当前会话立刻全速走起，建议写进 `~/.zshrc` 做个短缩写别名如 `proxy_on` / `proxy_off` 随时切换）。',
          '问题 2（打开 TUN 增强模式以后，隔空投送 AirDrop 连不上 iPhone、局域网连不到办公室打印机或群晖 NAS）：这是由于增强网卡把原本该走局域网的 `192.168.x.x`、`.local` 组播或苹果私有通信流也一起拦截吸走发往远程或错误路由。解决法：确认开启配置里的 **`Skip Proxy / Bypass LAN（绕过本地局域网网段）`**（包含 `127.0.0.0/8`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`fc00::/7` 以及 `*.local`），并确保客户端设定不要覆盖苹果系统的 `Bonjour mDNS` 发现广播。',
          '问题 3（只有 Safari 报错无法打开部分页面或速度巨慢，Chrome 一点事没有）：前去 Mac「系统设置 → Apple ID → iCloud → 专用代理（Private Relay）」，**如果已经开了自建/机场软件建议直接彻底关掉 iCloud 专用代理！**（两者双层套壳极易在 DNS 和 TLS 指纹层触发激烈抢网和超时报错）。',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'macOS',
      heading: '四、macOS 苹果电脑支持正版客户端技术规格汇总清单',
      subtitle: '拉取 ALL_CLIENTS 库内全面适配 Intel 及 Apple Silicon macOS 的主流代理软件核心支持情况，核对开源授权与唯一正规安装途径。',
    },
    pitfalls: [
      {
        myth: '“为了省去自己输入命令确认放行提示的步骤，直接用微信群别人打包好的‘破解无需授权免签名 Mac 版’安装最快”',
        reality: '极度危险！苹果桌面针对未公证开源程序拦截只需要你在「隐私安全性」里人工点一下鼠标允许即可永久完成（或者标准终端核对移除单文件隔离属性），绝对没有任何复杂难处！来历不明的所谓“汉化整合打包 DMG”极可能直接植入盗窃钥匙串密码及浏览器本地存储（包含网银和钱包）的 macOS 信息窃取木马（InfoStealer）。',
      },
      {
        myth: '“直接拖进垃圾桶删除 Mac 上的 Clash Verge / VPN 软件就算干净卸载了”',
        reality: '如果您之前在软件里勾选并提权安装了「系统服务模式（Service Mode / Helper Daemon）」或退软件前忘了撤回系统系统代理（System Proxy）开关，哪怕把 App 拖进垃圾桶清掉，系统网络高级设置里的 `127.0.0.1:7897` 代理钩子及后台守护进程仍在孤零零占着位置致使 Mac 一夜之间断网！正确卸载前先在程序里关掉代理和卸载系统服务组件，再去网络设置→Wi-Fi→详细信息→代理里确认全部复原关闭。',
      },
    ],
    checklist: {
      title: 'macOS 安装部署与高稳定排障六步标准检查清单',
      items: [
        '核对机器芯片选定正确版本（M 系列统一挑 `aarch64 / arm64` 原生安装包，老机挑 `x64`）。',
        '软件来自正牌 GitHub Releases 或 Mac App Store 正规购买，绝不用不明网盘破解打包版。',
        '遇到 Safari 异常或网络错乱时，第一时间核查是否与苹果自带 iCloud Private Relay（专用代理）功能相撞并将其关闭。',
        '如为高频终端程序员使用，合理抉择开启带正确 LAN 绕过列表的 `TUN 增强模式` 或给 shell 配置 `proxy_on/off` 快捷开关。',
        '确认日常国内 App 走 `Rule` 分流直连、确保隔空投送 AirDrop 与本地 NAS IP 网段处于明确绕过豁免列。',
        '如发现退出代理后 Mac 彻底断掉网络连接，进「系统设置 → 网络 → 当前 Wi-Fi 详细信息 → 代理」查验并关闭残余勾选的 HTTP/HTTPS/SOCKS 开关。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'macOS 客户端对比库、系统排障与增强模式指引',
        items: [
          { title: 'macOS 全系客户端对比选型专页', href: '/clients/macos/', badge: 'Mac软件库', note: '横向对比 Clash Verge Rev、FlClash、Surge、Stash 特色差异' },
          { title: 'macOS 网络异常与系统代理残余修复', href: '/troubleshooting/macos-network/', badge: 'Mac排障', note: '专治退软件断网、Safari 加载失败与 utun 网卡残余修复' },
          { title: 'TUN 增强模式启动原理及局域网放行', href: '/guides/tun-mode/', badge: '模式原理', note: '彻底看懂什么情况开系统代理、什么时候必须开 TUN 模式' },
          { title: '日志隐私信息脱敏再提问工具', href: '/tools/log-sanitizer/', badge: '安全工具', note: '复制 Terminal/Clash 报错日志去提问前一键自动剥离敏感凭据' },
        ],
        plannedL3: ['macOS `.zshrc` 配置快捷终端代理开关函数及 git/ssh config 走代理实操脚本', '解决开启 Clash TUN 后 macOS 隔空投送 AirDrop 及公司 SMB 内网挂载失效完全排除法'],
      },
    ],
    faq: [
      {
        q: 'Mac 上使用免费的开源软件（Clash Verge Rev）够用了，还是有必要咬牙买很贵的 Surge 或 Stash？',
        a: '对于 95% 以上的日常使用者甚至普通程序员，**开源完全免费的 Clash Verge Rev 或 FlClash 功能已经极其过剩够用！** 它们原生支持 M 系列芯片性能强劲、兼容全部最新 VLESS-Reality/Hy2/AnyTLS 协议且自带完善的 TUN 增强模式和 Rule 分流。只有当您是一位专门从事移动 App 逆向抓包调试、网络协议报文重写（MITM 脚本重写修改返回体）的资深开发者，或者极其迷恋纯 Swift 极致苹果原生图标 UI 质感且不差钱时，再考虑购入 Surge 或 Stash。',
      },
      {
        q: '为什么我在 Mac 电脑上只是想偶尔让终端里跑一个 Python `pip install` 顺畅下包，但不想全局改系统开 TUN 模式影响其它应用？',
        a: '非常简单！不需要开 TUN，保持客户端运行常规「系统代理」即可；打开你的 Terminal 终端界面，复制输入软件侧菜单栏里带有的“复制终端代理命令（如 `export https_proxy=http://127.0.0.1:7897 ...`）”粘贴回车，当前这一个终端标签页窗口瞬间全走加密高速代理拉包完毕，关掉窗口丝毫不留任何永久更改痕迹！',
      },
      {
        q: '更新到了新版 macOS 系统（如 Sequoia 等较新高版本安全策略）之后，打开 Clash Verge Rev / Stash 弹出「请求读取本地网络上设备（Local Network Privacy）」应该怎么选？',
        a: '近两代新 macOS 加入了非常精细的“本地局域网权限隐私弹窗”。对于日常使用的桌面网络工具，如果您需要使用 `Allow LAN` 局域网分享给家里 iPad、或开启 TUN 模式保持本机跟公司打印机/NAS 互通，**务必点击允许「允许访问本地网络」**（如曾误点拒绝，可进 macOS「系统设置 → 隐私与安全性 → 本地网络」里把滑块拨开）。否则极易出现打开 TUN 后连家里同 Wi-Fi 下其它局域网设备全数报错断绝访问的情况。',
      },
      {
        q: '苹果 MacBook 上挂着代理同时开着公司微信或钉钉办公，为什么有时会发现顶部状态栏偶尔小齿轮卡住转一下且电池续航略减？',
        a: '确认两件事即可让 Mac 重归极度省电静谧：① 在客户端设置确认采用原生 M 系列编译包（打开 Mac「活动监视器」，查看进程栏里 `Clash Verge` 与 `mihomo` 的种类栏必须显示 **`Apple`** 而不是 `Intel`，绝不要让 M 芯片 Mac 跑着老旧 Rosetta 转译版耗电发热！）；② 检查规则模式严格设在 `Rule`，确保微信企业办公大文件传传输直走物理 Wi-Fi，别给代理核心增加额外加解密重担。',
      },
      {
        q: '如果 Mac 彻底忘记退出代理系统代理设置就把工具移到废纸篓删掉了，如何用一句话终端命令瞬间救活 Mac 上网？',
        a: '只需打开自带的「终端（Terminal）」，检查当前默认叫 Wi-Fi 的网络端口状态并强制闭掉 HTTP/HTTPS/SOCKS 代理：`networksetup -setwebproxystate "Wi-Fi" off && networksetup -setsecurewebproxystate "Wi-Fi" off && networksetup -setsocksfirewallproxystate "Wi-Fi" off` 回车立即清除全部残余无效代理锁，Safari 与全部网络秒恢复通畅！',
      },
      {
        q: '为什么我在 macOS 上用 Xcode、Homebrew 或者 `go get / uv pip` 拉依赖时哪怕配好 `export https_proxy` 依然部分请求报 TLS 证书错误？',
        a: '除了要确认客户端没有在老版本内核乱注入假解密证书（MITM 未关干净）之外，高概率原因是：**您仅仅写了 `https_proxy=https://...`（把协议头错写成了 https！）或者部分底层 Rust/Go 工具不认大写 vs 小写环境变量！** 记住几乎所有本地 Clash / v2rayN / Stash 对内开放的混合代理接入端口走的都是明文封装转发的 **`http://127.0.0.1:7897`**（绝不是 `https://` 开头！），且在终端应当同时把小写 `http_proxy / https_proxy / all_proxy` 与大写变体同步设进环境（或直接切用完整开启的 TUN 模式规避一切环境变量死角）。',
      },
      {
        q: '用苹果 M 系列芯片 MacBook 连接公司有线扩展坞上网和家用无线 Wi-Fi 之间天天来回切换，系统代理偶尔卡顿没跟上怎么调？',
        a: '这多源于客户端切换物理接口那一瞬间，macOS 系统为「USB 10/100/1000 LAN」扩展坞与「Wi-Fi」各自维护着一套互相独立的代理配置参数组！如果您的软件系统服务（Service Mode）未同步更新新接入的有线网卡接口，往往插上网线外接显示器反而外网卡壳。解决法极其轻松：① 优先改用不依赖单个物理网卡列表、直接建立系统虚拟 `utun` 网卡总管的 **TUN 增强模式**；② 若坚持仅用系统代理模式，切换网线与 Wi-Fi 后手动开关一次客户端的「System Proxy」小开关就能把最新当前活跃接口代理钩子补全刷新！',
      },
      {
        q: 'macOS 系统升级大版本之后，原本用着一直稳固的服务模式（Service Mode）图标突然变红打不开增强模式是怎么回事？',
        a: '苹果每年发布大版本 macOS 更新时往往收紧系统后台守护程序（LaunchDaemons / Helper）的权限校验以及清除未公证后台特权项，或者您在客户端里面残留着几个月前不适配最新 macOS 内核的版本核心。标准 10 秒排障路线：点击客户端设定页面先点 **「卸载服务模式（Uninstall Service）」** → 去原作者官方 GitHub 下载覆盖最新近一月的最新版 `.dmg` 客户端（如最新版 Clash Verge Rev） → 重新以当前管理员身份点回「安装服务模式并开启 TUN」，立刻满血恢复原生增强能力！',
      },
      {
        q: '苹果 Mac 桌面如果因为之前没彻底关掉服务就在「访达/应用程序」拖进了废纸篓删掉了代理端，打开活动监视器发现好像后台还有一个叫 `clash` 或者 `helper` 守护进程没死透怎么清彻底？',
        a: '对于曾安装过系统级后台特权服务的 macOS 客户端（如 Clash Verge Service、Stash Helper 或 Surge Helper），如果未按规范点“卸载服务模式”就暴力强删软件本体，其注册在系统的 `LaunchDaemons` 会一直空转报错。彻底根除只需打开 Terminal 依次查删干净遗留条目：`ls /Library/LaunchDaemons | grep -i clash`（如看到旧残余 plist 文件，使用 `sudo launchctl bootout system /Library/LaunchDaemons/对应文件名.plist && sudo rm /Library/LaunchDaemons/对应文件名.plist` 安全卸载清除，随后到「系统设置 → 通用 → 登录项与扩展」里确认关闭遗留扩展图标并顺手清完网络设置残留的 `127.0.0.1` 代理端口！），整机当即恢复出厂般清爽零垃圾残留。',
      },
      {
        q: '用 MacBook 连外接显示器合上盖子放在桌面充电挂了一天大程序更新或 AI 后台脚本，发现苹果电脑进入节能休眠后把连接断开怎么解决？',
        a: 'Mac 笔记本为了极致的夜间零掉电待机表现，合盖或在仅用电池运行进入睡眠态数分钟后系统内核会切断外接 Wi-Fi 射频模块与冻结非核心进程的网络句柄（`Dark Wake` 策略下大多数常规 Socket 会立即休眠失效）。如果确有长期持续挂后台不许断流的工作任务需求（例如长连接 SSH 跑海外大模型远程微调任务或全屋充当网关），可在桌面插上原装电源的前提下前往「系统设置 → 电池 → 选项」里允许防止接通电源且显示器关闭时进入自动睡眠、或在命令行运行一个轻巧无感的官方指令 `caffeinate -dims`（保机不休眠直至您按 Ctrl+C 终止该会话），既不影响平时合盖带出门省电又能稳稳锁死长期持续不断连！',
      },
    ],
    related: [
      { title: 'macOS 客户端大全与下载源清单', href: '/clients/macos/', tag: 'Mac端' },
      { title: 'macOS 网络假死与端口残留排障', href: '/troubleshooting/macos-network/', tag: '排障' },
      { title: 'TUN 增强模式与局域网绕过教学', href: '/guides/tun-mode/', tag: '模式科普' },
      { title: '日志脱敏本地防护小工具', href: '/tools/log-sanitizer/', tag: '隐私防护' },
    ],
    showAffiliate: false,
  },
];
