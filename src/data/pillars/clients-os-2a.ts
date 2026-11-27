import type { ClientPlatformTopicDoc } from './clients-os-1';

export const CLIENT_OS_TOPICS_2A: ClientPlatformTopicDoc[] = [
  {
    pillar: 'clients',
    platformKey: 'macOS',
    slug: 'macos',
    title: 'macOS 客户端推荐与选型全解析 — M1/M2/M3/M4 芯片匹配、Surge/Stash/Clash Verge',
    h1: 'macOS 苹果电脑客户端选型全指南：芯片架构差异、终端/Terminal 代理与 Gatekeeper 安全放行',
    description:
      '全面覆盖 MacBook Pro / Mac Mini / iMac 在 Apple Silicon（arm64）与 Intel（x64）芯片下安装 Clash Verge Rev、FlClash、Mihomo、Stash 与 Surge 的细节对比及排障技巧。',
    primaryKeyword: 'macOS 客户端',
    answer:
      '在 macOS 上挑选用着安静省电又高效的代理客户端，首要铁律是**严禁沿用已停更且带旧核心的 ClashX（传统老版）**，务必按芯片选对原生打包程序（M 系列认准 **`aarch64 / arm64`**，Intel 才下 `x64`）：免费开源用户首选基于轻量 Rust WebView + Mihomo 核心的 **`Clash Verge Rev`** 或 **`FlClash`**，既省电池且支持安装增强助手开启 TUN 接管全部命令行工具；喜欢纯 Apple 生态跨端共享配置则可选 App Store 的 **`Stash`**；而做前端/APP 网络抓包重构调试且预算充裕者则是 **`Surge`**。安装时遇到系统拦截「无法验证开发者 / 已损坏」，属于开源未缴 Apple 公证年费常态，在核查真实 GitHub 下载源无误后通过「系统设置 → 隐私与安全性」一键允许放行即可。',
    conditions: [
      '关闭系统设置里的「iCloud 专用代理（Private Relay）」，以防在 Safari 浏览器上跟本机代理系统形成双重混淆卡死或超时。',
      'macOS 开启「增强模式（TUN / Helper）」时切记保留本地局域网 IP 网段直连放行规则，防止隔空投送（AirDrop）和连 NAS 文件挂载失联。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS macOS 客户端数据档案', 'macOS Gatekeeper & NetworkExtension 开发规范', 'Apple Silicon 原生构建评测'],
    sections: [
      {
        heading: '一、macOS 主流五大开源免费 vs 原生商业旗舰客户端横向大对比',
        body: [
          '苹果电脑生态既可以完美免费享受到跨平台桌面开源社区的强劲迭代成果，也有几款极其精美的原生苹果 Swift/AppKit 商业精品软件可供选配。以下把最核心的五款直接排在同一张对照图里供快速拍板：',
        ],
        table: {
          caption: 'macOS 平台五大活跃代理软件综合规格、内存唤醒占用与适用人群矩阵',
          headers: ['客户端名称', '授权模式与获取源', '硬件架构与系统开销', '终端命令行 / TUN 增强能力', '推荐适配对象'],
          rows: [
            ['Clash Verge Rev', '免费全开源（GitHub Releases）', 'Rust/Tauri，原生 M 系列 `aarch64` 构建极省电（仅占 ~60MB 内存）', '★★★★★ 安装系统服务/Helper 即可稳定开启 TUN，一键复制 `export` 终端环境变量', '绝大多数 Mac 用户、全栈开发者绝对首选，兼顾低功耗与最强规则覆写能力'],
            ['FlClash / Mihomo Party', '免费全开源（GitHub Releases）', 'Flutter / Electron，M 系芯片流畅适配，外观接近现代 Mac 原生美学', '★★★★☆ 完整支撑系统代理与 TUN 增强接管，界面极直观容易切换节点', '讲究开箱 UI 审美且不想去研究复杂覆盖写脚本的中轻度 Mac 桌面用户'],
            ['v2rayN (macOS 版) / Hiddify / Karing', '免费开源（GitHub / App Store 外区）', '基于 Xray / sing-box 多引擎支撑', '★★★★☆ 多协议杂烩解析能力极佳，Karing 在 M 系列极轻量', '需要同时解析大量散装单链接与混合机场配置且嫌弃单核心受限的极客'],
            ['Stash for macOS', '外区 Mac App Store 商业买断', '原生 Swift/Objective-C 苹果体系编写，极其契合系统毛玻璃质感', '★★★★★ 原生支持 Apple NetworkExtension 增强模式且 iCloud 无缝同步 iPhone 端 Stash', '桌面端 + iPhone/iPad 已全套采用 Stash 体系、追求原生无缝衔接体验者'],
            ['Surge for Mac', '官网独立商业授权买断/更新制', '极致轻巧的苹果级原生自研内核底座，稳定性几乎无可挑剔', '★★★★★ 自带世界级网关接管（Enhanced Mode）、HTTPS MITM 解密抓包及庞大自动化脚本', '高级 App 测试工程师、重度网络架构师以及对软件做工有极致要求的专业工作站用户'],
          ],
        },
      },
      {
        heading: '二、苹果电脑装包两大高频翻车关：下错 Intel 安装包 & 系统拦截弹窗处置',
        body: [
          '新手拿着刚刚拆箱的新款 M3/M4 MacBook 从 GitHub 下载好软件拖进“应用程序”点击却打不开或者发现机器异常微热掉电，九成五是下面两道细节出了偏差：',
        ],
        orderedSteps: [
          '精确核对下载 `.dmg` 后缀别搞混架构：点击屏幕左上角  菜单 →「关于本机」，只要「芯片」一栏写着 **Apple M1 / M2 / M3 / M4（任意级别）**，去下载页务必选带 **`aarch64`** 或 **`arm64`** 字样的专版包（绝不选 `x64`！跑在 Rosetta2 转译下的 x64 核心不仅多吃掉 30% 以上续航电，调用某些系统权限时还会偶发假卡顿）；唯有明确写「Intel Core」老款 MacBook 才去下 `x64 / x86_64`。',
          '妥善化解「无法打开，因为 Apple 无法检查其是否包含恶意软件」或「已损坏，建议移到废纸篓」拦截弹窗：在确认 **100% 是原作者唯一官方 GitHub Releases 仓库** 下来的安装包前提下，这是由于开源免费工具未每年购买美金苹果开发者签名公证触发的 Gatekeeper 安全机制，软件本身并不带病毒！安全解除路径：① 先点开终端输入核心校验确定完好，或者直接在系统里点击「取消/好」；② 前往「系统设置 → 隐私与安全性」往下滑到“安全性”模块，看到刚拦下来的那软件提示点亮 **「仍要打开（Open Anyway）」** 验证开机指纹即可一劳永逸永久开启（切记绝不要去网盘搜别人乱打包好的“已破解免签名绿包”！）。',
          '针对极少数新版本 macOS（特别是 macOS Sequoia 及以上）弹出的「XXX 想在您的本地网络上查找设备并连接」隐私询问：**强烈建议点“允许”**！如果手滑点拒绝，之后一旦在客户端打开局域网共享或开启增强模式，您可能突然无法连上家里的路由器管理后台或公司局域网测试服务器。',
        ],
      },
      {
        heading: '三、Apple 开发者高阶生产力设置：终端 `git/brew/pip` 走代理＋AirDrop 共存',
        body: [
          '和 Windows 一样，Mac 上的“仅设置系统代理（System Proxy）”也只能让 Safari、Chrome 以及部分尊重系统设定框架的应用听话走加密通道；Terminal / iTerm2 里敲命令行拉代码依然直接从本机默认网卡冲出去超时报错。以下两套方案二选一完美打通：',
        ],
        subheadings: [
          {
            title: '方案 A（极轻快零干扰）：保持日常系统代理，终端按需一键注入代理别名',
            body: [
              '如果不希望为了偶尔终端 `git clone` 一次全机开启虚拟网卡干扰内网或系统网络栈，打开客户端界面菜单栏点一下「复制终端代理命令」，然后往你 Mac 的 `~/.zshrc` 里加入两个短命令别名（以默认混合端口 7897 为例）：`alias proxyon="export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897"` 与 `alias proxyoff="unset https_proxy http_proxy all_proxy"`。什么时候需要下代码或调 Claude Code CLI，在终端顺手敲一下 `proxyon` 回车，全命令行立马起飞；用完关窗零残留！',
            ],
          },
          {
            title: '方案 B（全机省事一劳永逸）：启用增强/TUN 模式并严谨放行局域网与 AirDrop',
            body: [
              '在 Clash Verge Rev 侧边栏安装好 Service 后台助手（或授予管理员指纹）再打开 **TUN 模式**。一旦 `utun` 虚拟网卡生效，系统级全部程序（含 Terminal、Xcode 包管理、Docker Desktop 与 Electron 开发软件）自动无感知顺畅通过。为了保住苹果最强生态 **隔空投送（AirDrop）** 与接听 iPhone 来电/Handoff/本地 SMB NAS 访问不中断，务必核实配置包含正确的本地私有 IP 网段及 `*.local` 直连免隧道绕过名单（新版 Clash Verge Rev 与 Mihomo 默认模板通常已妥善囊括 `127.0.0.0/8`、`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 及 `*.local`）。',
            ],
          },
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'macOS',
      heading: '四、macOS 平台收录支持全部客户端型号与核心引擎详细清单',
      subtitle: '实时展现 ALL_CLIENTS 中明确提供 Apple Silicon 与 Intel macOS 端正式版本的软件，点击右侧链接直达每款深度手册。',
    },
    pitfalls: [
      {
        myth: '“在 Mac 电脑以前一直用老版 `ClashX` 图标简洁用得好好的，升级 M 系列最新系统也不换 Clash Verge Rev 照样凑合开”',
        reality: '极其易踩大坑！原始老旧的 `ClashX`（非魔改 Meta 版本）多年前已经永久停更停止维护！它不仅完全认不出当前机场全面转用的 VLESS-Reality、Hysteria 2 与 AnyTLS 等抗屏蔽新节点，还会在新版本 macOS 系统升级权限架构调整后频繁发生系统代理切换失效或无响应闪退。趁早花三分钟切换到由活跃社区长期维护的 `Clash Verge Rev`、`FlClash` 或原装正版 `Stash` 才是王道。',
      },
      {
        myth: '“同时开着苹果官方的 iCloud+ 专用代理（Private Relay）再加上代理软件等于双层隐私装甲更安全”',
        reality: '双重冲突导致完全无法正常工作！当您在「系统设置 → Apple ID → iCloud → 专用代理」开着时，苹果自带 Safari 浏览器会试图强行拦截内部解析请求去抢接苹果海外中继网关——在境内或半穿透环境下这极易触发连接死循环、Safari 浏览白屏超时但隔壁 Chrome 却一切飞快的玄学问题。挂载外部代理期间务必去设置里关闭 iCloud 专用代理。',
      },
    ],
    checklist: {
      title: 'macOS 安装部署与高稳定省电使用六步标准核查',
      items: [
        '确认本地机器架构并下对精准原生安装包（M1–M4 芯片务必锁定 `aarch64 / arm64` 版 `.dmg`）。',
        '100% 源自作者官方 GitHub Releases 仓库或正规 Mac App Store，安全警告弹窗通过系统「隐私与安全性」手动核验放行，绝不装未核实打包端。',
        '彻底清理旧版本遗留的 `ClashX` 及其 System Helper 守护助手进程后再运行新端避免端口占满冲突。',
        '进 iCloud 设置彻底关闭「专用代理（Private Relay）」，防 Safari 孤立性加载卡慢报错。',
        '开发高频重度命令行群体选配开 TUN 增强模式（兼并配置好 LAN 局域网与 AirDrop 绕过），或配好终端快捷键注入变量。',
        '任何时候拟卸载或彻底退出软件前，记得在程序内点击关闭一次系统代理设置开关再退出程序，防止系统留死残余本地钩子断网。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'macOS 客户端专篇、深度教程与专属故障排查导航',
        items: [
          { title: 'Clash Verge Rev macOS/Win 通用权威档案', href: '/clients/clash-verge-rev/', badge: 'Mac首推', note: '从芯片选择、Gatekeeper 放行到服务模式授权启动完整步进指南' },
          { title: 'Surge & Stash 苹果生态付费双强档案', href: '/clients/stash/', badge: '原生体验', note: '比对 Stash 的 iCloud YAML 跨端极简同步与 Surge 极客开发抓包能力' },
          { title: 'macOS 断网残留、Safari 异常与 utun 故障排障', href: '/troubleshooting/macos-network/', badge: 'Mac排障', note: '专治退软件 Mac 全盘断网、Terminal 命令修复残余端口及 AirDrop 冲突' },
          { title: 'macOS VPN 架构差异与苹果全生态科普', href: '/vpn/macos/', badge: '原理概览', note: '横向对比传统 Mac VPN 客户协议与开源现代分流引擎耗电差异' },
        ],
        plannedL3: ['macOS `networksetup` 命令行救灾脚本集合（彻底清理僵尸系统代理与异常 utun 网卡）', 'MacBook 上配置 Docker Desktop & iOS 模拟器直接走宿主机代理顺畅拉取海外依赖实操'],
      },
    ],
    faq: [
      {
        q: 'Mac 上购买软件如果没用过外区商店也不想买高价 Surge，免费的 `Clash Verge Rev` 体验真的完全媲美吗？',
        a: '对于 95% 以上平时只需要上外网看论文、查开发文档、调用大模型、流畅看 4K 流媒体并兼顾命令行 `brew/git` 加速的用户而言，免费开源的 **`Clash Verge Rev`** 或 **`FlClash`** 在性能表现、M 系芯片原生兼容和稳定性上已经做到极致出色，完全无需花费几百元去追买付费商业工具。唯独在您明确有“需要苹果设备之间全自动云同步极其定制化的 HTTP MITM 抓包脚本需求”且习惯 Apple 原生 UI 时再考量 Stash 或 Surge。',
      },
      {
        q: '在 macOS 把软件退出甚至拖进了废纸篓删掉了，为什么整个电脑所有网页突然彻底连不上了？',
        a: '这是因为退出或强杀客户端之前，软件当时激活着系统的「系统代理（System Proxy）」勾选框尚未撤回取消掉！只要进「系统设置 → 网络 → 当前连着的 Wi-Fi / 以太网 → 详细信息 → 代理」页面里检查 `网页代理 (HTTP)`、`安全网页代理 (HTTPS)` 与 `SOCKS 代理` 这三个小滑块是不是还亮着写 `127.0.0.1`——全部拨成关闭点「好」保存即可一秒全面恢复网络畅通！',
      },
      {
        q: '每次在 Clash Verge Rev 里切换开关或者点开「增强 TUN 模式」系统老弹出输入电脑开机密码授权很烦怎么解决？',
        a: '这是 macOS 安全设计下保护高危底层虚拟网卡创建权的正当防线。一次解决频繁输密码弹窗的做法是：点击左侧功能表「设置 → Clash 设置 / 后台服务模式（Service Mode）」，点一次「安装（Install）」并授权一次管理员指纹/密码将该核心后台 Helper 常驻为合法特权服务。一旦后台服务小图标亮绿，往后开或关 TUN 开关再也不用烦躁地屡次输密码！',
      },
      {
        q: '为什么我在 Apple Silicon (M1–M4) MacBook 上装完客户端后，打开 macOS「活动监视器」发现软件占用内存正常但内核过程类型显示的是 `Intel`？会很卡耗电吗？',
        a: '这直接抓出您当初从 GitHub Releases 下载安装包时下错了 **`x64`（Intel 版）而非苹果自研 `aarch64 / arm64` 原生构建包**！虽然苹果强大的 Rosetta 2 二进制转译系统能让老架构程序正常跑起来，但网络代理软件属于高频加解密流处理长驻程序，靠转译层跑核心不仅会让 CPU 多出 20%–35% 无用转译能耗、让无风扇版 MacBook Air 电池尿崩，在极限大带宽下载时更容易撞到性能天花板！建议立刻停掉软件，重回原作者唯一官方 Release 页面挑取名称带 **`aarch64`** 或 **`arm64`** 后缀的 DMG 重新拖进应用程序覆盖替换，随后去活动监视器确认其种类（Kind）已经变为洁净纯粹的 **`Apple`**。',
      },
      {
        q: '在 Mac 电脑开发时如果同时用到 Homebrew、Git、Node/npm、Python pip 以及 Docker Desktop，如何配置做到不靠全身开 TUN 也能让全套命令行流畅走代理？',
        a: '这套优雅轻量的“纯命令行零扰动集成法”被无数资深 Mac 工程师长期采用：首先只在图形客户端（Clash Verge Rev 等）开启普通轻量「系统代理」，确认 MIXED PORT 端口（常见为 `7897`）；紧接着往用户根目录 `~/.zshrc` 写入前文提过的 `proxyon` / `proxyoff` 函数（包含 `http_proxy`、`https_proxy`、`all_proxy` 及极重要防内网绕远的 `no_proxy="localhost,127.0.0.1,::1,192.168.0.0/16,*.local"`）；至于 **Docker Desktop for Mac** 更加贴心——直接点开 Docker Desktop 右上角齿轮 Settings → `Resources` → `Proxies` 打开 Manual proxy configuration 填进宿主机端口 `http://host.docker.internal:7897` 应用重启即可！整个过程全透明可控，完全无需动用特权内核驱动。',
      },
      {
        q: '如果在 macOS 卸载或者重装了好几个同类苹果端代理软件之后，忽然发现虽然关掉了代理开关、但顶部网络还是时常连不通或者出现残余奇怪 `utun` 网卡怎么清理干净？',
        a: '彻底扫清苹果电脑残留代理痕迹按下面四板斧即可回春：① 前往「系统设置 → 网络」点击当前使用的 `Wi-Fi` 或有线接口 →「详细信息 → 代理」，把 HTTP、HTTPS、SOCKS 与自动代理配置全部强制扳回关闭保存；② 打开 Terminal 终端执行 `ls /Library/LaunchDaemons` 检查里面是不是还残留以前老旧 `ClashX` / `Clash Verge` 服务助手的 `.plist` 守护配置文件，如有不再使用的旧品牌残留按其官方文档卸载指令彻底删停；③ 进系统设置 →「通用 → 登录项与扩展 → 后台运行项/网络扩展」检查禁用遗留老插件；④ 最后执行一次 `sudo killall -HUP mDNSResponder` 刷新干净 macOS 本地 DNS 缓存，整机即如出厂般通透流畅！',
      },
      {
        q: '已经花钱买断过 iOS 版正版小火箭（Shadowrocket）或圈 X（Quantumult X）的苹果老用户，在 M 系列芯片 Mac 上可以直接免费下载 Mac App Store 已购里的 iOS 版本凑合用吗？体验差在哪？',
        a: '在搭载 M1/M2/M3/M4 芯片的苹果电脑上，打开 Mac App Store 点击左下角个人头像进入已购列表切去「iPhone 与 iPad App」标签页，确实能看到并直接免费安装部分允许运行的 iOS 移植版 Shadowrocket！用作临时轻量应急或快速查一两条节点状态十分顺手便捷。但跟真正为桌面环境打磨的 **`Clash Verge Rev`**、**`FlClash`** 或 **`Surge Mac / Stash Mac`** 相比，跑在 Mac 上的 iOS 移动移植版界面字体偏移动端竖屏、对桌面系统级快捷热键支持有限且在命令行终端深度集成上略逊一筹——既然桌面已经有完全免费且性能更顶尖开源的 `Clash Verge Rev` 可用，直接装原生态 Mac 桌面开源软件才是绝大多数 Mac 用户的更佳搭档！',
      },
      {
        q: '为什么 Mac 装上开源客户端并开启服务模式后，公司同事传给我的苹果自带 `AirDrop（隔空投送）` 或局域网的微信传输突然变得极慢或搜索不到设备？',
        a: '因为苹果生态核心的 `AirDrop`、`Handoff（接力）` 与局域网设备扫描重度依赖 **`mDNS / Bonjour` 局域广播包与点对点 P2P Wi-Fi Direct**，同时部分系统增强模式（特别是未设置好忽略私有网段的旧 TUN 配置）会错误把 `.local` 域名请求或者 `224.0.0.0/4`、`169.254.0.0/16` 与内部 `192.168.0.0/16` IP 包吸进远端加密隧道里打转导致失联！快速救法：打开您桌面客户端配置文件确认已妥当写入完整绕过局域网规则块（包含 `skip-proxy` / `fake-ip-filter` 囊括 `*.local`、`*.lan` 及苹果私有通信域名），并且确认已经同意了系统「本地网络访问授权」，问题立刻烟消云散！',
      },
      {
        q: '在苹果 macOS 终端使用 `brew upgrade` 或开发下载时常会遇上“部分海外域名能通但偶有包被重置 reset”，该如何判断是终端环境变量没配对还是节点被墙限流？',
        a: '用 Terminal 执行一句最干净的一秒对照调试法：`curl -v -I https://github.com` 对比 `curl -x http://127.0.0.1:7897 -v -I https://github.com`！如果前者卡死超时或 Connection reset by peer，而后者带着 `-x` 指定您客户端实时端口却在 0.3 秒内飞快回吐 `HTTP/2 200` 响应头——这 100% 实锤您的代理节点本身极其强壮健在，问题仅仅是您刚才的终端没有成功加载到正确的代理端口环境变量（或者 TUN 模式尚未安装后台特权服务拉起接管 `utun` 网卡）！对照补上导出指令或重装好服务模式即可瞬间满血飞奔！',
      },
      {
        q: 'macOS 安装 Clash Verge Rev 或其他代理工具的时候，“允许局域网连接（Allow LAN）”到底应该在什么场合开启，开启后会连带消耗 Mac 本身很大安全风险吗？',
        a: '只有当您希望家里同一段私有路由 Wi-Fi 下面另外几台懒得单独装客户端的手机、iPad 或者平板电脑暂时把 Mac 当成局域网关代理分享出去时才开启 **`Allow LAN`**；并且只要您在家里的路由器信任局域网络下，开启它极为安全便利！唯独要牢记两条保护纪律：**1）带着 MacBook 出门连进机场、星巴克或高校大型公共开放 Wi-Fi 的那一秒务必先随手关闭 `Allow LAN`**（否则同一个公共网段内任何人都能白嫖您的端口流量）；**2）尽量在客户端配置里顺手设定一个访问认证密钥保护端口！**',
      },
    ],
    related: [
      { title: 'Clash Verge Rev 技术档案与下载指南', href: '/clients/clash-verge-rev/', tag: '首选开源' },
      { title: 'Stash（原生同步）详细使用手册', href: '/clients/stash/', tag: '原生生态' },
      { title: 'macOS 网络异常专篇排查修复', href: '/troubleshooting/macos-network/', tag: 'Mac排障' },
      { title: '终端与开发工具 TUN 模式指南', href: '/guides/tun-mode/', tag: '模式科普' },
    ],
  },
  {
    pillar: 'clients',
    platformKey: 'Linux',
    slug: 'linux',
    title: 'Linux 客户端与无头服务器代理教程 — Mihomo / sing-box systemd 守护、环境变量与内核调优',
    h1: 'Linux 桌面与无头服务器（CLI）代理客户端部署大全：桌面图形版 vs systemd 常驻守护规范',
    description:
      '专为 Ubuntu/Debian/Arch/CentOS 桌面极客和无图形服务器打造：涵盖桌面 Clash Verge Rev/v2rayN 安装、纯控制台运行 Mihomo/sing-box 服务自启及 Docker 代理配置实战。',
    primaryKeyword: 'Linux 客户端',
    answer:
      '在 Linux 生态中运行代理客户端需严格分清**“带图形桌面工作站（Ubuntu/Fedora/Arch 等 GNOME/KDE 环境）”**与**“无图形界面（Headless CLI）的编译主机、实验室算力机及私有云端节点”**：桌面工作站推荐直接下载 `.AppImage` 或 `.deb / .rpm` 格式的 **`Clash Verge Rev`**、**`FlClash`** 或 **`Hiddify`** 一键开启图形管理；而在纯 SSH 连进去管理的**无头终端服务器或实验室算力工作站**，绝不能去装庞大的 Electron/桌面图形版，最干净高效、企业级稳定的标准工程实践是以 `systemd` 服务方式守护纯核心二进制 **`mihomo` 或 `sing-box`** 跑在后台（配合 Yacd/Metacubexd 局域网 Web 面板控制台），并精准配置终端环境变量和 `dockerd` 系统代理参数。',
    conditions: [
      '在开启内核态 TUN 虚拟网卡或以非 root 身份绑定某些特殊网络接口前，Linux 内核需确保内核已加载 `tun` 模块且为可执行核心配置 `cap_net_admin` 权限（`setcap`）。',
      '算力服务器配置外部代理加速 `pip / huggingface / apt / docker pull` 时务必谨慎保护全局默认回环及本地局域网 SSH 连入通道，切防配错路由表当场将自己踢出远程终端失联！',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS Linux 支持核心库', 'Mihomo & sing-box Linux systemd 部署文档', 'Docker Daemon HTTP Proxy 官方配置规范'],
    sections: [
      {
        heading: '一、桌面版 GUI vs 纯后端核心 CLI：Linux 环境下两种截然不同的客户端阵营',
        body: [
          'Linux 用户极其分化，一部分是日常在笔记本跑 Ubuntu/Arch 办公开发的程序员，另一部分则是在算力工作站或无显示器服务器上搞机器学习训练需要拉取 HuggingFace 模型、Docker 镜像与 Git 依赖包的工程师。下面明确把两套完全不同运行机制的软件排出来方便精准选择：',
        ],
        table: {
          caption: 'Linux 平台桌面工作站 GUI 与无头服务器 CLI 核心对比选型表',
          headers: ['工具软件 / 内核', '使用场景定位', '典型打包发放格式（GitHub 官方）', '管理操作模式', '核心注意事项与资源门槛'],
          rows: [
            ['Clash Verge Rev (Linux)', '桌面办公/开发笔记本首选', '`.deb` (Debian/Ubuntu)、`.rpm` (Fedora)、`.AppImage`', '全中文/多语种完整图形界面＋系统托盘指示图标', '部分 Wayland 桌面环境需注意环境变量兼容性，开启 TUN 需授予系统提权设置'],
            ['FlClash / Clash Nyanpasu', '跨双系统桌面极简替换', '`.deb` / `.AppImage` / Arch AUR 非官方社区源参考', '现代化跨平台流畅面板，零上手障碍直接读取 YAML', '同样需要下载核心对应处理器构型（主流 PC 选 `amd64` / ARM64 开发板如树莓派选 `arm64`）'],
            ['mihomo (纯 Go 原生核心二进制)', '纯 SSH 命令行服务器 / 容器宿主机绝对首选', '单文件独立压缩包 `mihomo-linux-amd64-v1.xx.gz`', '编写标准 `systemd` daemon 开机自启＋通过 9090 端口外接 Web 面板切换', '内存极其微弱（二三十 MB！），完全不吃系统任何显卡和图形开销，极其适合无头计算工作站'],
            ['sing-box (纯 Go 核心二进制)', '现代化极简网络路由/多协议全能宿主机底座', '官网 apt/rpm 软件源或单二进制压缩包', 'JSON 标准配置驱动 + systemd 驻留监控', '原生支持最新所有协议及混合入站栈，自带轻量高效 TUN 实现但对 JSON 配置格式要求严格'],
            ['v2rayN (Linux 桌面版) / NekoRay', '传统兼容偏单节点测试工具与复杂节点调试', '`.AppImage` 或压缩打包目录运行', '经典表格视图管理多个裸链接测试延迟非常直接', '适合把几条散装自建或通用订阅混合抓出来测试对比速度'],
          ],
        },
      },
      {
        heading: '二、无图形界面 Linux 服务器（Ubuntu/Debian）极简安全挂载 `mihomo / sing-box` 核心实战步骤',
        body: [
          '对于只有黑色终端界面的远端计算节点（比如装了 RTX GPU 卡拉海外大模型权重包），如果跑着几十 MB 单文件核心是最优雅的工程师选择。安全部署防失联四步规范如下：',
        ],
        orderedSteps: [
          '防掉线前提：先在局域网已联网的个人 PC 端把您机场买好的（必须选择支持第三方 Clash 订阅的品牌！）标准 `.yaml` 配置文件下载检验好、确认内含 `mixed-port: 7890` 以及 `external-controller: 0.0.0.0:9090`（注意局域网访问建议设置 `secret` 强随机管理密码防未授权篡改！），随后通过 SCP 传到服务器安全固定配置目录 `/etc/mihomo/config.yaml`。',
          '下载并安放纯核心执行二进制：根据 `uname -m` 确认架构（绝大多数服务器是 `x86_64` 即选 `amd64` 二进制；树莓派/ARM云选 `arm64`），从正版 GitHub 仓库取出解压重命名放进 `/usr/local/bin/mihomo`，给予执行权限 `chmod +x /usr/local/bin/mihomo`。',
          '如果不愿折腾整个机器层截流量或者担心 `TUN` 踢断公网 SSH 连接：先仅作为单纯本机端口服务启动即可！撰写一份标准的 `/etc/systemd/system/mihomo.service` 文件启用重启保活，通过 `systemctl enable --now mihomo` 拉起常驻——本机 `127.0.0.1:7890` 瞬间拥有完整分流能力且 **100% 绝对不可能影响或中断您正在连着的那条外部 SSH 通道**！',
          '如确需全透明代理却又要保护 SSH 防踢：必须在 `tun` 配置打开前提下提前放行管理端口回包路由表或给 `eth0` 入向 SSH 连接添加策略路由标记豁免；对于多数单纯下载依赖包跑训推的用户，直接采用「局部应用/终端端口变量指派」远更稳妥安全！',
        ],
      },
      {
        heading: '三、Linux 终端与开发工具链（Git / APT / Pip / Docker Engine）精准走代理速配指令表',
        body: [
          '把 `127.0.0.1:7890`（或 Clash Verge Rev 默认的 `7897`）服务安全运行起来以后，如何通知 Linux 上最顽固的各大系统包管理与容器拉取守护进程顺畅接入它？这里直接为您收好经过无数次实战验证的高频工程指令：',
        ],
        subheadings: [
          {
            title: '1. 当前终端命令行即时生效（`curl` / `git` / `pip` / `uv` / `npm` 通用）',
            body: [
              '直接在 Bash/Zsh 里贴入导出标准代理环境变量（强烈推荐顺带配置好 `no_proxy` 保护局部内部通讯和本地微服务调用不跑歪！）：',
            ],
            code: `export http_proxy="http://127.0.0.1:7890"
export https_proxy="http://127.0.0.1:7890"
export all_proxy="socks5://127.0.0.1:7890"
export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"`,
          },
          {
            title: '2. 攻克 Docker Daemon 拉取海外镜像超时（`docker pull` 不理终端环境变量！）',
            body: [
              '无数工程师最大的错觉就是在终端里先敲了 `export https_proxy` 然后以为接着跑 `docker pull ubuntu` 就能走代理——完全无效！因为实际执行镜像网络下载的是后台跑在 root 守护进程的 **`dockerd` daemon**，它彻底不读你普通用户窗口变量。标准做法是在 `/etc/systemd/system/docker.service.d/http-proxy.conf` 注入以下 Daemon 环境配置后执行 `sudo systemctl daemon-reload && sudo systemctl restart docker`：',
            ],
            code: `[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,docker.mirrors.internal,192.168.0.0/16"`,
          },
          {
            title: '3. `sudo apt update` 时环境变量消失怎么办？（`sudo -E` 传参或 APT 单独配文件）',
            body: [
              '执行 `sudo` 提权时默认安全策略会清空您当前用户导出好的代理变量！临时使用加上 `-E` 保留变量（如 `sudo -E apt update`）；或者向 `/etc/apt/apt.conf.d/proxy.conf` 单独写入指定端口（注意不用走代理拉取国内官方清华/阿里 apt 镜像源时反而不加这行最快！）。',
            ],
          },
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'Linux',
      heading: '四、Linux 操作系统可用官方开源客户端软件清单（涵盖桌面与纯内核）',
      subtitle: '拉取 ALL_CLIENTS 收录全部具有真实 Linux 官方构建与独立内核支持的项目详情对照。',
    },
    pitfalls: [
      {
        myth: '“在远端无头阿里云/实验室 GPU 服务器上，直接开一个没有经过防锁路校验的全局 TUN 配置把所有网卡出站全抓进代理，绝对最快最方便”',
        reality: 'Linux 服务器运维领域最惊心动魄的自断手脚操作！如果这台机本身是通过外网公网或跨机房路由经 SSH 接进来的，贸然拉起一套会重写 `default` 系统网关规则且没妥善做源进源出策略路由（Policy Routing）放行的全局 TUN，一按下回车的一毫秒，您的远程 SSH 连入返回包就被吸进境外隧道直接丢失！远程 SSH 永远瞬间彻底掉线锁死在外面只能求助机房重启！纯服务器端除非清楚配好了路由表防断机制，否则稳稳开本地 `127.0.0.1:7890` 端口配环境变量即可解决 99% 拉包任务！',
      },
      {
        myth: '“Ubuntu 桌面端开启 `Clash Verge Rev` 以后，浏览器打开网页全绿了，结果 Docker 和 `sudo` 脚本一样自己就会听从系统图形界面开关走代理”',
        reality: 'Linux 图形界面桌面系统（GNOME/KDE）的 Network Proxy 设置只给 Chrome/Firefox 以及极少部分 GTK 桌面程序读取，Systemd 服务（Docker、Containerd）和 `sudo` 提权工具压根不认图形界面系统代理！需要借助前文 `daemon` 守护配置文件或按需 `TUN` 模式打通最后一公里。',
      },
    ],
    checklist: {
      title: 'Linux 客户端部署及服务器拉包防出错核查清单',
      items: [
        '明确工作设备类型：图形桌面工作站装 `.deb / .AppImage` 客户端；无头计算节点部署纯净单二进制 `mihomo / sing-box` 走 systemd。',
        '先在 `uname -m` 核实 CPU 架构，选择精准匹配的 `amd64 (x86_64)` 或 `arm64 (aarch64)` 编译版本。',
        '针对带 SSH 远程管理的机器优先采用仅监听 `127.0.0.1:7890` 端口 + `http_proxy` 变量及 Docker 专属代理配置文件，切忌乱动全局路由切掉 SSH 连接。',
        '环境变量一定配全小写与大写变体及严格的 `NO_PROXY`（避开把局域网容器内部通信和集群调度绕死）。',
        '服务器本地核心配置开启 `external-controller` Web 管理接口时切记设置强密钥 `secret` 且绑定到安全回环端口，严防公网暴露控制面板被恶意接管。',
      ],
    },
    clusterLinks: [
      {
        groupName: '内核架构原理解析、软路由延伸与相关工具链接',
        items: [
          { title: 'Mihomo 核心纯服务配置文件解析', href: '/clients/mihomo/', badge: '服务端首选', note: '看懂核心二进制服务参数与如何在 Linux 上写精简稳定的独立配置' },
          { title: 'sing-box 全能现代网络通用核心简介', href: '/clients/sing-box/', badge: '新锐极客', note: '探索支持一切极新协议栈并极其适配容器及无头 Linux 的单引擎架构' },
          { title: 'Clash Verge Rev（Linux 桌面端手册）', href: '/clients/clash-verge-rev/', badge: '桌面首选', note: '包含 AppImage 权限授予、桌面 Wayland 兼容与系统代理设置详解' },
          { title: '日志隐私脱敏器（贴服务器终端日志必用）', href: '/tools/log-sanitizer/', badge: '脱敏安全', note: '往 GitHub Issues / 工单发服务器输出时先快速消抹内部密码与端口凭证' },
        ],
        plannedL3: ['Ubuntu Server 24.04 使用 systemd 极简零侵入托管 mihomo 与动态更新订阅定时脚本教程', '在 Linux Docker Compose 与大模型训练容器内部安全透传宿主机代理网络最佳实践'],
      },
    ],
    faq: [
      {
        q: '在 Linux（例如 Ubuntu Desktop 24.04）下载了 Clash Verge Rev `.AppImage` 为什么鼠标双击完全没有半点反应打不开？',
        a: '常见遇到两个 Linux 桌面安全机制卡点：① **没有授予文件可执行权限**（右键属性勾选「允许作为程序执行文件」或在终端敲 `chmod +x Clash*.AppImage`）；② **新版 Ubuntu 24.04 默认移除了 `libfuse2` 底层挂载运行库**导致所有老通用格式 `.AppImage` 打不开！在终端先跑一句 `sudo apt install libfuse2t64`（或者直接挑更省事官方发行的 `.deb` 安装包执行 `sudo apt install ./clash-verge*.deb` 双击安装最稳最没坑！）。',
      },
      {
        q: '我的服务器是在公司内网没有浏览器，机场给的 Clash 订阅链接难道必须在本地服务器直接用命令去下配置文件吗？如果机场需要自定义 UA 头才下得来 YAML 怎么办？',
        a: '直接利用 Linux 自带的 `curl` 带上标准头参数一条命令拉下来保存即可！命令格式示范：`curl -L -A "ClashMeta" "你的完整机场订阅网址" -o /etc/mihomo/config.yaml`，紧接着 `head -n 20 /etc/mihomo/config.yaml` 验证一下里面是不是干净标准的 `proxies:` YAML 节点结构而非 Cloudflare 403 HTML 报错页面，如果当地服务器无法直接访问该面板域名则用能上网的个人 PC 电脑下载完再传上服务器使用。',
      },
      {
        q: '纯终端环境下，怎么写一个规范稳定、开机自动启动且崩溃自动重启的 `systemd` 服务文件来守护后台 `mihomo` 核心运行？',
        a: '只需要创建 `/etc/systemd/system/mihomo.service` 并填入标准几行指令（注意确保 `/etc/mihomo/` 目录放好了核心配置和 `Country.mmdb / geosite.dat` 规则数据，免得离线启动卡在下载基础数据库！）：写入 `[Unit]`（`Description=Mihomo Proxy Daemon`、`After=network.target NetworkManager.service systemd-networkd.service`）、`[Service]`（`Type=simple`、`Restart=on-failure`、`RestartSec=5s`、`ExecStart=/usr/local/bin/mihomo -d /etc/mihomo` — 若确需 TUN 则加 `AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE`）以及 `[Install]`（`WantedBy=multi-user.target`），保存执行 `sudo systemctl daemon-reload && sudo systemctl enable --now mihomo`，随时 `journalctl -u mihomo -f` 查看实时清晰日志输出！',
      },
      {
        q: '远端无头 Linux 服务器在后台只开了 `127.0.0.1:7890` 本地端口，如果我想可视化点选切节点或测速，怎么通过个人电脑浏览器安全遥控这台机器的内核？',
        a: '千万不要为了省事直接把服务器的 `external-controller: 0.0.0.0:9090` 裸露在公网防火墙外面！正确又安全丝滑的工程师手法有两种：**首选方案（SSH 安全端口加密隧道映射）**：您已经在笔记本上连着这台服务器了，只需从个人电脑敲一句 **`ssh -L 9090:127.0.0.1:9090 user@你的服务器IP`** 建立单次加密本地转发端口，随后直接在自己电脑浏览器访问公开开源静态看板（如官方在线 Metacubexd 或 Yacd 页面）指向本地 `http://127.0.0.1:9090`（填入设置的 `secret` 密钥），一秒钟即可像管桌面软件一样点测延迟、切线路、看实时连接！既安全零公网暴露，又优雅极其直观。',
      },
      {
        q: '为什么在 Linux 算力工作站上使用 Python `pip` / `uv` 或 HuggingFace Hub (`hf_hub_download`) 拉超大模型文件时，即使配置了 `export https_proxy` 有时候还是瞬间报 `SSL: UNEXPECTED_EOF_WHILE_READING`？',
        a: '在大模型训练机上拉动动辄几十上百 GB 的 `.safetensors` 权重文件时极其常见！排除法如下：① 检查您选中的那台节点是不是属于“不耐连续几十分钟超大连接吞吐的普通低成本拥挤单机”或者正遭到当地运营商晚高峰带宽截流掐断，拉巨无霸模型大文件应当专门切换去高容忍长连接大带宽的专线节点（若配有大流量走量专包可定向切换过去）；② 检查您终端导出的地址协议千万别手抖写错——必须全小写和大写均使用 `http://127.0.0.1:7890` 而非 `https://`；③ 若某框架调用了底层特殊下载库忽略传统 HTTP 变量时，可以临时借助 `proxychains4` 包裹命令或者仔细查验该库（如 `git config --global http.proxy` / `huggingface-cli` 使用 `HF_ENDPOINT` 与代理配合）以确保流量真正进入可靠加密隧道。',
      },
      {
        q: '在桌面 Ubuntu/Arch Linux 下运行 `Clash Verge Rev` 如果开启 `Wayland` 显示服务器环境（如新版本 Fedora/Ubuntu）遇到窗体白屏、缩放模糊或者托盘小图标干脆不显示怎么办？',
        a: '由于现代 Linux 桌面正在从传统 Xorg 全面过渡到 Wayland，部分基于 WebKitGTK / Tauri 或 Electron 构建的图形桌面程序会撞上硬件 GPU 合成兼容性小毛病。实用立效解方有三条：① 如果开启软件主窗口直接变成一块透明空白黑框，从终端启动加上环境变量强制走回兼容渲染或禁用 dmabuf：`WEBKIT_DISABLE_DMABUF_RENDERER=1 clash-verge` 一秒恢复清晰字体视图；② 若系统右上角缺失托盘小猫图标（GNOME 默认隐藏传统状态托盘），前往浏览器安装并启用官方的 GNOME 扩展 `AppIndicator and KStatusNotifierItem Support` 重登桌面立即正常现身；③ 或尝试并行对比基于 Flutter 构建的 **`FlClash`** 与纯核心控制台搭配浏览器前端控制台架构。',
      },
      {
        q: '我在 Linux 桌面系统把软件自带的系统代理配置开启后，发现系统里的 Terminal 和 Python 照样直接裸连出海失败，Linux 的「TUN 模式」必须手动给内核授 `CAP_NET_ADMIN` 权限吗？',
        a: '完全正确且这正是无数 Linux 新人碰壁卡住的硬核底层安全墙！不像 Windows 只要鼠标右键弹一次 UAC 框就能启动 Wintun，Linux 内核极其严谨地把建立 `tun0` 虚拟网卡并操作全局系统路由表的特权锁定在 `root` 或者明确持有 **`CAP_NET_ADMIN`** 能力标记的进程上！如果您不愿平时直接以极其危险的 `sudo` 权限运行一整个桌面大型 GUI 界面程序（桌面框架如 WebKit/Chromium 通常也拒绝以 root 权限直接启动），标准且极优雅的解决办法有二：① 只针对单独的底层核心二进制执行一次授权指令 `sudo setcap cap_net_admin,cap_net_bind_service=+ep /path/to/mihomo`（让引擎自身拥有拉起 TUN 能力即可，桌面壳保留安全普通用户身份）；② 或者直接装用支持完整 `systemd` 特权分离架构的新版软件服务守护模式，从此开 TUN 一路亮绿毫无安全警告！',
      },
      {
        q: '如果我在实验室的 Linux 多用户共享计算工作站上跑了个 `mihomo` 监听在 `127.0.0.1:7897` 给自己训练模型下 HuggingFace 权重，怎样防止同宿舍或同服务器的其他共用宿主机同学误连蹭爆我的个人节点流量？',
        a: '如果这台多用户公用服务器的 `127.0.0.1` 回环地址对机器上所有登录 Linux 账户都能互通访问，为了保护自己花钱买来的私人节点配额不被同机他人测试脚本无意蹭光，您可以在配置文件中的入口配置设置一层**独立用户名与密码鉴权验证（`authentication: ["username:strongpassword"]`）**（或者如果是跑在独立容器里则通过宿主本地 Unix Domain Socket 及用户级防火墙精准隔离绑定），并在自己终端 `export https_proxy=http://username:password@127.0.0.1:7897`！这样同一台机器上哪怕几十个同学各自开着训练进程，没有密码认证的人一字节也蹭不走您珍贵的机场额度！',
      },
      {
        q: '用 `v2rayA` 搭配 Docker 部署在家庭 Debian 小主机 / NAS 上，跟传统直接在宿主机系统里跑单二进制 `mihomo.service` 比起来哪个省心维护成本更低？',
        a: '按运维需求对号选取即可：① 如果这台小主机本身就是用着极顺手的 Debian/Ubuntu 且平时只需要给**局域网内部或者当前宿主机 Docker 跑一个可视化网页控台方便随时用浏览器进门点选切换几条机场线（不爱进黑乎乎 SSH 终端改配置文件）**，用 Docker 加 `--network=host` 模式配合必要权限挂起 **`v2rayA`** 只需一两分钟就能拿出一套高颜值响应式 Web 面板；② 反之如果您本身追求最极致的系统零容器化开销（仅吃 ~25MB 内存）、要求严丝合缝搭配精细复杂的 `Mihomo` 规则模板并借助 SSH 端口映射管理控制面板，那么原生单文件 `systemd + mihomo` 二进制守护方案则是性能及系统纯洁度的绝对标杆！',
      },
      {
        q: '在 Linux Ubuntu/Fedora 桌面上刚跑通代理客户端看网页飞快，怎么在 VS Code 或者 JetBrains 系列 IDE 中防止部分扩展连不上外部插件市场或大模型补全接口？',
        a: '由于 Linux 桌面各个发行版对 GNOME/KDE 系统代理环境变量的继承方式远不如 Windows 统一整齐，很多基于 Electron、Java/JVM 构建的大型编程软件不会实时追踪桌面代理开关变化！最省心一劳永逸的做法只有两条：① 若条件允许直接在客户端开启支持系统级透明拦截的 **TUN 模式**（记得先按权限授 `CAP_NET_ADMIN`）；② 如仅使用传统系统代理混合端口，则直接进入 VS Code 设置搜 `http.proxy` 与 `JetBrains Settings -> Appearance & Behavior -> System Settings -> HTTP Proxy` 明确填入当前软件监听的端口地址 `127.0.0.1:7897`！',
      },
    ],
    related: [
      { title: 'Mihomo 内核极简核心原理及文档', href: '/clients/mihomo/', tag: '服务器核心' },
      { title: 'sing-box 现代通用平台底座介绍', href: '/clients/sing-box/', tag: '新锐核心' },
      { title: 'Clash Verge Rev Linux 桌面指导', href: '/clients/clash-verge-rev/', tag: '桌面客户端' },
      { title: '日志隐私信息本地脱敏防护器', href: '/tools/log-sanitizer/', tag: '排障工具' },
    ],
  },
];
