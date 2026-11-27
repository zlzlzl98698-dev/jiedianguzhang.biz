import type { PillarTopicDoc } from './types';

export const CLIENT_APP_TOPICS_6: PillarTopicDoc[] = [
  {
    pillar: 'clients',
    slug: 'clash-nyanpasu',
    title: 'Clash Nyanpasu 使用评测与指南 — Mihomo / Clash-RS 多内核切换与链式 Merge 增强解析',
    h1: 'Clash Nyanpasu（桌面端）技术档案：双内核自由切换、链式配置增强 Merge 及安装排障指南',
    description:
      '系统解析社区颇具人气的现代跨平台开源桌面软件 Clash Nyanpasu（github.com/libnyanpasu/clash-nyanpasu）：涵盖 Mihomo 与 Clash-RS 双引擎对比、链式配置覆盖 Merge 脚本报错排查及 Windows/Mac/Linux 安装校验。',
    primaryKeyword: 'Clash Nyanpasu',
    answer:
      '**Clash Nyanpasu（昵称 Nyanpasu）** 是一款在早期 Clash Verge 生态分叉演进出来的现代跨平台开源桌面客户端，支持 **Windows、macOS 与 Linux** 三大桌面环境，唯一官方安全源为 **`https://github.com/libnyanpasu/clash-nyanpasu`**。与主打极高用户保有量和轻量简洁的同门兄弟 `Clash Verge Rev` 相比，Nyanpasu 最大工程特色在于**原生提供极丰富优雅的「链式配置增强工作流（Chain Merge / Script）」**以及支持用户在经典主流 **`Mihomo` 与用 Rust 语言重构编写的 `Clash-RS` 多引擎之间随时对比切换实验**！日常排障核心围绕合并链脚本语法报错及标准服务模式 TUN 权限放行。',
    conditions: [
      '适用三大桌面系统（Windows / macOS / Linux）；手机用户请在 Android 挑选 FlClash / v2rayNG / Karing，苹果选小火箭或 Stash。',
      '普通零基础日常稳定用户直接使用默认开启的 **Mihomo 内核** 即可；实验特性 `Clash-RS` 更偏向爱测新技术栈与内存表现的技术玩家对比检验。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS Clash Nyanpasu 官方档', 'libnyanpasu/clash-nyanpasu GitHub 仓库说明', 'Mihomo / Clash-RS 多核管理规范'],
    sections: [
      {
        heading: '一、Clash Nyanpasu 核实技术规格与和 `Clash Verge Rev` 精准差异分界',
        body: [
          '桌面玩家在浏览 GitHub 上活跃维护的开源桌面端时，十有八九都会在 **`Clash Verge Rev`**、**`FlClash`** 和 **`Clash Nyanpasu`** 之间产生一丝选择困惑。把它们放在同张技术透视表里对比，高下差异根本不是“谁对谁错”，而是侧重工具理念各自精彩：',
        ],
        table: {
          caption: 'Clash Nyanpasu 核心参数架构、多引擎差异及常见坑点一览',
          headers: ['核心技术维度', 'Clash Nyanpasu 核定记录详情', '使用配置特别叮嘱提醒'],
          rows: [
            ['核心可切换引擎', '**Mihomo (原 Clash.Meta) ＋ Clash-RS（Rust 实现）**', '支持双内核对比体验，但日常重稳生产建议稳稳锚定在协议支撑最齐全的 Mihomo 核心'],
            ['跨桌面平台覆盖', 'Windows / macOS (Apple Silicon & Intel) / Linux', '切勿混入早期非官方国内镜像打包端，认准 **`libnyanpasu`** 官方 Release 作者签名'],
            ['核心独家特色', '**Chain Merge（链式配置增强叠加工作流）** ＋ 高定制视觉主题', '能够极其优雅地用模块拼接把好几段分离的 DNS、Rules 和 JS 节点修饰拼入同一订阅'],
            ['配置与订阅适配', '完整兼容标准 Clash / Mihomo YAML 订阅链接', '不支持仅支持自有闭源客户端的品牌，购买机场须确认允许导出第三方标准文件'],
            ['常见排查主要卡点', '配置合并链脚本语法错误致使核心启动失败 / 7890 端口冲突 / TUN 服务授权', '如果一加上新 Chain 合并规则就提示红字加载挂掉，立即依次逐个禁用合并链定位哪段有语法错误！'],
          ],
        },
        subheadings: [
          {
            title: '1. 什么是「链式配置增强（Chain Merge / Script）」？极客写规则的神器在哪里？',
            body: [
              '假设你想在机场自动拉取回来的基础配置之上做三件互不相干的事：第 1 件事想追加自己定制的一组 `OpenAI/Claude` 手动稳定防风控规则；第 2 件事想把办公室特定私有服务器写进固定直连白名单；第 3 件事希望换掉默认很慢的公共 DNS。过去你要把这三段东西混揉进一大坨凌乱难看的单文件脚本里，以后稍微删一点就容易报错崩掉。而 **Nyanpasu 允许像“流水线积木链条”一样，把这三项各自写成三个互不污染的独立微型 Merge/Script 小积木模块并按序挂进这条订阅后面**！哪天不想用公司内网规则了只需关掉中间那一块积木开关，零痛感丝滑解耦！',
            ],
          },
          {
            title: '2. 实验性引擎 `Clash-RS` vs 行业事实主力 `Mihomo`：普通用户该选哪个内核跑？',
            body: [
              'Nyanpasu 内置支持直接在界面点切 `Mihomo`、`Mihomo Alpha` 以及由 Rust 编写的轻量替代核心 `Clash-RS`。客观实话：**95% 日常稳定用网（尤其是您的主力机场包含 Hysteria 2、VLESS-Reality、AnyTLS 或者大量非标增强规则集写法）时，老老实实保持启用最成熟通用的 `Mihomo` 内核最安稳靠谱！** `Clash-RS` 适合看重极致轻内存探索和喜欢体验 Rust 社区新型轻量实验性核心的开发者用来验证常规 Shadowsocks/Trojan 节点性能。',
            ],
          },
        ],
      },
      {
        heading: '二、安装正版 Nyanpasu 后防重连报错与端口/服务模式稳态调校',
        body: [
          '装好软件导入常规 Clash 机场订阅后，照下面四步排查保证桌面不发生低级堵死卡壳：',
        ],
        orderedSteps: [
          '安装芯片版本千万核实对位：macOS M1/M2/M3/M4 用户去 GitHub Releases 下载带 **`aarch64 / arm64`** 标记安装包；Windows 主流机器挑 `x64`（注意如遇安全中心把无商业数字签名的内核二进制误杀移入隔离区，先对照确认源自 `libnyanpasu` 原仓库，再去 Windows 安全中心还原并针对这单文件夹加放行白名单）。',
          '处理多端切换下的 **「端口冲突（Port conflict）」与残留系统代理钩子**：如果您这台电脑刚刚从旧款停更 `Clash for Windows` 或 `Clash Verge Rev` 切过来体验 Nyanpasu，启动前必定先确认旧软件已被完完全全彻底退出了（不是最小化进托盘！而且要关闭旧软件的 System Proxy 和卸载老旧服务模式 Service）。如提示端口被占，Windows 用 `netstat -ano | findstr 7890` 查看冲突进程 PID 彻底清理。',
          '区分系统代理 vs 开启服务模式（Service Mode）起 TUN：日常仅在 Chrome/Edge 查资料开「系统代理」既省事又不占驱动权；需要接管命令行 terminal、`git`、`Docker` 或全电脑进程穿透则安装授权一次系统后台服务（Service Mode）随后开启 **TUN 虚拟网卡开关**。',
          '保持 `Rule（规则模式）` 作为长期默认设定：避开 Global 全局导致看爱奇艺和下载大包吃光海外流量，同时确保 AI 策略组切向稳定的美国或日本单一优选节点。',
        ],
      },
      {
        heading: '三、快速搞定“Chain 合并脚本报错重载失败”与核日志分析',
        body: [
          '由于 Nyanpasu 高度鼓励玩家使用强大的链式增强组合功能，它目前最独特的一类常见故障也就聚焦在这里：',
        ],
        bullets: [
          '症状：修改添加了一条网上抄来的链条合并脚本（Merge YAML / Script JS）后点保存应用，顶部当场爆出一长串报错弹窗提示内核无法重载生效！',
          '排查修复步法：① **立刻通过链管理界面把刚刚最后启用/编辑的那一个单项合并小模块勾选禁用（Disable）** 点应用验证——通常一秒内原先全部节点恢复顺畅连接！② 仔细查看被禁用那段合并文本的语法缩进：YAML 合并最常错在用成了 `Tab` 键而没有用纯粹的双空格缩进、或者 JS 脚本内少括弧/拼错了已升级新版内核的参数字段名（如把老式规则写死进了严格的新 `dns:` 结构块）。③ 实在拿不准报错原因想截屏求助社群前，一定切记先将本地配置日志通过 `/tools/log-sanitizer/` 脱敏打码抹除所有认证 Key 与订阅 URL 后再发！',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'mihomo',
      heading: '四、同 Mihomo 跨端开源桌面客户端家族深度横评参照（Nyanpasu vs Verge Rev vs FlClash）',
      subtitle: '实时展示全站库内统一调用强劲 Mihomo 核心的所有跨平台安全应用明细档案，直观比较谁最合你的操作习性。',
    },
    pitfalls: [
      {
        myth: '“Clash Nyanpasu 支持好几个内核甚至能用 Rust 核心 Clash-RS，我全装好了后随便点切过去试肯定每一条机场节点都能通得更快”',
        reality: '大概率会碰一鼻子解析报错灰！因为绝大多数商业机场专门按照 **Mihomo (原 Clash.Meta)** 支持的全协议标准去生成下发配置（特别是近两年极其高发的 `AnyTLS`、`VLESS-Reality` 以及高度定制化嵌套策略参数等），更换至设计思路与支持进程仍在迅速追赶期的实验核心如 `Clash-RS` 时，可能会把部分尚未完全兼容的新协议字段当场拒绝读取而丢失节点甚至挂起启动！日常求全协议 100% 稳定务必认准切换使用官方默认主力 `Mihomo`！',
      },
      {
        myth: '“为了彻底优化网络，我在网上一个博客看到了一份极其复杂的七八段混合 Chain 脚本合集，我连代码逻辑都不看直接整包一口气全部挂载在 Nyanpasu 链里开启”',
        reality: '最危险的盲插坏习惯！一来你无从确认他人写的 JavaScript 脚本里面有没有隐晦多插了一条“偷偷往某未知域名发回流量统计甚至重改你的分流指向恶意跳转”的后门代码；二来七八段互不协调的覆盖脚本往往因为重重改写同一张 `rules / dns` 树直接把你正常的国内外解析逻辑覆盖成一个大环路死锁！自己能看得懂的 **1–2 段简洁核心扩充（比如锁死 AI 固定节点＋加几条私有内网豁免）** 远强于百行废代码。',
      },
    ],
    checklist: {
      title: '桌面使用 Clash Nyanpasu 保持丝滑稳定与零错加载五项核对清单',
      items: [
        '核实安装包100% 下载自开源开发者原仓库 `github.com/libnyanpasu/clash-nyanpasu`（匹配正确系统与芯片架构）。',
        '日常使用将底层引擎牢牢保持默认于兼容性最完备的 **`Mihomo` 标准正式内核**；切勿在复杂商用多协议订阅上强换实验核。',
        '向服务商获取明确支持的标准 Clash YAML 配置导入，并先彻底卸载清理掉系统内任何前序遗留同类旧客户端以免端口占用碰撞。',
        '引入外部 Chain Merge / JS 覆写积木模块时坚持极简看得懂原则；一旦改坏爆出重载红字按“逐个关闭新加链块”二分排错秒复位。',
        '发工单或上开源 Issues 反馈核心异常之前，先经由 `/tools/log-sanitizer/` 把个人域名令牌凭证抹除干净防泄漏。',
      ],
    },
    clusterLinks: [
      {
        groupName: '桌面端双雄（CVR vs Nyanpasu）、TUN/端口冲突排查与 YAML 教程',
        items: [
          { title: 'Clash Verge Rev 桌面标准首选档案对比', href: '/clients/clash-verge-rev/', badge: '同源主力', note: '同样基于 Tauri+Mihomo 演进而来，比较 Verge Rev 与 Nyanpasu 各自生态与界面取舍' },
          { title: 'TUN 虚拟网卡与系统服务模式排障专解', href: '/troubleshooting/tun-mode-failed/', badge: 'TUN排障', note: '当开启虚拟网卡出现无权限、红叉启动失败或接管后整机没网时必读教程' },
          { title: '本地 7890 / 7897 端口冲突占用检测修复', href: '/troubleshooting/port-conflict/', badge: '端口排障', note: '手把手用命令行抓出哪款残留老服务占死了混合代理口不放手' },
          { title: 'Clash YAML 配置文件写法及规则避坑指南', href: '/guides/clash-config/', badge: '配置教程', note: '从结构上彻底学明白怎么安全写不报错的分流 Chain Merge 拼接块' },
        ],
        plannedL3: ['Nyanpasu Chain 链式覆写极佳范例：如何把「公司内网直连块 ＋ AI 手动组锁块」优雅拆开托管', '同一台 Windows 上 Clash Nyanpasu vs Clash Verge Rev 界面内存资源开销对照测试'],
      },
    ],
    faq: [
      {
        q: '同样都是源自早期 Clash Verge 血液、长相和桌面用法都很相像，普通用户该选 `Clash Verge Rev` 还是 `Clash Nyanpasu`？',
        a: '可以凭两句清晰判断落地：**如果您更看重最大的社区文档覆盖体量、最稳步保守极少花样折腾的“装好即用不出错首选桌面端”，`Clash Verge Rev` 是当前桌面绝对主流大基数稳选**；而 **如果您偏爱更精细精致 UI 调节主题美学、热衷把长长的修改规则用模块化“链式积木（Chain Merge）”分门别类拼接管理、甚至偶尔有兴趣体会一下 Rust 编写实验性 `Clash-RS` 引擎差异的玩家，那么 `Clash Nyanpasu` 用起来会让你倍感酷爽流畅**！两款均属纯粹透明开源安全精品工具，绝无踩雷担忧。',
      },
      {
        q: '为什么我在 Nyanpasu 已经把某个新加进去出错的链条配置（Chain）内容全部清空删成空白文档保存，软件好像还在报加载警告？',
        a: '注意！把一段 Merge 或 Script 文件的文本全部删成“全空白（0 字节文件）”，如果该合并链文件前面对应的开关依然保持着“勾选启用（Enabled）”状态，软件在合并执行流中去解析一个彻底空文本 YAML 时某些版本照样可能扔出 `null merge target` 解析报错！最干净彻底的关闭办法永远不是清空文件内容留着空壳开启，而是**直接点击卡片上面的切换滑块将该条规则链「禁用取消勾选（Disable）」或者干脆删除这一整条 Chain 卡片再点重载**！',
      },
      {
        q: '在 Windows 上更新升级了新版 Nyanpasu，打开后原本写好的 TUN 服务模式突然显示未安装、点不开 TUN 虚拟网卡怎么快速恢复？',
        a: 'Windows 安装更新涵盖内核/服务守护升级后经常发生底层服务注册路径变更或需要重获管理员签名验证！一分钟标准恢复步法：进入软件「设置（Settings）」→ 在「服务模式（Service Mode）」右侧先点一下 **卸载（Uninstall）** 清空旧版残留服务条目 → 右键桌面软件图标选择一次「以管理员身份运行」打开重新点一下 **安装服务模式**，等到指示点变回绿灯成功后再切回日常常规启动，TUN 立刻重焕生机！',
      },
      {
        q: '我在 Clash Nyanpasu 的侧边栏「系统代理 / TUN / 允许局域网」之外还看到一个设置混口和外部控制面板端口 `9090`，怎么防止被内网他人改我的节点？',
        a: '若平时仅仅是在个人自己独立工作的 PC 桌面操控使用，根本没有从手机外部浏览器或者其它设备连进电脑遥控修改代理规则的必要，那么建议保持 **`external-controller` 默认仅仅监听绑定在本机回环 `127.0.0.1:9090` 上（绝不改成 `0.0.0.0`！）**；与此同时在软件「核心配置 / Clash 设置」里面给外部接口顺手设下一串随机密码 **`Secret`**，就算同在一个宿舍/公共开放 Wi-Fi 下的任何人想探测您的代理端管理端口也完全被拒之门外毫无下手空隙！',
      },
      {
        q: '每次从一家老牌机场复制订阅到 Nyanpasu 并加上链式覆盖规则之后，想要把目前完全调试妥当的配置迁移同步去公司另一台 MacBook 上要重头再敲一遍吗？',
        a: '完全无需重头再来一次重复配置劳动！Clash Nyanpasu 内置支持极优雅便捷的 **「配置导出备份及全配置目录还原（包括您精心调试好的局部链条合并积木脚本、合并样式设置与订阅记录）」**，或者如果您熟悉使用私人加密 Git/安全个人云盘（绝非未加密公开分享目录！），把配置导出文件与单独剥离出来的通用小 Chain 模块脚本在安全可信环境下同步移入另外一台已经按芯片架构（Apple Silicon 请装 `aarch64` 版）安装好 Nyanpasu 的新设备上再轻轻一导入更新即可！',
      },
      {
        q: '在 Clash Nyanpasu 里面怎么区分某个问题到底是“我的电脑本身和 Nyanpasu 壳有冲突”，还是我切过去的某一个实验内核（如 `Clash-RS` vs `Mihomo`）报的错误？',
        a: '只需做一次 10 秒钟对照试验即可瞬间划清责任线：① 如果遇到配置加载红报错、节点不显示或者某条特定分流策略不生效——第一步进「核心设置」将引擎切换回到标准稳定发布的 **`Mihomo`** 内核点重载！如果切回 Mihomo 之后一切立变绿色畅通，即说明问题 100% 是实验中其他核暂未兼容机场配置中的某些高阶字段；② 如果切回标准内核后依然打不开网页（但延迟绿灯亮着），则对照查一查浏览器是不是残留了旧插件抢占端口（SwitchyOmega），或者按 `netstat -ano` 查验本地混合口端口有没有被先前安装的另一款加速器或老版软件强占！',
      },
      {
        q: '很多极客在对比 Nyanpasu 与其他桌面客户端时经常提到“无感静默开机自启 + 默认系统代理不弹窗”，Nyanpasu 开启这项设定有什么特别注意？',
        a: '记住与所有 Windows 现代桌面端共通的那一条规则：**绝不要在 Windows 右键程序图标的属性里硬勾“以管理员身份运行此程序”去实现开机自启**（这反而会招致系统 UAC 拦截直接把后台自启封掉！）！正确的丝滑做法是在保持常规非管理员用户态打开开机自启（Auto Launch）的前提下，于软件设定里面专门按提示单次点击安装一次后台 **`服务模式（Service Mode）`**！一旦服务注册入系统服务库，以后每次开机登录系统即可悄无声息于 1 秒内在系统托盘点亮服务且免密码直接随时开关强劲的全电脑 TUN 模式！',
      },
      {
        q: '为什么把订阅加进 Clash Nyanpasu 之后，有些自带多分组的机场在我的策略视图里面只看得出很少几条节点、或者节点全藏进了一颗收缩按钮里面？',
        a: '检查 Nyanpasu 的 **「Proxies（代理选择）」视图布局开关**：Nyanpasu 高度支持现代化的多列分组与极简紧凑卡片渲染模式，某些机场配置文件会把所有节点折叠在一个名为 `Proxy` 或 `自动选择` 的折叠策略卡片内部，您只需点击一下对应策略分组右侧的小展开箭头或者切到详细列表样式，全部分支节点与对应延迟数字就会立刻舒展铺开！同时请随时核查顶部的总规则工作模式明确亮在 **`Rule（规则分流）`** 而非错切至 Direct 直连。',
      },
      {
        q: '桌面端在同时测试多款工具（如安装过 Clash Verge Rev 又装上 Nyanpasu）以后，想让两款共用同一套手写修改好的外部规则集合库而不占双倍磁盘维护麻烦怎么搞？',
        a: '最干净零冲突的共用方案是把您自己平时打理的本地常用规则（比如自己维护的一份直连自定义白名单 `.yaml` 或小文本 `.txt`）放到电脑一个固定且不随软件升级被覆盖的独立公共路径文件夹中（例如 `D:\ProxyRules\my-custom.yaml`），然后在两个工具各自的扩展配置里利用本地文件路径引入引用同一份核心列表文件！唯独记得两款软件程序本身存放的各自 Profiles 数据库目录必须完全隔离，且运行开关同一时间只能启动其中之一避免端口冲突。',
      },
    ],
    related: [
      { title: 'Clash Verge Rev 官方深度档案页', href: '/clients/clash-verge-rev/', tag: '兄弟主流' },
      { title: 'Mihomo 内核核心特性与机理详解', href: '/clients/mihomo/', tag: '底层内核' },
      { title: 'TUN 虚拟网卡故障排查与权限治本', href: '/troubleshooting/tun-mode-failed/', tag: 'TUN排障' },
      { title: 'Windows 客户端完整对比选购大全', href: '/clients/windows/', tag: 'Win汇总' },
    ],
  },
  {
    pillar: 'clients',
    slug: 'nekobox',
    title: 'NekoBox for Android（NB4A）警告及配置指南 — 严打 Google Play 第三方同名包与高阶调参',
    h1: 'NekoBox for Android（NB4A）官方档案与重要安全提示：Google Play 同名仿冒高危排查及替代选择',
    description:
      '详尽介绍基于 sing-box 的安卓极客代理工具 NekoBox for Android（github.com/MatsuriDayo/NekoBoxForAndroid）：明确发出“严防 Google Play 遭第三方接管同名应用”安全告警，涵括高阶参数调整与对新手更佳的安全平替（v2rayNG / FlClash / Hiddify）。',
    primaryKeyword: 'NekoBox',
    answer:
      '**NekoBox for Android（常缩写 NB4A）** 是一款在早期极客安卓群体中口碑不错的基于 **`sing-box`** 核心引擎的多功能开源代理客户端，原生兼容单节点链接、Base64 通用订阅与极细粒度的 sing-box 自定义参数链式路由（唯一官方源：`https://github.com/MatsuriDayo/NekoBoxForAndroid`）。**但站在当前最新安全实态下使用它有一道极端重要且必须亮起红灯的安全预警：** 1）官方仓库已公开提醒目前项目处于维护资源极其有限的 **`caution`（谨慎关注状态）**；**2）官方尤为严厉地声明警告：绝不要使用 Google Play 应用商店中那个名字一模一样却早已被不明第三方势力接管控制上架的所谓同名 NekoBox 软件！** 对大多数普通日常用户，更推荐直接选用仍在全速活跃更新的 **`v2rayNG`、`FlClash`、`Karing` 或 `Hiddify`**。',
    conditions: [
      '严禁在 Google Play 商店直接搜中文/英文名下载安装 NekoBox（官方已明确证实该商店上架包脱离原作者控制，存在严重第三方控制及广告篡改高危隐患）！',
      '原 GitHub 官方项目目前处于维护人力极有限阶段，极少数前沿极新传输参数若与旧版内置核心不匹配报错属于已知边界，小白用户强烈建议转向主动活跃维护开源软件替代。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS NekoBox 官方安全记录', 'MatsuriDayo/NekoBoxForAndroid 官方 GitHub 警告声明', 'Google Play 仿冒应用防雷指南'],
    sections: [
      {
        heading: '一、务必先读红线：NekoBox（NB4A）的现状实态、风险告警与官方唯一源检验',
        body: [
          '作为早期率先把强劲新锐的 `sing-box` 引入安卓手机世界的高定制开源神器之一，NekoBox 曾陪很多极客渡过早期缺乏好端用工具的岁月。但软件维护生态和商业商店抢注风波随着时间推移发生了剧烈演变，现在考虑使用或者手机里正装有它的用户，必须首先清晰对照下表全部事实边界：',
        ],
        table: {
          caption: 'NekoBox for Android（NB4A）技术档案现状、维护预警及防骗对比清单',
          headers: ['核心评价维度', '站点核实记录实态说明', '行动建议与安全红线警示'],
          rows: [
            ['当前维护活跃状态', '**`caution`（官方说明维护资源有限、低频停滞观察状态）**', '极客有明确 sing-box 特化调优刚需仍可用原 GitHub 源码验证包；日常小白千万首选活跃工具'],
            ['**最大安全红灯雷区**', '**Google Play 同名软件已被第三方抢控/接管**（官方明文发公告警告切勿安装！）', '如果您的 NekoBox 是早年在谷歌应用商店顺手直接点装的，**请立刻卸载清理并严防内含不明广告与后门！**'],
            ['唯一安全可信地址', '`https://github.com/MatsuriDayo/NekoBoxForAndroid`', '只从该唯一 GitHub 官方 Releases 下载 APK 并认真核对校验指纹'],
            ['引擎及协议兼容度', 'sing-box 核心（支持 VLESS、VMess、Trojan、SS、Hy2、TUIC）', '随着新版服务端不断升级新特性，长久未随上游即时热更新的旧版内核部分新节点可能报参错'],
            ['极力推荐平替矩阵', '单链接省电看 **`v2rayNG`** · 多格式自动选 **`Karing / Hiddify`** · Clash 看 **`FlClash`**', '全员皆为纯洁高活跃更新维护的 100% 免费开源社区明星端，安稳省心十倍以上！'],
          ],
        },
        subheadings: [
          {
            title: '1. 为何“Google Play 商店下载的正牌名字 App”也会变成高危隐患？还原接管事件原委',
            body: [
              '很多习惯“只要进苹果商店或者 Google Play 官方商店点下载就绝对安全无毒”的用户极其容易在此事上栽跟头！早期部分开源软件原作者出于专注核心开发精力有限，可能未去注册或后来放弃/转交过 Play 商店对应的包名上架维护权，或者早年间某个第三方发行者抢先占下了几乎一模一样的应用名称与图标！原作者在 **MatsuriDayo 官方 GitHub 首页顶部用醒目加粗提示明确发话警告**：Google Play 平台上架运行的所谓同名 NekoBox 软件早已不属于其安全维护控制范围，存在被第三方恶意注入流氓弹窗广告甚至偷传后台配置隐私的高风险！',
            ],
          },
          {
            title: '2. 既然有现成更好的活跃替代软件，NekoBox 本身究竟还有哪一丝难以割舍的极客应用场景？',
            body: [
              '客观而言，如果您是一位极其熟悉的资深开发者或者特定场景老玩家（比如专门要在 Android 上调试极为冷门刁钻的链式前置/后置代理组合，手动逐项填入极其精细的 sing-box 本地出站 JSON 片段、开启精确到分包日志追踪排错），NekoBox 当年精细的纯表格表单微调能力仍有一席之地——前提依然是您百分百核对是从原开发者唯一的 GitHub 归档发布页安全获取 APK！',
            ],
          },
        ],
      },
      {
        heading: '二、如果你坚持在 Android 手机仅用安全原版 NekoBox，最需要注意哪几项设置？',
        body: [
          '对于手头机器确实安全装着原版 GitHub 源 NB4A、暂不想立刻折腾迁出的老用户，守住以下三项确保既不出错也不暴露隐私：',
        ],
        orderedSteps: [
          '第一步核实包签名与彻底替换谷歌商店版：进手机设置查一下软件版本号及安装包出处——凡有任何怀疑是从第三方网盘或者 Google Play 安装来的版本，二话不说彻底卸载后改从官方网站仓库或果断迁往更活跃的高星活跃项目（如 `v2rayNG / Karing / FlClash`）并重置更换一次自己机场后台的旧订阅密钥链接（防止敏感机场认证凭证已曾暴露在外）！',
          '第二步合理处置新服务器协议识别报错：如果您买的新机场用上了最新的 Hysteria 2 魔改或极端现代版 Reality 新特性，老态内置核心可能弹出启动报错，这时不要再瞎调参数了，直接把那份新订阅改丢给活跃保持着最新版核心跟进的 **`Karing`、`Hiddify` 或 `v2rayNG`**！',
          '第三步保持基础安卓防掉流设置：同其它所有 Android 客户端一致，进软件勾选分应用绕行模式屏蔽国产常见软件直连，在手机设置放开无限制电量优化防止黑屏 5 分钟遭到杀后台断流。',
        ],
      },
      {
        heading: '三、由 NekoBox 平滑安全迁往 `v2rayNG / Karing / Hiddify / FlClash` 无损过渡对照',
        body: [
          '如果您今天看完本篇安全警示准备告别风险不明、低活跃维护老工具，一分钟就能无缝搬迁去当下最好用全开源新端，连原有的老机场订阅地址都丝毫不用改花钱重买：',
        ],
        bullets: [
          '如果之前只在 NekoBox 放单节点和 Base64 通用订阅且极其依赖省电轻量手感 → 闭眼直迁 **`v2rayNG`**（2dust 原仓库下载 `arm64-v8a`），上手五秒钟极顺极快！',
          '如果之前偏爱 NekoBox 下面支持强力 `sing-box` 内核能自动吞入很多种不同协议格式的优势 → 闭眼直迁 **`Karing`** 或 **`Hiddify`**，同样依托最新版持续飞速迭代更新的 sing-box 强大引擎，且功能极其现代易上手！',
          '如果平时在电脑用 Clash Verge Rev 而安卓也想保持一模一样的配置管理手感 → 直接迁移至 **`FlClash`**！',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'Android',
      heading: '四、强烈建议普通安卓用户优先比选迁移的活跃开源替代矩阵',
      subtitle: '拉取数据库全部支持 Android 生态的工具详情对照，一眼看清 NekoBox 的谨慎警示标识与其周边活跃度最高的安全替选方案。',
    },
    pitfalls: [
      {
        myth: '“我在 Google Play 官方商店自己搜 `NekoBox` 点绿色 Install 装进去的！官方谷歌商店审查那么严肯定百分之百是安全原作者正版吧？”',
        reality: '大错特错的致命盲信！这正是最具代表性的“供应链商店名义接管坑”——哪怕连原作者自己都在官方 GitHub 主页置顶挂出了警告声明提醒用户：**千万别装 Google Play 上面那个已经被不知名第三方接手控制的同名版本 NekoBox**！软件安全校验永远应当穿透“表层商店名字”，老老实实死认原作者的唯一官方发布仓库路径（特别是开源技术安全工具）！',
      },
      {
        myth: '“用了很多年老版 NekoBox 最近导入一家新买的极客机场报错连不上节点，那肯定是新买那家机场跑路烂了！”',
        reality: '极大概率错怪了好机场！当一个工具长期处于维护滞后缓慢阶段、没法高频同步跟随上游最新核心发布迭代，面对近半年全网大面积普及的新传输协议与新增字段参数，旧内核老工具当场解析出错或者连接握手失败属正常技术脱节。换一台当下保持高速最新迭代同步的活跃客户端（`v2rayNG` / `FlClash` / `Karing`）复测一遍，90% 问题立即绿通恢复！',
      },
    ],
    checklist: {
      title: '核查安卓设备 NekoBox 安全性与平稳替代迁移五步清单',
      items: [
        '第一时间排查核实手机内安装过得 NekoBox 是否误下载于 Google Play 第三方同名包，若是立刻卸载清理并去服务商面板「重置/刷新订阅链接 Token」。',
        '若仍因特定开发测试用途需要继续留用，仅从唯一开源原地址 `MatsuriDayo/NekoBoxForAndroid` 下载并对照文件哈希校验。',
        '针对日常正常稳定用网大众需求，果断平滑过渡迁至全活跃维护的 **`v2rayNG`**、**`FlClash`**、**`Karing`** 或 **`Hiddify`**。',
        '迁移换端后同样记得设齐国产日常 App「分应用绕行黑名单」＋ 手机电池管理设为「无限制」防灭活断流。',
        '严防第三方不知名中文软件下载站提供任何号称“中文整合增强防报错 NekoBox 改版 APK”。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'NekoBox 官方活跃平替客户端、第三方客户端安全守则与排错直达',
        items: [
          { title: 'v2rayNG（极简轻省电最优直接替选）', href: '/clients/v2rayng/', badge: '首选替选', note: '同样全开源由 2dust 持续高频跟进，安卓轻量日常省电稳定性天花板' },
          { title: 'Karing（现代 sing-box 活跃直接替代）', href: '/clients/karing/', badge: '同底活跃', note: '接棒同一颗强劲 sing-box 内核且高频更新适配全格式订阅无压力' },
          { title: '第三方代理客户端安全与防骗守则专篇', href: '/risks/third-party-client-security/', badge: '安全核心', note: '彻底学懂怎样甄别商店接管、百度钓鱼中文镜像站与保护本地隐私资产' },
          { title: 'Android 系统全套开源软件推荐对比库', href: '/clients/android/', badge: '安卓全览', note: '全面检阅目前安卓手机平台真正安全可靠的全部五大主流阵营软件' },
        ],
        plannedL3: ['从旧版 NekoBox 无痛导出订阅单节点与重置暴露凭证后安全切换 v2rayNG / Karing 指南', '如何利用文件校验工具核对安卓 APK 下载后 SHA-256 哈希确证未经二次木马加料'],
      },
    ],
    faq: [
      {
        q: '我已经误装并用了好几个月的 Google Play 上那个“同名 NekoBox”，今天刚看到你们的安全警告，现在补救还来得及吗？怎么干净处理？',
        a: '亡羊补牢完全来得及且请立即按以下极简三步干净执行：① 长按图标彻底卸载删掉手机里这个来源可疑的商店同名包；② 紧接着登录你正在使用的所有机场网站管理后台页面，找到**「重置订阅地址（Reset Subscription Token / Key）」** 点一次生成全新订阅钥匙（让旧软件极可能存下过的老链接直接作废失效）；③ 去真正的 GitHub 官方开源库下载安装活跃安全软件如 **`v2rayNG`**、**`FlClash`** 或 **`Karing`** 填入最新重置后的链接即可安心！同时检查一下那个软件是否曾经开启过通讯录等多余权限。',
      },
      {
        q: '为什么不少一两年前的老教程博主文章里面还在大力推荐装 NekoBox，跟今天最新的提醒不太一样？',
        a: '因为开源软件工具社区的维护活力和安全动态是随着年份实时动态演化的！两年前项目正处于功能高光且尚未爆发商店接管与维护人力放缓风波，当时确属当红极客选择；**做技术工具选型必须跟着实时更新活跃度与安全最新警报动态走**。本站（节点故障知识库）坚持依据最新档案标注实态为 `caution` 提醒大家避险，及时引导向仍在积极全速迭代的 `v2rayNG / FlClash / Karing / Hiddify` 迁移！',
      },
      {
        q: '除了这个 NekoBox 之外，市面上还有哪些容易踩中的“曾经很火现已停更甚至冒出高仿假李鬼版本”的高危客户端需要同步避雷？',
        a: '顺带把这几大经典停更老高危名单一起拉黑牢记准没错：① **原版 Clash for Windows (CFW)**（桌面端已长期彻底停更归档，百度/中文网站大量推广的全是带盗币和窃密木马李鬼包！→ 换 `Clash Verge Rev` / `FlClash`）；② **原版 Clash for Android (CFA)**（已公开停更！→ 换 `FlClash` / `Clash Meta for Android`）；③ **老旧原版 Mac ClashX（非活跃分支）** 与 **陈旧 ShadowsocksR (SSR)** 古董端！记住所有安全工具永远只用社区活跃迭代且能直接上原作者唯一开源仓库验证的程序！',
      },
      {
        q: '如果手机装了正版安全原仓库的 NekoBox 且正在同时调试两套复杂规则，老发现后台切换网络卡住或者遇到国内微信加载延迟怎么办？',
        a: '核心永远先抓稳以下两条安卓普适铁律：① 前往软件配置主菜单找到 **「分应用代理（Per-App Proxy）」** 设定成 **绕过模式（黑名单跳过）** 并把所有中国本土高频刚需大应用（微信、抖音、支付宝、网银、百度高德地图）统统划在加速隧道之外直连本地 Wi-Fi/5G；② 前往手机系统的「应用耗电策略与自启动控制」给它开放不受系统省电休眠限制、并在系统多任务卡条上面挂一把固定锁；遇到新买的机场有 Hysteria 2 / Reality 兼容性异常切勿在旧核里硬碰硬试参，趁早切换到正在全力跟进现代内核生态活跃度最高的 `Karing / FlClash / v2rayNG` 即刻治本解决！',
      },
      {
        q: '如果我确实在极客开发中需要 NekoBox 这种能手工微调精细单节点出站、链式代理参数的工具，如何在保证不泄密前提下从旧机安全迁出或备份参数？',
        a: '由于这种高度可微调的工具保存了极多的自定义出站与多跳配置结构，建议仅使用工具自带的「配置本地加密备份导出」保存至个人安全受控离线存储中，绝对严禁把包含着所有服务器明文 IP、UUID/密钥密码和认证端口的配置文件原封不动扔进微信文件助手或者陌生公网云端群聊中；一旦遇到难以自排查的连接报错，导出日志后第一时间经过本站 `/tools/log-sanitizer/` 脱敏洗掉高敏字段再来对比错误代码。',
      },
      {
        q: '在 NekoBox 遇到「原本好好的单一节点忽然测速变 `-1` 或者提示 TLS / 域名解析错误」，除了核实机场状态外，安卓端还要查哪些常见自坑选项？',
        a: '遇到在 NB4A 里忽然部分或全部节点测速 `-1` 时，主要排查以下三个本地开关设置：① 检查您是不是误开启或修改了「设置 → 路由设置 / 域名解析策略」，把原本默认的国内/国外分工绕乱或者填进了本地局域网连不上的自定义 DNS（尝试恢复默认纯净设置重试）；② 检查手机系统的日期时间误差是不是超过 90 秒导致任何 TLS 校验必败；③ 由于 NB4A 官方团队更新人力目前已显著放缓（处于谨慎关注态），面对近来机场纷纷转用最新版本协议细调参数，切勿花费宝贵时间硬试猜错因，直接安装一份开源活跃度高的 `Karing` 或 `v2rayNG` 并导入同一链接做比对验证是极高效排障习惯！',
      },
      {
        q: '为什么网上极少看到推荐苹果 iPhone 用户装 `NekoBox` 的教程，难道没有 NekoBox for iOS 版本吗？',
        a: '是的，正版官方 **`MatsuriDayo/NekoBoxForAndroid`** 项目本身从命名和立项架构上就**完完全全仅仅针对 Android 平台打造**，苹果 App Store 官方商店里从来不存在由原开发者团队上架的任何所谓 iOS 版 NekoBox！（如果哪天在苹果第三方野鸡描述文件网站见到“免越狱直装 NekoBox 苹果版”，百分百属借壳钓鱼木马！）。iPhone 用户如果想体验跟 NekoBox 一样的极强劲现代 `sing-box` 内核，官方外区正规免费可选 **`Karing`**、**`Hiddify`** 或原厂 **`sing-box (SFI)`**，追求全生态省心稳定付费标杆则直取正版买断的 **`Shadowrocket`** 或 **`Stash`**！',
      },
      {
        q: '如果确认从原 GitHub 官方安装源装妥的 NekoBox 仍在使用期间遇到个别安卓国产游戏或特定软件打开极其缓慢，怎么最快通过「分应用排除」验证测试？',
        a: '立即打开 NekoBox（NB4A）左侧菜单找到 **「设置 → 路由/VPN 设置 → 分应用代理（Per-App Proxy）」**，勾选启用该功能并将工作模式切换选定为 **`绕过模式（Bypass Mode，即黑名单不走代理）`**，随后将那些报错或本就不需穿越大洋的国产游戏、支付宝、微信和本地网银全部打勾绕行放直；断开主按钮开关再重连一秒，即可彻底确认并屏蔽对这些本地软件的影响！',
      },
    ],
    related: [
      { title: 'v2rayNG 安卓端安全首选替选指南', href: '/clients/v2rayng/', tag: '推荐替选' },
      { title: 'Karing（现代 sing-box 活跃替代）', href: '/clients/karing/', tag: '同核替选' },
      { title: '第三方客户端防山寨与软件安全铁律', href: '/risks/third-party-client-security/', tag: '安全必读' },
      { title: 'Android 客户端全部选型与保活总库', href: '/clients/android/', tag: '安卓大全' },
    ],
  },
  {
    pillar: 'clients',
    slug: 'passwall2',
    title: 'PassWall2 / Nikki / HomeProxy / v2rayA 软路由与网关插件指南 — OpenWrt 轻量分流体系',
    h1: 'PassWall2 与 Nikki / HomeProxy / v2rayA 完全对比：OpenWrt 轻量透明代理与无头 Linux 网关指南',
    description:
      '系统详解除 OpenClash 之外的四大核心 OpenWrt 与 Linux 透明网关补充矩阵：覆盖 PassWall2（Xray/sing-box）、Nikki（强制要求 OpenWrt 24.10+ Mihomo）、HomeProxy（原生 sing-box）与 v2rayA 硬件内存适配与防断配置。',
    primaryKeyword: 'PassWall2',
    answer:
      '除了大众熟知的 OpenClash 之外，**PassWall2** 领衔着 OpenWrt 软路由与 Linux 网关另一座无比稳固轻快的高效率透明代理生态矩阵（主仓库：`https://github.com/xiaorouji/openwrt-passwall2`），并与新兴的 **Nikki（专攻 OpenWrt 24.10+ 原生 Mihomo）、HomeProxy（官方原厂向 sing-box 插件）以及 v2rayA（跨平台 Linux Web 网关端）** 共同补全了全部底层硬件与内核需求！**尤其适合运行内存低于 512MB、闪存捉襟见肘的中低配置硬路由或追求 Xray/sing-box 直观简洁稳定架构的家用主机；安装前务必先确认固件版本（如 Nikki 强卡要求 ≥ 24.10）、包管理器（`opkg` vs `apk`）、处理器指令集与防火墙模块依赖！**',
    conditions: [
      '与所有软路由与外部网关插件一样，所采购的机场服务必须明确提供标准第三方订阅（Base64 / sing-box / Clash YAML 视选定插件对应），严拒仅支持自有封闭软件的纯专属服务！',
      '路由器执行透明接管要求严格具备 Root 权限和正确匹配安装内核转发驱动（如 `kmod-nft-tproxy` / `kmod-tun`），且任何管理 Web 面板必须严密锁在安全局域内网不暴露公网！',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS PassWall2 软路由全系档', 'xiaorouji/openwrt-passwall2 规范', 'OpenWrt 24.10+ Nikki / HomeProxy / v2rayA 生态要点'],
    sections: [
      {
        heading: '一、别再一根筋只盯着 OpenClash！OpenWrt 四大轻量与现代网关主力横评',
        body: [
          '当家里买来一台百元或中端硬路由想刷透明代理却一开 OpenClash 就爆内存重启、或者已经提前把设备升级到了最新的 **OpenWrt 24.10+** 迎战新时代 `apk + nftables` 防火墙，认识并精准选用这组更轻巧的网关工具矩阵会直接拯救你的全屋网络体验：',
        ],
        table: {
          caption: 'PassWall2 / Nikki / HomeProxy / v2rayA 核心架构、固件硬约束与适用定位全景对照',
          headers: ['插件 / 工具名称', '主要支持运行平台 & 固件条件', '驱动核心及最合拍订阅格式', '内存及资源消耗水平', '核心强项与精准推荐选型画像'],
          rows: [
            ['**PassWall2**', '通用主流 OpenWrt 系列（兼容性最广泛稳健）', 'Xray-core / **sing-box**（完美接收 **Base64 通用订阅**、单节点链接及 JSON）', '**极轻量干练**！256MB–512MB RAM 中低配小硬路由也能稳跑', '不想折腾沉重庞大规则结构、主打通用节点列表稳定高效转发且兼容绝大多数老新硬路由首选'],
            ['**Nikki**', '**硬性严格要求 OpenWrt 24.10 及以上最新官方固件底座！**', '**Mihomo** (Clash.Meta) 原生全生态（直吃 **Clash YAML 订阅**）', '比传统 OpenClash 结构精纯得多，原生贴合全新 `fw4 / apk` 栈', '已上最新 OpenWrt 24.10+ 且偏好纯 Mihomo YAML 策略生态的极简现代化拥趸首选！'],
            ['**HomeProxy**', '现代 OpenWrt 23.05 / 24.10+（随系统官方仓库原生融合度极佳）', '原生纯正 **sing-box** 单一核心引擎', '极其省资源轻巧、原汁原味融入新系统防火墙体系', '偏爱与系统完美无缝融合、直接对接官方 sing-box 新生态的纯洁极简极客'],
            ['**v2rayA**', '全系常规 **Linux 主机/服务器/ARM 单板机（Docker/二进制）** ＋ 部分路由体系', 'Xray-core / V2Ray 多协议直通兼容（Base64 通用/分享链）', '在常规树莓派及 Linux 工作站上占用几乎微乎其微', '实验室 Ubuntu 共享开发工作站、无头 Debian 盒或 Docker 透明旁路共享面板大杀器！'],
          ],
        },
        subheadings: [
          {
            title: '1. 为什么专门反复强调 `Nikki` 明确要求 **OpenWrt 24.10 及以上版本**？',
            body: [
              '由于 OpenWrt 社区近年来大力推进现代架构更替（例如底层的原生 `firewall4 (fw4 / nftables)` 结构演化与包管理器全面迁往全新体系），像 Nikki 这类轻装上阵舍弃了累赘十几年老代码历史包袱的新生代 Mihomo 插件，在设计之初就完全建立在 **24.10 及更高版本的新防火墙 API 规范** 上！如果您图新鲜拿着古老的 21.02 甚至魔改十八手远古 OpenWrt 固件去硬塞 `Nikki` 插件，装上去大概率当场报缺依赖失败或网络完全打不通！安装前第一秒核对清楚 `cat /etc/openwrt_release` 版本号绝不会走冤枉路！',
            ],
          },
          {
            title: '2. 只有 128MB/256MB 内存或者 16MB 闪存极紧缩路由，怎么装 PassWall2 才不爆闪存断网？',
            body: [
              '很多老版硬路由闪存只有 16MB 甚至装完系统本身就只剩几兆空余空间，而现代动辄集成几个大核心（如 `xray`＋`sing-box`＋`geosite.dat`＋`geoip.dat` 全装进去可能足足超过 **25–40MB**！）。如果直接傻傻全部选安装满肯定写破闪存分区变成砖！在精打细算极小路由器上的安装技巧是：**① 仅挑选唯一一个自己机场对应够用的轻量单核二进制（比如就单只装轻巧单二进制核心＋开启极简核心精简分流名单，拒绝全量塞满几十兆巨型地名大包）；② 若机器插了外部 U 盘扩容过 Overlay，先把安装目录指去扩容存储区；③ 或者干脆收手不在十年前百元硬路由硬塞复杂透明网关，保留路由稳当做普通 Wi-Fi，把客户端安稳装在手机与电脑端最快最省心！**',
            ],
          },
        ],
      },
      {
        heading: '二、安装与日常运维高稳防断线步骤（围绕依赖模块与权限安全）',
        body: [
          '不管是配置家用的 PassWall2/Nikki/HomeProxy，还是在工作站部署带可视化网页的 `v2rayA`，抓牢下面四项工程关键节点，基本实现数月持续稳定开机免操心：',
        ],
        orderedSteps: [
          '查核依赖三大模块齐全无缺失再开机启动：在 OpenWrt 安装插件前务必核实是否配套装妥 `kmod-nft-tproxy`（或者旧系统对应 `iptables-mod-tproxy`）、`kmod-tun` 及规范版本 `dnsmasq-full`（或系统完整解析组件）。若发现日志里狂报找不到 `tproxy` 相关字样引发透明转发毫无效果，第一步补齐对应正确内核驱动依赖！',
          '为机场格式选准匹配的插件版本别买错端：用 **`PassWall2`** / **`v2rayA`** 首选直接输入服务的 **通用 Base64 / V2Ray 订阅地址**；用 **`Nikki`**（如 OpenClash）直接引入标准 **Clash YAML** 配置；千万确认买的服务商支持开放第三方，别买了纯闭源专属软件跑来路由里面对空屏幕干瞪眼！',
          '配置完善局域网内大流量设备（NAS / BT 下载盒）跳过直连白名单，以及审慎控制或关闭半残破无保护 IPv6 穿透劫持以防触发风控弹窗或极速刷干整月限量配额。',
          '安全锁紧管理页面绝不露进公网：例如 `v2rayA` 默认通常监听工作在本地 `2017` Web 管理端端口，路由器的 LuCI 管理台更包含所有全屋明文配置信息——务必绑定内网访问权限并设置强健管理后台密码，绝对不可在路由器防火墙放开 WAN 口直接公网远程接入！',
        ],
      },
      {
        heading: '三、与传统桌面软件对比：什么时候用 `v2rayA` 最能解救 Linux 开发团队？',
        body: [
          '很多跑着无显示器 headless Ubuntu / Debian 算力卡服务器或共享工位小型实验室机箱的科研工程师，特别偏爱在机器上跑一个 `v2rayA`：',
        ],
        bullets: [
          '极佳的“远程网页版可视化调节点体验”：无需在本地服务器上跑沉重完整的 X11/GNOME 桌面环境去装 Clash Verge Rev，在系统里以 `systemd` 或 Docker 起起轻巧的 `v2rayA`（绑定进内网授权段），全团队哪怕用自己随身笔记本浏览器打开该局域网管理页面，就能鼠标一点轻松测真连接延迟、一键平滑切换机场节点、以及自由开关透明网关代理给这台算力机的整个 `pip` / `git` / `docker pull` 生态供网！',
          '在安装遇到节点测速红字或某个域名漏网不通时，检查路由内网 DNS 劫持设置与系统时间同步情况，并通过 `/tools/log-sanitizer/` 整理好脱敏报错行后再查因。',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'OpenWrt',
      heading: '四、OpenWrt 及透明代理网关工具全部收录家族核心对照表',
      subtitle: '实时展示数据库关于 OpenWrt 及跨 Linux 透明代理网关工具全名单（含 OpenClash、PassWall2、Mihomo、sing-box 核心及适配要求）。',
    },
    pitfalls: [
      {
        myth: '“只要去网盘或者搜索引擎找人编译好的整合系统固件包，里面哪怕塞着四五个互不认识的所谓加速大杂烩插件全都一起全开着也无所谓”',
        reality: '双重灾难现场！第一，在同一个 OpenWrt 系统里面绝绝对对 **禁止同时开启并启用 `OpenClash` 和 `PassWall2` 两个透明代理插件（甚至连老版本内置的 SSR Plus 也必须完全停用关掉！）**！多个透明代理同时向系统 `nftables` 防火墙里强写抢路规则和互抢 `53` 端口 DNS 劫持，按下应用开关的那一秒钟全屋有线无线网瞬间全面死机中断！同一台路由器同一时刻有且只能唯一激活 1 款透明路由插件！',
      },
      {
        myth: '“不管自己路由型号装的是多老的 OpenWrt 固件，看见网上刚推火了一个叫 `Nikki` 的神级轻量新插件直接硬按 `opkg --force` 参数覆盖刷进机器就能用！”',
        reality: '直接导致路由器失联重启砖死的典型野蛮操作！因为 **`Nikki` 在官方明确文档里硬性规定仅兼容面向 `OpenWrt 24.10 及以上` 的新版本固件栈及防火墙结构**，而部分不同年度的 OpenWrt 甚至连底层安装命令包（`opkg` vs 新版 `apk`）与内核版本都根本对不上！刷新任何路由插件之前，核实清楚自己固件确切大版本＋处理器精确架构名称＋所剩有效可用闪存空间，少哪怕一项匹配都不可强行硬刷！',
      },
    ],
    checklist: {
      title: '成功配置及运维 PassWall2 / Nikki / HomeProxy / v2rayA 五项铁律',
      items: [
        '动手安装前首先 SSH 查看核实确切 OpenWrt 固件大版本号（如用 `Nikki` 确认 ≥ 24.10）、CPU 指令集、以及剩余可用 Flash 空间与 RAM 容量。',
        '严格坚持全路由器同时有且只能唯一启用 **1 款** 透明代理工具，安装测试一款前先完整彻底禁用并关闭另一款（如 OpenClash）。',
        '对应补全匹配底层防火墙 `nftables / fw4` 所需的全部内核依赖模块（如 `kmod-nft-tproxy` / `kmod-tun`），避免安装界面启动失败红字报错。',
        '按照机场提供格式对号选用（PassWall2 / v2rayA 接通用 Base64 / JSON；Nikki 接 Clash YAML；HomeProxy 原生接 sing-box JSON），并对全屋大下载 NAS 做白名单直连跳过保护。',
        '一切 Web 图形控制管理口（含 LuCI 后台、v2rayA `2017` 面板等）全部牢牢封锁限于内部可信局域网接入并设强认证密码，绝不对公网暴晒敞口！',
      ],
    },
    clusterLinks: [
      {
        groupName: '软路由生态横向选型（OpenClash vs PassWall2）、Linux 守护及网络排障',
        items: [
          { title: 'OpenClash 软路由全面上手与 fw4 排障', href: '/clients/openclash/', badge: '主力对照', note: '当内存充沛 512MB+ 且彻底偏好标准桌面 Clash 视觉面板体验时的首选对比方案' },
          { title: 'OpenWrt 全家族软路由硬件与旁路部署图鉴', href: '/clients/openwrt/', badge: '路由总览', note: '按处理器性能和单臂旁路结构彻底搞清家里该花多少钱配什么小主机' },
          { title: 'Linux 端（含无头服务器 systemd & v2rayA）', href: '/clients/linux/', badge: 'Linux端', note: '扩展理解如何在无屏服务器上利用纯服务进程与 Web 控制面板平滑接管网络' },
          { title: 'IPv6 双栈连接故障及 DNS 透传排错指南', href: '/troubleshooting/ipv6-issues/', badge: '路由排障', note: '修复因为开着原生家用光猫 IPv6 而路由器转发未跟齐导致的半瘫痪卡慢问题' },
        ],
        plannedL3: ['PassWall2 vs OpenClash vs Nikki 在 OpenWrt 24.10 小主机上的内存及千兆加解密极限跑分实测对比', 'Ubuntu 无头实验服务器使用 Docker + v2rayA 为内网同事提供可控合规高速研发代理实操'],
      },
    ],
    faq: [
      {
        q: '同样都是装进 OpenWrt 软路由的透明插件，`PassWall2` 跟更加出名的 `OpenClash` 在日常家庭使用中最实际的区别大在哪？',
        a: '可以凭极直观的硬件配置与个人配置喜好划界：① 如果你的软路由是 2GB–8GB 大内存小主机（比如 N100/J4125）且平时自己买的标准机场下发着整整齐齐、带有好看图标选线分组的 `Clash YAML` 配置，用 **`OpenClash`（或是支持 OpenWrt 24.10+ 的 `Nikki`）** 界面跟桌面软件丝毫没有陌生感极其顺心！② 但如果你手里只是一台老旧或几百 MB 小运存硬路由（256MB–512MB RAM）、厌倦处理庞大的 YAML 繁杂文件、或者你机场给的正好是一长串纯粹通用 Base64 / sing-box 节点列表，精干轻巧省资源的 **`PassWall2` 或 `HomeProxy`** 跑起来又快又极少爆内存死机！',
      },
      {
        q: '我在 OpenWrt 界面装好了 PassWall2 并且测试节点的连通延迟全是漂亮绿数，为什么家里连接这台路由器的电脑苹果就是出不去上不了网？',
        a: '顺着软路由排障三道必查关一秒定界：① 检查系统有没有缺装关键的透明流量抓取内核驱动组件（OpenWrt 新体系必须确认已经装有并生效 **`kmod-nft-tproxy`** / 对应协议支持内核），缺少它数据包根本进不去底层核心引擎！② 如果这台机器做成的是“单臂旁路由”模式而你忘了给主路由器或者单台测试电脑手动填好指向这台旁路由 IP 的「网关与 DNS」，电脑流量根本都没经过过它当然出不去！③ 检查路由防火墙区域有没有开启必备的 **`IP 动态伪装（Masquerading）`**，缺少伪装会导致旁路转发去出的流量根本找不回回家网关回包地址！',
      },
      {
        q: '如果已经成功安装使用上 `v2rayA` 在 Linux 机器上跑着 Web 界面管理，有什么方法可以既能拉取海外软件镜像包又不被本地宽带或者黑客误闯面板？',
        a: '两条极其专业稳妥的安全运营习惯：**1）强设定管理访问域绑定与强口令**：配置启动参数仅将管理面绑定在内网特定局域网网卡 IP（绝不可在云服务器公网公网 IP 上面零设防裸开放 2017 端口！），同时第一时间把管理员账密密码设为复杂高强度随机字符串；**2）配合精细的分流规则（例如国内镜像地址自动直连不代理）**：在 v2rayA 设置里选用标准 **`大陆白名单 / 绕过大陆 (GfwList / Direct-Mainland)`**，避免去淘宝阿里源拉取国内镜像依赖包也绕道海外白丢贵价配额。',
      },
      {
        q: '很多极客在家里刷了一台 OpenWrt 旁路由打算上 `HomeProxy` 或者 `PassWall2` 配合原生 sing-box 核心，怎样在一开始就避开各种依赖缺包和配置出错黑屏变砖？',
        a: '最稳的零风险安装排查秩序就遵循“三查两先备份”原则：**一查版本与架构**：先运行 `cat /etc/openwrt_release` 与 `uname -m` 确认架构与防火墙是不是现代 **`fw4 (nftables)`** 与新包管理器（比如装 Nikki 严限 OpenWrt ≥ 24.10）；**二查存储余量**：运行 `df -h` 确定 `/overlay` 空闲空间完全装得下目标插件及其配套的 sing-box / xray 内核及轻规则数据库（别让百元 16MB 小闪存设备写爆卡死！）；**三备份**：进「系统 → 备份与恢复」先把目前好端端正常上网的基础配置导出保存下载到本地桌面一份！万一真按错哪个选项全屋没网，有原备份直接兜底回滚或硬复位恢复，绝对稳过！',
      },
      {
        q: '为什么同样一个家庭宽带环境下面，把订阅导入 PassWall2 之后全屋普通安卓和桌面访问海外飞快流畅，唯独客厅电视上的 YouTube 加载 4K 画面有点断续或者特定流媒体播不出来？',
        a: '检查两处家庭软路由经典隐匿限制：**① 硬件芯片 CPU 加解密极限 bottleneck**：检查客厅这台路由在播放高码率视频那几十秒时的 CPU 负载率（在 LuCI 首页或 SSH 运行 `htop / top` 看单核是不是瞬间飙到了 100% 喘不动气），百元入门硬路由往往在跑高强度加解密流时算力撑不住，建议至少使用现代双核/四核性能较强的 ARM64 或轻量 X86 旁路由；**② 流媒体大流与 IPv6 旁路漏洞**：进入 PassWall2/HomeProxy 检查有没有妥当处理关停残余未受保护的双栈 IPv6 穿透、或者检查客厅智能电视是不是悄悄用了国内电视内置 DNS 跳过路由代理直连，把网关和 DNS 均规范锁定给旁路由内网静态地址并选用支持稳态 4K 的 1x 专线节点即瞬间清晰秒开！',
      },
      {
        q: '在使用 `PassWall2` 给全家老小路由做全局透明代理的时候，怎么一秒确认我加进「不走代理设备控制表（白名单/直连机器）」里面的那台群晖 NAS 下载确实完全绕过了路由器内核、没偷扣掉哪怕 1MB 机场配额？',
        a: '非常容易验证且百试百灵：第一，您可以在 PassWall2 正在运行时直接让那台群晖 NAS 开始下载一个 2GB 大小的文件测试，紧接着登录您的路由器 LuCI 管理控制台查看「实时流量监控（或终端跑 `iftop` / 进插件实时运行连接列表）」并观察机场官网面板里的今日已用 GB 额度变动——如果您设置的静态内网 IP 黑名单（按固定 DHCP 绑定静态内网 IP 写入！）精准匹配生效，这 2GB 下载流量跑完时机场官网后台配额波动应当几乎为 `0 MB`！同时也记得千万不要让 NAS 上某些国内网盘与 PT 做种客户端开着 IPv6 全局抢道绕穿了规则！',
      },
      {
        q: '如果买了一台刚上市、使用新体系 `apk` 包管理器且跑着 `OpenWrt 24.10+` 系统的强悍新硬路由（或小主机），安装 PassWall2 或 Nikki 时总报无法拉取依赖怎么稳妥处理？',
        a: '由于 24.10+ 体系正在经历从传统的 `.ipk` (opkg) 全面升级迈向新一代 `.apk` 格式包体系统的迭代阶段，千万切记别拿搜出来的几年前旧 `.ipk` 网盘合集硬往新版里面装！最安全高成功率的操作流程：① 前往相应开发者（如 PassWall2 / Nikki）唯一官方 GitHub Releases 栏专门寻找标注 **`OpenWrt-24.10` 及明确写清配套 `apk / ipk` 架构分类包** 的发行版资源；② 先运行软件库索引更新后，按照官方仓库 `README` 清单依次完整安装依赖包（特别是内核网络模块 `kmod-nft-tproxy` 与完整 DNS 包），避免装成半截缺核插件导致路由器起不来！',
      },
    ],
    related: [
      { title: 'OpenClash 深度安装与防爆内存手册', href: '/clients/openclash/', tag: 'Clash路由' },
      { title: 'OpenWrt 硬件门槛及旁路由结构图解', href: '/clients/openwrt/', tag: '硬件总览' },
      { title: 'Linux 客户端（含无头服务器部署）', href: '/clients/linux/', tag: 'Linux端' },
      { title: 'DNS 解析故障与劫持异常修复专篇', href: '/troubleshooting/dns-error/', tag: 'DNS排障' },
    ],
  },
];
