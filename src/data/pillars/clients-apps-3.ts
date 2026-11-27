import type { PillarTopicDoc } from './types';

export const CLIENT_APP_TOPICS_3: PillarTopicDoc[] = [
  {
    pillar: 'clients',
    slug: 'sing-box',
    title: 'sing-box（SFI/SFA/SFM）全能通用核心解析 — JSON 兼容转换与大版本 Schema 防报错指南',
    h1: 'sing-box 官方原版客户端（SFI/SFA/SFM）与通用底座解析：原生 JSON 门槛、生态工具矩阵及配置升级攻略',
    description:
      '系统梳理新一代全能代理核心 sing-box：明晰原版 SFI(iOS)/SFA(Android)/SFM(macOS) 与 Karing/Hiddify/v2rayN 底座的区别、为什么不能直接粘 Clash YAML 进原版、以及大版本配置字段升级避坑法则。',
    primaryKeyword: 'sing-box',
    answer:
      '**sing-box** 是目前全球极客生态中发展速度最快的新一代通用多协议代理平台与底层核心（官方规范文档源：`https://sing-box.sagernet.org/`），原生统合支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC、NaiveProxy、ShadowTLS 与 WireGuard，并以极致性能同时充当着 **Karing、Hiddify、v2rayN、HomeProxy、PassWall2 与 NekoBox** 的共同底层心脏。使用原版官方应用（**iOS 端 SFI / Android 端 SFA / macOS 端 SFM**）有一道最核心硬门槛：**官方客户端严格要求标准的 `sing-box JSON (.json)` 配置格式**！如果手中机场只下发传统 Clash YAML 或 Base64 节点串却懒得自己转格式，普通用户强烈建议优先安装基于 sing-box 核心封装好的易用壳软件 **`Karing`** 或 **`Hiddify`** 一键自动消化转换。',
    conditions: [
      '原版公式 App（SFI / SFA / SFM）对 `.json` 配置文件结构规范及版本迁移（如 1.11 -> 1.12 弃用字段清理）要求极度严谨，配置报错直接拒绝运行。',
      '非极其熟悉的开发及网络工程极客，日常直接订阅普通机场的 Clash/Base64 链接推荐采用基于 sing-box 生态的 Karing / Hiddify 或 Mihomo 生态的 FlClash / CVR。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS sing-box 官方档案', 'sing-box.sagernet.org 官方 Migration 变更手册', '多核心融合客户端适配架构'],
    sections: [
      {
        heading: '一、分清原版官方极客 App（SFI/SFA/SFM）与生态兼容衍生客户端矩阵',
        body: [
          '当你在教程或者机场官网后台听到“我们支持 sing-box”时，这句话背后其实包含了“**官方原厂纯正血统纯核心端**”和“**基于 sing-box 打造的平民多格式一键端**”两类体验截然不同的软件群：',
        ],
        table: {
          caption: 'sing-box 原版官方系列客户端 vs 同心脏生态衍生客户端深度比拼表',
          headers: ['对应名称 / 官方分支', '核心身份与覆盖平台', '订阅/配置格式直接容忍度', '界面门槛及推荐人群'],
          rows: [
            ['官方原版 **SFI / SFA / SFM / Desktop**', '官方正统亲儿子（覆盖 iOS / Android / macOS / Linux / Win）', '**极其严格**！原生通常要求机场下发正规 `sing-box JSON (.json)` 或手写完整 JSON', '界面纯粹硬核无多余修饰，极度稳定极省内存；最适合拥有自定/机场直出 JSON 订阅的高级极客与苹果免付费正版找寻者'],
            ['**Karing** / **Hiddify**', '基于 sing-box 核心封装打造的跨端全能应用层壳', '**极大度包容通吃**！自动内置将 Clash YAML、Base64、单节点链接即时安全转译成内部 JSON 的机制', '界面偏新手向或现代化大按钮控制，适合手里同时挂了三家不同格式机场订阅想要统合免折腾的大多数普通人'],
            ['**v2rayN (v7.x) / HomeProxy / NekoBox**', '以 sing-box 作为强力底层可选核心引擎调用执行分流与 TUN', '各自封装表单与列表可视化映射进底层 JSON 管线', '习惯在表格看清单一单条节点延迟参数，同时又想要获得 sing-box 最强 TUN 与高效率引擎的玩家'],
          ],
        },
        subheadings: [
          {
            title: '1. 为什么把普通机场的 Clash 订阅链接直接粘贴进 iPhone 的官方 `SFI` 后却当场弹出报错空白？',
            body: [
              '这每天都在发生——因为苹果外区商店里原版公式版 `sing-box (SFI)` 完全免费开源无内购，很多没买 $2.99 小火箭的用户兴冲冲装了原版 SFI 并复制了一家机场的通用订阅或者 Clash 网址直接粘进去！官方 SFI 预期读入的是一串完整严格的 `.json` 结构对象（里面带着 `{ "outbounds": ..., "route": ... }`），结果机场发过来的是个 `proxies:` 开头的 YAML 文本或一堆 Base64 密文字符串，原版应用当然立刻摊手说看不懂格式报错解析失败！解法：要么去您机场网页后台专门找有没有写着 **「sing-box 专用订阅格式」** 的链接；要么干脆换装同为免费开源官方外区商店上架、且天生直接内嵌支持了格式自动翻译导入功能的兄弟软件 **`Karing`** 或 **`Hiddify`**！',
            ],
          },
          {
            title: '2. 为什么强烈提醒千万别随便用搜索引擎搜出来的来历不明第三方「在线订阅转换 Web 网页」？',
            body: [
              '遇上自己手头仅有一个老格式链接想转去标准 `sing-box JSON` 时，很多网上水文教程随手教人把完整带个人账号 Token 与节点真实连接密码的链接往一个不知底细站点的空白输入栏里面贴！请时刻记住：**当您把私人专属订阅地址贴进陌生的公网在线订阅转换 API 网页的那一刻，那个未知第三方的后端日志服务器就已经完整明文拿到了您付费购买的机场账号所有节点密码与全套扣费 Token（几乎相当于把门锁钥匙和账密直接公开展览）**！真要转格式，请优先直接用内部自带本地离线转换机制的开源客户端（如 `Karing / Hiddify / v2rayN`），或者用自己本地安全机器上的开源工具完成转换！',
            ],
          },
        ],
      },
      {
        heading: '二、sing-box 核心为什么在近年来技术极客中备受推崇？四大工程底层强点',
        body: [
          '虽然作为极简原厂应用 SFI/SFA 对配置文本的格式非常严格苛刻，但在底层工程实现上 sing-box 内核几乎代表了当前开源跨网平台最高水准：',
        ],
        orderedSteps: [
          '原生全栈协议统一大一统架构：以前要想同时连上老 SS、V2Ray、Trojan 再加上最新基于 QUIC 的 Hysteria 2 以及极其偏门的 NaiveProxy / ShadowTLS，很多老工具不得不在目录里硬塞四五颗互相打架的独立后台进程；而 sing-box 用单一精纯的 Go 核心一锅端掉几乎全部前沿最新传输技术，无进程互跳损耗。',
          '面向极其严苛的 **iOS 50MB 扩展内存边界** 深度裁剪：`SFI` 与搭载其引擎的新工具在构建规则集（采用了极度紧致的二进制编译级规则文件 **`.srs (sing-box Rule-Set)`** 替代动辄几十兆的庞大纯文本列表！）时，内存峰值骤降了数倍——即便放进数万条分流域名规则依旧在苹果 iPhone 后台极其稳健极少触碰 OOM 内存溢出重启红线。',
          '高度精准精细化且现代化设计的路由（Routing）及原生 DNS 防泄漏管道：分流配置采用清晰明快的 JSON 数组匹配次序规则支持嗅探（`sniff`）、进程与端口严格约束、以及对系统原生无外部接口支持下极其脆弱的双栈 IPv6 做细颗粒隔离控制。',
          '官方完整跨全平台覆盖：不仅包含 Windows、Linux 和服务器极简安装源（apt/rpm/brew），在 Apple 三件套（iPhone SFI、Mac SFM 以及甚至大屏电视盒子 Apple TV 端的 Apple Store 分发）全线统一原厂免费发行同步覆盖。',
        ],
      },
      {
        heading: '三、遇到升级 sing-box 大版本（例如 1.11 升级至 1.12）导致旧 `.json` 启动报错红字救治指南',
        body: [
          '这是所有深入自研与使用原版 SFI/SFA/Linux 客户端的用户必然会遭遇的特色坎儿：sing-box 上游开发极其高频进取且不包袱冗长历史包袱，每隔几个重大版本迭代常常坚决清理废弃以前版本不合理的旧配置字段名称！',
        ],
        bullets: [
          '典型报错场景特征：昨天在电脑或者 iPhone 跑得飞快的配置文件，今天在应用商店顺手一点升级 App 到最新大版本号，一点连接屏幕立刻弹出一长串英文报错指出诸如 `outbound legacy field deprecated` 或者 `geosite/geoip direct database deprecated, please use rule_set (.srs)` 之类提示直接罢工启动失败！',
          '极速应对标准流程：**1）查看最新核心官方 Migration Notes 文档（官网专门列出了每代具体废弃替换清单）**；**2）切记在机场面板点击强制拉取最新针对新版 `1.11 / 1.12+` 更新调整过的远程 JSON 配置**；如果是自己手动编写自建 JSON 配置，把旧的 `geoip` / `geosite` 引用平稳改写成现代官方标准的 `remote rule_set`（`.srs` 二进制源）、并检查过时的旧 `dns.strategy` / `inbound` 嗅探选项调整迁移完毕即瞬间绿灯复位！',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'sing-box',
      heading: '四、以 sing-box 核心为底层驱动的所有开源生态全平台客户端库明细',
      subtitle: '实时展现 ALL_CLIENTS 收录之下的原版公式应用及采用其强劲底座打造的高易用客户端全家对照清单。',
    },
    pitfalls: [
      {
        myth: '“既然 sing-box 本身被大家吹爆性能最强最先进，那我作为一个刚刚买完普通机场的小白，今天第一天就该在 iPhone 直接装官方原厂 SFI（sing-box）”',
        reality: '极其容易第一天就把新人劝退！因为市面上绝大多数常规商业中游机场后台默认只给你下发「Clash YAML」与「Base64 通用串」两种格式链接，许多并不单独输出随新版天天跟着升级变 Schema 的原厂 `sing-box.json` 文件！新人强装官方原版 SFI 往往面对“导不进链接一直报 JSON 语法错误”干瞪眼半小时！除非您确认自己买的机场专门提供现成适配好版本的 sing-box 配置，否则普通小白在苹果商店免费装 **`Karing`** / **`Hiddify`** 或者买个 **`Shadowrocket`** 会开心顺畅一百倍！',
      },
      {
        myth: '“遇到旧版配置导进新版 sing-box 启动失败报错说某某字段过时了，我只要打开配置文件把报错那行文字随便瞎删掉就一定能过”',
        reality: '千万不能瞎删除了事！譬如从旧版过渡到 1.12 版本取消部分传统入站拦截（Inbound sniffing / override_destination）改为标准 `route` 动作配置项或者改动 DNS `domain_resolver` 结构时，您直接瞎把原来写着防止泄露的入站或 DNS 规则行删了，软件表面跑起来不报错了，实际可能把你的 DNS 防污染或者整条海外代理分流策略直接变成了空转全漏直连！必须照着官方 Migration 指南或重新用最新转换配置模板正确改写替换对应的新字段结构。',
      },
    ],
    checklist: {
      title: '顺滑驾驭 sing-box 官方原版及同核心客户端的四项关键守则',
      items: [
        '明确选端边界：喜欢极简零折腾且机场仅发 Clash/Base64 格式？用基于其核心封装的 `Karing / Hiddify / v2rayN`；手中握有准确版本标准 `.json` 配置再直用原版官方 `SFI / SFA / SFM`。',
        '严守数据隐私底线：绝不把个人真订阅链接直接输入来历不明在线公网转换站点转制 JSON，转化一律在可信开源本地软件核心内执行。',
        'iPhone / macOS 原版端保持定期跟随官方 Release Notes 更新（特别是涉及 `rule-set (.srs)` 规则格式演进的大版本号跨步时记得同步升级配置）。',
        '遇启动故障先看软件界面完整红字 Logs 里的错误字段名（对照官网迁移指南与 `/troubleshooting/subscription-empty/`），不要乱删关键配置块。',
      ],
    },
    clusterLinks: [
      {
        groupName: '同底座高易用客户端对比、配置格式解析与报错排除',
        items: [
          { title: 'Karing 全平台 sing-box 新锐客户端档案', href: '/clients/karing/', badge: '易用首推', note: '用上同样强悍 sing-box 引擎却支持一键无痛通吃导入 Clash/Base64！' },
          { title: 'Hiddify 跨系统小白自动化集成工具指南', href: '/clients/hiddify/', badge: '自动转化', note: '省心自动匹配杂交配置格式，无需面对生涩手动 JSON 语法调试' },
          { title: '订阅内容为空或导入格式错误排障专篇', href: '/troubleshooting/subscription-empty/', badge: '空节点解', note: '专攻将 YAML/Base64 错投 JSON 口或节点到期返回空白配置问题' },
          { title: '品牌协议标准与客户端格式兼容性矩阵', href: '/brands/compatibility/', badge: '格式排查', note: '核查各个机场分别到底下发了哪些标准格式的原生订阅网址' },
        ],
        plannedL3: ['从 sing-box 1.11 向 1.12+ 迁移升级时最常见五大过时配置 JSON 字段一键对照修改示范', '手写一份自带现代 `.srs` 远程二进制 Rule-Set 的极轻量 iOS SFI 通用模版示范'],
      },
    ],
    faq: [
      {
        q: '同样都是跑在 `sing-box` 心脏上，官方原版的 `SFI / SFA` 与第三方免费开源封装壳 `Karing`、`Hiddify` 之间除了界面外究竟实质差在哪里？',
        a: '本质底层的转发性能与协议支持力处于完全同等高度，差异完全在**「格式导入自动化与功能生态侧重点」**：① 官方原版（SFI/SFA/SFM）极简到极致，是一个极度干净、绝不给您画蛇添足乱插转换逻辑的纯执行容器——您给它什么合法的 JSON，它就分毫不差高速运行什么，非常适合掌握精准工程可控度的开发者与高级极客；② 而 **`Karing`** 与 **`Hiddify`** 是站在巨人肩膀上的全面向日常大众增强壳，它们内置了智能格式侦测翻译与合并器（能够直接吞掉普通机场给出来的 Clash YAML 甚至散装 vless 分享链接在内存中转为 sing-box 核心执行）、集成快捷订阅界面与友好引导图表，非常适合普通日常消费者快速省心落地。',
      },
      {
        q: '我在电脑或安卓手机把机场最新提供下载下来的 `.json` 文件导进 sing-box 却直接弹窗提示 `cannot unmarshal string into Go struct field` 或类似英文报错怎么办？',
        a: '这直接 100% 证实了您手头选的机场发过来的那份配置要么存在结构版本已经过时（与您当前装的新版 App 内置校验 schema 对不上号），要么文件格式压根不是纯正规范 JSON（比如链接里实际上返回的是 HTML 拦截网页文本或 YAML 格式文本）！排查法极快：在文本编辑器或终端用 `head -n 20` 看一下这个订阅地址拉回来的文件第一行开头是不是 `{` 开头的有效 JSON！同时去该机场公告栏查看它专门注明的适用客户端版本号或采用 `Karing` 等带自适应转译解析容错的工具测试。',
      },
      {
        q: '如果我的苹果手机未购买 Shadowrocket（不想买 $2.99 美区礼品卡），能否免费通过自己注册的美区号下个官方版 `sing-box (SFI)` 就凑合用了？',
        a: '可以！外区苹果 App Store 下装官方 `sing-box` 确实 100% 免费合法合规且绝不触发什么高危共享锁机和掉签陷阱！唯一需要提前做好心理准备和确认的一环是：**赶在买机场付钱之前，提前确认那家目标服务商支持并明确在其面板中提供「一键导入 sing-box / 复制 sing-box 配置链接」选项**；否则如果您买的机场面板只给了 `Clash` 和 `Shadowrocket` 这两颗按钮，想在完全免费正版的苹果机上直接开箱即用，更推荐您在同一个外区商店直接搜并安装同为正版免费的 **`Karing`** 或 **`Hiddify`**，免去手动拼转换配置的烦恼！',
      },
      {
        q: 'sing-box 官方宣传自己的 `TUN 模式` 在跨平台（包含 Windows、Mac 与安卓/iOS）方面极度先进省资源，在实际日常刷网页写代码时它比起 Mihomo 的 TUN 有什么明显直观体感差吗？',
        a: '普通用户正常每秒跑几十几百兆浏览看 4K 视频与开发调 API 时，只要两者的核心配置与节点质量都在同一水准，日常体感流畅度几乎完全一致（均能跑满千兆网卡带宽上限且极其稳定）；sing-box 在工程上更微妙的优势主要表现在**极限并发微耗内存占用（特别是在仅有几十兆 RAM 红线死卡的 iPhone `PacketTunnel` 沙盒、或者低配置树莓派及百元内存软路由路由器场景）**以及原生通过单一极小代码库统御众多极偏冷门前沿加密隧道的能力。至于在 16GB/32GB 内存常规现代桌面端 Windows/macOS 上，两个引擎都是妥妥一线顶尖好工具！',
      },
      {
        q: '为什么我在电脑或无头 Linux 节点手写配置了一个 `sing-box` JSON 文件，用 `sing-box check -c config.json` 测试时提示 `dns` 和 `route` 模块有多个冲突循环报错？',
        a: '因为 sing-box 的路由引擎在解析域名与劫持发包之间有着极为清晰的流水线分工：如果您的入站 `inbound` 里写了 `sniff`（嗅探）并启用了 `hijack-dns` 截获规则，而您在 `route` 或 `dns` 模块里面指向了错误的 DNS 规则（例如忘记为 `dns-out` 绑定独立的规则分流动作 `"action": "hijack-dns"`、或让负责直连解析国内域名的服务器自身请求又撞进了默认代理规则产生死循环回环！），校验器会直接拒绝放行。使用最新的 `1.11 / 1.12+` 标准规则动作写法并在 `dns` 里显式设置好各自独立的 `final` / `rules` 即可一秒修复通过 `check` 校验！',
      },
      {
        q: '普通用户不折腾编程配置，有没有可靠途径获取到针对原版 `sing-box (SFI/SFA)` 已经预先精简优化适配好、可以直接一键导用的标准 `.srs` 规则文件？',
        a: '非常明智的选择——彻底省去了手打成百上千条分流域名的痛苦！① 优先在您选择的机场后台管理页面寻找是否提供了最新同步过 **`.srs`（sing-box Rule-Set）** 标准结构的官方一键订阅格式；② 如若自己配置原生极简 SFI，可以只引用开源社区公认长期自动化同步构建的官方规则发布源（例如 GitHub 上面基于上游 GeoSite 定时转制的标准 `.srs` 仓库集合），把 `geoip-cn` 和 `geosite-cn` 作为两份轻量远程二进制 Rule-Set 加载进去，内存极微而拦截直连极其精准可靠！',
      },
      {
        q: '如果在苹果 iPhone 用免费官店正版 `sing-box (SFI)` 并开了规则配置，遇到 iPhone 在后台放半天突然出现网络小停顿、甚至在状态栏小 VPN 图标消失一瞬间是什么缘故？',
        a: '尽管 `sing-box` 团队已经将内存极致压缩且启用二进制 `.srs` 极轻规则，苹果 iOS 底层硬件沙盒 **`50MB RAM`** 强制边界依然高悬头顶：如果您在自己拼装的 `.json` 配置中不小心挂载了四五个体积高达几十万行的超大型远程去广告黑名单规则或者极高频（每隔几十秒跑一轮）节点并发测速组，峰值瞬间同样可能引发苹果系统强杀重启！精简仅留必要国内分流与常规直连 `.srs`，关闭不必要并发轮询即可实现全天候几天不中断稳连！',
      },
    ],
    related: [
      { title: 'Karing 全能多格式易用端手册', href: '/clients/karing/', tag: '友好兼容' },
      { title: 'Hiddify 开源跨端全自动版档案', href: '/clients/hiddify/', tag: '极简自动' },
      { title: '订阅导入空白/格式错救治专篇', href: '/troubleshooting/subscription-empty/', tag: '订阅排障' },
      { title: '品牌第三方订阅格式支持清单', href: '/brands/compatibility/', tag: '格式排查' },
    ],
  },
  {
    pillar: 'clients',
    slug: 'flclash',
    title: 'FlClash 官方安装使用指南 — Flutter 极美跨端 UI、Mihomo 引擎与 Win/Mac/Android 同步',
    h1: 'FlClash 全平台代理客户端指南：优雅统一界面、Mihomo 协议全通与电脑手机无缝交互实操',
    description:
      '全面介绍近年来人气飙升的全开源 Flutter + Mihomo 客户端 FlClash（官方源 chen08209/FlClash）：涵盖 Windows/macOS/Linux/Android 四端统一操作逻辑、TUN 开启权限及常见排错。',
    primaryKeyword: 'FlClash',
    answer:
      '**FlClash** 是近两年迅速走红的一款由 Flutter + **Mihomo（Clash.Meta）** 核心强强联合打造的跨平台开源代理客户端，覆盖 **Windows、Android、macOS 与 Linux 四大系统**。对于觉得 v2rayN 偏向复古极客、嫌弃旧 Clash for Android 停更丑陋、或希望在电脑与安卓手机端享受到完全一模一样清爽现代化界面和一致订阅配置习惯的用户，FlClash 是目前综合颜值、纯净开源透明度及全协议兼容度最优的新锐首选。唯一官方发布通道位于 **`https://github.com/chen08209/FlClash`**，100% 免费开源无广告。',
    conditions: [
      '官方明确支持 Windows、Android、macOS 与 Linux；目前暂未作为 App Store 常规主力端替代 iOS 平台上的 Shadowrocket / Stash（苹果手机仍请选后二者或 Karing）。',
      '与所有 Clash 系同理，使用前务必确认目标机场开放了标准 Clash YAML 订阅导出权限，勿买纯专属 App 限制盘。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS FlClash 官方数据档', 'chen08209/FlClash GitHub Releases 文档', 'Mihomo 跨平台协议栈规范'],
    sections: [
      {
        heading: '一、FlClash 核心优势与全四平台规格对照档案',
        body: [
          '当原版 Clash 系在桌面和手机分别各自由不同作者孤立维护，常常出现电脑端叫“配置”、手机端却藏在奇怪子菜单里的割裂体验时，FlClash 以同一套极干净美观的跨端 UI 把 PC 与移动体验彻底合二为一：',
        ],
        table: {
          caption: 'FlClash 权威技术档案规格与支持硬件细节总表',
          headers: ['核心技术维度', '核实记录细节', '实战 deploy 操作备注'],
          rows: [
            ['界面引擎与驱动内核', 'Flutter 跨平台图形层 ＋ **Mihomo** 引擎底座', '支持 VLESS (Reality)、VMess、Trojan、SS、Hysteria 2、TUIC 等前沿现代协议'],
            ['原生支持运行平台', 'Windows / Android / macOS / Linux（四端同源）', 'iOS 用户不可强搜安装，苹果手机建议选同 Clash 生态的正版 **Stash** 或 **Clash Mi / Shadowrocket**'],
            ['官方唯一真实下载源', '`https://github.com/chen08209/FlClash`', '免费全开源；切勿下百度推广弹窗搜出的“中文破解绿色官网版”防木马！'],
            ['订阅及规则匹配度', '原生全面兼容标准 Clash / Mihomo YAML 订阅链接', '自带极其清晰直观的分流策略组切换视图与基础自动化配置功能'],
            ['跨系统权限注意重点', '桌面端开虚拟网卡（TUN）需管理员/服务权限；安卓需 VpnService', '安卓装完别忘打开「访问控制黑名单」绕过微信支付宝＋设置手机省电无限制＋卡片上锁'],
          ],
        },
        subheadings: [
          {
            title: '1. FlClash vs Clash Verge Rev 桌面端二选一怎么不纠结？',
            body: [
              '两款在 Windows 和 macOS 上都是全开源纯净的好软件且心里揣着同一颗 **Mihomo 心脏**，性能与连通性上限完全处于同一个水平线！差别完全在操作喜好定位上：如果您日常只需要简单顺手地填一条好机场的链接、打开 `Rule` 模式切切区刷网页问 AI，**`FlClash`** 的界面一眼看去极其舒适简约没有繁复工程开关、且跟手里安卓手机端界面长得分毫不差；如果您平时极重度需要依靠编写几十上百行自定义 JavaScript 扩展脚本（Script Override）、逐层合并多种远程规则并细致抓包调整后台端口策略，那么 **`Clash Verge Rev`** 在极致高级极客定制层面的生态工具栏依然更为丰富老道！',
            ],
          },
          {
            title: '2. 从停更老软件平滑迁来 FlClash 怎么挑对各平台正确包文件？',
            body: [
              '进入 GitHub Releases 页面选文件其实规律极其干净清晰：**Windows** 选择带 `windows-amd64-setup.exe`（安装包）或 `windows-amd64.zip`；**macOS** 上 M1–M4 苹果自研芯片挑 `macos-arm64.dmg`、老英特尔芯片挑 `macos-amd64.dmg`；**Android** 新手机一律首选 `android-arm64-v8a.apk`（不知自己芯片看 `universal` 亦可）；**Linux** 按照发行版按需挑取 `.deb`、`.rpm` 或 `.AppImage`。',
            ],
          },
        ],
      },
      {
        heading: '二、电脑与安卓安装 FlClash 的重点权限调节与常见两大报错排除',
        body: [
          '虽然界面做得足够直观傻瓜化，但在不同操作系统下接管系统流量依然跨不过各家 OS 自带的防越权安检墙。顺着下面对应步骤走通一次即可稳用一整年：',
        ],
        orderedSteps: [
          'Windows 电脑只开「系统代理」还是打开「虚拟网卡（TUN）」？：首次导完标准机场 YAML 订阅点击右下角亮眼大按钮连接后，若只在软件开关页打开 **「系统代理（System Proxy）」**，浏览器、Edge、Chrome 和常规支持系统的应用立即就能翻山越岭极速通畅（而且一点不需要管理员权限弹出讨厌确认框）；唯有需要运行终端 PowerShell、`git`、`npm`、`Cursor` 子进程或游戏穿透时，再进「设置」开启 **「TUN 模式」**（此时若提示无权限，按提示以管理员身份重启软件或启用系统对应权限授予）。',
          'macOS 遇到无法验证/本地网络弹窗及系统 Wayland (Linux) 启动画面故障：Mac 初次从 Github 拖进应用点击被拦时进系统「隐私与安全性」选“仍要打开”并保证 M 芯片选对 `arm64` 避免发热；Linux Wayland 桌面如遇底层显卡或图形库依赖缺口造成打不开或模糊缩放，参照终端报错信息补装依赖库（如 `libfuse2` / 常见 GTK 渲染组件）即可恢复完整流畅视效。',
          'Android 安卓手机安装 FlClash 必做 **「绕行列表＋省电无限制＋多任务上锁」**：在软件侧边「应用列表/访问控制（Access Control）」选用绕行黑名单跳过微信、高德、支付宝和各大网银；然后必须前往手机系统设置给它开放「后台电池无限制优化」以及后台最近任务锁住卡片防止半小时息屏被手机厂商管家无情强杀断联。',
        ],
      },
      {
        heading: '三、日常使用常见问题速诊定位（解决“连上开关无速度 / 仅系统代理生效”）',
        body: [
          '针对新用户在初期上手 FlClash 时相对集中在订阅和系统模式方面的卡壳点，速查以下对应定位方法：',
        ],
        bullets: [
          '提示配置加载失败或导完后策略组点开一片空白：先用文本测试该订阅网址是否发回了 HTML 网页（比如被本地或者 Cloudflare 盾拦截返回 `403`）而不是标准 YAML；或检查是不是把本来发给 v2rayN 用的单节点 Base64 纯字符串拿进了只能原生强看 YAML 配置（如果确实手里只有单链接或混合老旧机场，去选 `v2rayN` 或 `Karing/Hiddify` 更对口；当然多数正规现代机场如光速云、极连云等全系完美直接提供标准的 Clash 订阅格式）。',
          '桌面点击切换节点开关绿着但全部终端/IDE 依然报 Timeout：检查开关旁边是不是仅打开了常规「系统代理」而忘了启动「TUN 虚拟网卡」（尤其注意在 Windows 未获取管理员权限启动软件时，切开启虚拟网卡可能静默失效回退成仅系统代理状态！右键以管理员重开再试即破）。',
          '离开电脑或卸载软件前记得在界面先断开代理切换回未开启系统代理状态，防止留给系统残留本地环回端口设置造成普通网也断链！',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'mihomo',
      heading: '四、同 Mihomo 跨端开源工具对比参照列表（FlClash vs CVR vs Clash Mi vs CMFA）',
      subtitle: '实时展现均采用 Mihomo 核心渲染且完全支持通用 Clash YAML 配置体系的主流免费开源端对比，方便在各平台挑出最顺手搭配。',
    },
    pitfalls: [
      {
        myth: '“FlClash 用起来非常方便好看，所以在所有设备包括家里的老旧苹果 iPhone 上都要想办法网上搜一个叫 FlClash iOS 版装上去”',
        reality: '小心上当受骗或装进非官方山寨假包！查阅最新公开的开源项目平台定位：`FlClash` 官方发布矩阵重点支持 **Windows、Android、macOS 与 Linux 四大平台**！在苹果 iOS 商店及非正规网页搜索出现声称“FlClash iOS 版破解下载”极高概率是挂羊头卖狗肉的山寨广告坑钱工具！iOS 苹果设备如果需要保持和电脑端 FlClash 一致的 Mihomo / Clash YAML 策略组完美衔接体验，请选择正版外区商店的 **`Stash`** 或 **`Clash Mi`**（以及普及度最高的正版小火箭 `Shadowrocket`）。',
      },
      {
        myth: '“软件大图标一键亮起变成已连接就意味着已经绝对完美工作了，不用进去策略组检查现在连着哪个节点、不用开 `Rule` 模式”',
        reality: 'FlClash 往往提供了极其便捷的「全局（Global）」、「规则（Rule）」与「直连（Direct）」大切换模式按钮！新安装完一定要睁大眼睛确认自己选在 **`Rule（规则模式）`** 下！并且如果您需要频繁访问不支持香港的 ChatGPT / Claude / Gemini 人工智能站点，也要主动点进代理选择页把对应 AI 分流组（如果机场配置提供的话）或手动挑选一个稳固的美西/日本/非送中新加坡单节点，切防挂着最低延迟香港节点硬撞后骂软件不好用！',
      },
    ],
    checklist: {
      title: 'FlClash 电脑与安卓跨端长稳用网五项核心查核单',
      items: [
        '唯一安全渠道核对：`github.com/chen08209/FlClash` 官方 Releases 下载，并按系统严格分清 `arm64`（苹果 M 系与现代安卓）与 `amd64/x64`（主流 PC）。',
        '启动后确保模式牢牢处于 **`Rule（规则分流）`**，避免无意义开全局拖慢微信淘宝并浪费高速海外流量配额。',
        'Windows 需要终端命令行/IDE 走代理时确认以足够系统权限成功拉起 **TUN 虚拟网卡模式**（非仅仅系统代理）。',
        'Android 端安装完成后立即做完「分应用代理黑名单勾选国产日常软件 ＋ 电池不优化 ＋ 后台上锁」免断流步骤。',
        '严防订阅和连接调试信息外泄，任何异常需要对外截图/抄送报错日志前经 `/tools/log-sanitizer/` 脱敏再分享。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'FlClash 跨平台选型对应（Win/Mac/Android）、系统排错及教程',
        items: [
          { title: 'Windows 客户端完整比选（FlClash vs CVR）', href: '/clients/windows/', badge: 'Win精选', note: '横向对比电脑端两大最高颜值开源 Mihomo 工具长短取舍' },
          { title: 'Android 端开源软件横评（告别停更蓝猫）', href: '/clients/android/', badge: '安卓首推', note: '看 FlClash 怎么平稳替代陈旧停更 Clash for Android 成为安卓高分主力' },
          { title: 'Clash Meta / Mihomo 配置教学', href: '/guides/clash-config/', badge: 'YAML入门', note: '掌握 Clash 格式通用分流策略组切换原理与手动挑单点技巧' },
          { title: 'Android 网络故障与杀后台专项治断线', href: '/troubleshooting/android-network/', badge: '保活排查', note: '当遇到 FlClash 安卓端黑屏锁屏几分钟自动失效掉流时照步骤解救' },
        ],
        plannedL3: ['FlClash 从 PC 到 Android 同一套界面下常用快捷键与分流规则导入细节对照', '解决部分极窄发行版 Linux 运行 FlClash 出现桌面渲染白框兼容性微调指令'],
      },
    ],
    faq: [
      {
        q: '以前用惯了桌面和安卓各自完全不同的两个客户端软件（比如电脑用 v2rayN、安卓用 Clash Meta），现在统一换成 FlClash 体验优势在哪？',
        a: '最大红利在于**“零心智切换成本与视觉极度一致统一”**！无论您是切到 Windows 笔记本、MacBook 还是拿起口袋里的安卓手机，打开 FlClash 看到的代理策略组逻辑、配置文件模式切换键、延迟测试操作面板乃至按钮排布几乎完完全全属于同一个操作体系——教家里父母或不太懂技术的朋友怎么用外网时，您甚至只需要截一套操作图就能把电脑跟手机一次教明白，无需两套界面记两遍操作！',
      },
      {
        q: '在 Windows 上开了 FlClash 的系统代理后为什么游戏没加速且终端 `git clone` 还是报连不上，一定得切去开 TUN 虚拟网卡吗？',
        a: '是的，且这并非 FlClash 一个软件的限制，而是所有跨网规则工具在操作系统网络分层上的底层共性（详看 `/vpn/vpn-vs-proxy/`）！因为传统「系统代理（System Proxy）」只往系统注册表写个门牌通知浏览器，类似 Git Bash、PowerShell、Cursor CLI、Python `pip` 与大多数游戏独立客户端压根不看那个门牌直接撞直连！要想接管这些“不听话的命令行与开发软件”，只需要切到 FlClash 界面拉起 **`TUN 开关`**（并保证当前是以具备管理员/服务创建权限打开运行），一秒即可全系统通畅接管！',
      },
      {
        q: '刚买的机场导入链接到 FlClash 里报错解析异常或者干脆提示 YAML 格式不正确，是怎么回事？',
        a: '按三步立刻排除：① 核对您从机场官网复制下来的到底是 **`Clash 专用订阅链接`**，还是误复制到了给 v2rayNG/小火箭用的通用 **`Base64` 文本串链接**！如果服务商面板分好几个不同图标按钮，点明确写着 `Clash` 的复制后再粘回 FlClash；② 检查这个订阅链接放在浏览器自己打开是不是弹出了一页防火墙 `403 Forbidden` 安全校验页面（如果拉取到了一张防盗 HTML 网页而不是纯 YAML 文本当然会 parse 失败）；③ 确认自己没买错仅允许专用 App 登录不吐开放链接的品牌。',
      },
      {
        q: '安卓机用 FlClash 挂一晚上，早上醒来发现耗电居然比平时多了百分之二三十怎么调才能降下来？',
        a: '高耗电基本全部出自两处粗心设置：**1）未开“分应用代理黑名单”豁免**——安卓夜间息屏后国内微信、钉钉、抖音后台推送和网盘相册同步还在高频收发数据，若没把这批软件排除出 VPN 隧道，FlClash 陪着它们空转加解密一整夜当然掉电快！（进访问控制选绕行黑名单全勾国产软件瞬间立省一半电）；**2）忘记把软件默认高频率全节点自动测试关缓或者误点进了 Global 全局模式**！调回 `Rule（规则分流）` 加黑名单绕行后，夜间息屏待机额外功耗能被压低到区区几个百分点！',
      },
      {
        q: '我在 Windows 桌面同时比较 `FlClash` 和老资格的 `Clash Verge Rev`，为什么感觉 `FlClash` 好像安装体积大了几十兆或者打开方式不一样，日常选谁更顺手？',
        a: '两款都是极为纯净优秀的免费开源 Mihomo 客户端，包体差异完全来自所用的跨平台图形框架不同：**`Clash Verge Rev`** 使用的是直接调用电脑系统自身内置 Edge WebView2 渲染引擎的 `Tauri` 框架，所以软件安装安装包极小轻巧、但若系统 WebView 组件异常偶尔会显白屏；而 **`FlClash`** 使用 Google **`Flutter`** 引擎，将自己的高性能独立图形渲染引擎彻底打包进程序，确保了它在 Windows、macOS、Linux 和 Android 手机上展现出来百分之百 pixel-perfect 完全零差别的现代卡片质感 UI 与过渡动画！完全按您更习惯的视觉交互手感选择即可！',
      },
      {
        q: '在 FlClash 里面开启了系统代理或 TUN 模式，怎么快速把配置里面的「默认测速链接（Test URL）」和自动选线策略从高频狂跑调成省流模式？',
        a: '在 FlClash 的设定面板与订阅配置里，您可以清晰看到测试地址设置（常用标准测试目标例如 `https://www.gstatic.com/generate_204` 等轻量 204 响应码地址）。请特别注意不要手滑将某些提供大文件下载的网页 URL 塞作测速探测目标，也不要在手写的覆写里面将策略组的自动测试间隔（`interval`）设到 10 秒甚至 5 秒一次——正常保持机场标准的 **300 秒（5 分钟）** 以上即可，既保证了节点实时健康检查又能极其有效地保护手机电量及每月套餐不被死循环测速白白啃耗！',
      },
      {
        q: '使用 FlClash 在 Linux 桌面系统（例如 Ubuntu / Manjaro KDE 等桌面）开启 TUN 模式时弹窗提示没权限或者开启失败怎么解？',
        a: 'Linux 图形系统出于严苛的权限隔离规范，普通用户无权直接随手开启会重改系统路由表的 `tun0` 虚拟设备接口。在 Linux 端通过 GitHub Releases 官方包安装好 FlClash 后，如需畅通使用它的 TUN 增强模式去代理终端命令行或容器开发工具，请按照软件弹出指引授予其底层核心二进制文件的 `CAP_NET_ADMIN` 网络管理能力特权（或点击系统提供的内置提权服务安装授权提示并验证一次账户密码）；如公司工作机暂不能提权，只启用系统代理搭配在终端 `export http_proxy` 同样流畅无阻碍！',
      },
      {
        q: 'FlClash 在 Windows/macOS 下能不能自己像 Clash Verge Rev 那样，导入并保留多家的独立配置文件并且自定义一些极简直连分流规则防止内网断连？',
        a: '完全可以极其轻松地支持！FlClash 在「配置（Profiles）」栏同样可以按顺序添加多个不同机场服务商的配置文件列表卡片，日常一键点选即可随时瞬间无缝在主用线和备用线之间来回切换！并且它在设置与单条配置菜单下也提供了便捷的**自定义覆写 / 扩展规则编辑器**与开启「绕过局域网私有 IP 网段」功能；您也可以随时打开它内部的 **`连接（Connections）`** 与 **`日志（Logs）`** 看板实时检查每个域名到底走了 `DIRECT` 还是进了哪个地区节点，操作直观度与可查验透明性完全不输任何老资格桌面客户端！',
      },
      {
        q: '我在安卓端安装完官方版 FlClash 并开了分应用绕行模式之后，某天在机场后台点击更新完最新订阅还是出现某几个节点明明绿色却打不开新网站怎么排错？',
        a: '遇到某单一节点“测延迟绿、开特定页面不动”的情况先用三秒排查三连：① **在 FlClash 右侧切回查看日志页面或切换选另一组地区节点对比**（很有可能仅仅是那一台特定序号节点本身遭遇临时上游线路阻断或对目标站被拉黑风控，而非软件故障）；② 检查软件内顶部是否停留在 **`Rule` 规则模式**，以及确认是否误开着手机自带的其它浏览器“云加速/省流”功能导致绕走了系统规则；③ 如若全池均无效则迅速按照 `/diagnose/` 检查系统时间与手机移动流量交叉对照排除本地宽带障碍！',
      },
    ],
    related: [
      { title: 'Android 客户端推荐大全与横比', href: '/clients/android/', tag: '安卓主力' },
      { title: 'Windows 客户端完整比选手册', href: '/clients/windows/', tag: '桌面主力' },
      { title: 'Mihomo 核心全功能机理讲解', href: '/clients/mihomo/', tag: '底层内核' },
      { title: 'TUN 模式开启与驱动故障排错', href: '/troubleshooting/tun-mode-failed/', tag: 'TUN排障' },
    ],
  },
  {
    pillar: 'clients',
    slug: 'hiddify',
    title: 'Hiddify 安装设置全指南 — 全平台 sing-box 自动格式通吃、自动节点跳点防护与防错技巧',
    h1: 'Hiddify（Hiddify Next）完整实战手册：跨五平台一键免格式转换、自动优选风险与 AI 防封调优',
    description:
      '系统详解全平台免费开源工具 Hiddify（github.com/hiddify/hiddify-app）：覆盖 Windows/macOS/Linux/Android/iOS 五大系统安装、自动识别 Base64/Clash/sing-box 多种订阅优势及防范“自动选点频繁跳 IP 导致 Claude/AI 封号”的关键设置。',
    primaryKeyword: 'Hiddify',
    answer:
      '**Hiddify（全名曾称 Hiddify Next）** 是基于新一代高性能 **`sing-box`** 引擎构建的全平台开源客户端（唯一开源仓库 `https://github.com/hiddify/hiddify-app`），全面支持 **Windows、Android、iOS、macOS 与 Linux 五大操作系统**（其中 iOS 在部分外区 App Store 亦直接上架免费开源官方版）。它最大的独门杀手锏在于**极度友好的新手全自动通吃解析能力**：不用懂什么叫 Base64、也不用研究怎么安全转换 Clash YAML 和 sing-box JSON，塞进链接即可一键点击中央大圆按钮连通！**唯独高频切记：它自带默认“自动跳选节点”特性极易导致出口 IP 跨城变跳引发 Claude / ChatGPT / 流媒体合租账号风控**，使用严防关联业务务必手动切回固定单点并仔细核对区域分流！',
    conditions: [
      '与任何完全开放软件相同，iOS 端获取外区商店原版必须切自有纯净海外 Apple ID；桌面和安卓开启 TUN 需授予系统管理员或 VpnService 权限。',
      '极少数包含特别精细复杂嵌套 JavaScript 覆写脚本或定制分流依赖的 Clash 专有策略组可能无法按 100% 原生视觉一一还原，精细玩家仍建议用回 Clash Verge Rev / Stash。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS Hiddify 官方数据档', 'hiddify/hiddify-app GitHub Releases 指南', 'sing-box 自动格式兼容特性规范'],
    sections: [
      {
        heading: '一、Hiddify 五大系统规格全景与“通吃各门派订阅格式”真相',
        body: [
          '当极大部分初次入门的使用者面对“机场后台发了一串既像 Base64、点进去又带着 Clash YAML 链接的混杂文字，搞不清楚究竟该下载哪个端”而陷入崩溃时，Hiddify 靠强大的多格式兼容解析器完美把这道学习门槛夷平了：',
        ],
        table: {
          caption: 'Hiddify（sing-box 核心）官方收录技术特性、兼容协议及主要注意点总表',
          headers: ['核心技术维度', '核实记录细节', '实战避坑特别说明'],
          rows: [
            ['驱动引擎与协议', '**sing-box**（支援 VLESS、VMess、Trojan、SS、Hy2、TUIC、SSH、WireGuard）', '连冷门开源隧道与前沿抗干扰协议全部吃透'],
            ['跨全五平台覆盖', 'Windows / Android / iOS / macOS / Linux', 'iOS 可在海外区 App Store 免费直装（无需付钱买小火箭即可合规启用）'],
            ['配置格式兼容力', '自动适配识别 **sing-box JSON + Clash YAML + Base64 通用 + 单链**', '真正免掉去危险在线第三方网页做敏感订阅格式转换的安全大风险！'],
            ['唯一开源及防骗源', '`https://github.com/hiddify/hiddify-app`（免费纯开源）', '绝对不给来历不明修改打包版；且切忌把自带完整订阅链接私发他人防盗流'],
            ['最高发实战隐患', '默认“自动择优节点”及对极复杂 Clash 自定义嵌套组不按原貌展开', '使用 AI/高敏服务时务必进「代理/节点列表」改挑单一固定非香港节点避免频繁漂移 IP'],
          ],
        },
        subheadings: [
          {
            title: '1. Hiddify 如何消除“在线订阅转换泄露私钥”的隐蔽大危机？',
            body: [
              '因为市面上老款 `sing-box (SFI/SFA)` 原生吃不下 Clash 格式、而旧版 `v2rayNG` 又直接读不懂 Clash 文件，许多新手常轻信网上随便贴出来的不明“免费机场订阅在线转码网”，直接把自己花钱买的带高权限账号 Token 链接贴上公网！而 Hiddify 将多协议格式适配能力直接封装在了你本地安装的这颗纯开源客户端内存程序里：无论拿来的是老服务商的 Base64 节点还是新机场给的 Clash 链接，全程在本机内部闭环直接吞进去解析驱动执行——零云端上传泄露担忧！',
            ],
          },
          {
            title: '2. 新手第一次打开 Hiddify 的区域选择设成 `中国 (China)` 到底在干嘛？（非常重要！）',
            body: [
              '刚装完 Hiddify 启动弹出的第一屏初始设定向导，会询问你的 **`区域设置（Region / Routing Presets）`**！很多新人一看吓了一跳误以为“我要出国，千万不能选中国，赶紧选个美国或其它地区！”——**彻底理解反了！** 这个向导询问的恰恰是**“你当前物理所在网络地域环境以便帮你生成正确本地直连跳过规则列表”**！只有明确选了 **`China（中国）`**，Hiddify 才会智能开启内置的中国大陆域名（`cn`）直连跳过规则，确保您的微信、高德地图、支付宝国内视频顺畅直连不扣梯子流量；如果不小心错选为 `Other / 美国`，全屋国产应用流量都会白白兜进海外代理慢得一塌糊涂！',
            ],
          },
        ],
      },
      {
        heading: '二、小心 Hiddify 默认“自动优选跳点”触发 AI 封控！五分钟改稳防封设定流',
        body: [
          '尽管一键点击巨大圆环连接开关简单到极致，但如果您同时需要稳定长久使用 **ChatGPT、Claude、Google Gemini 或 Netflix 合租家庭组**，请一定要动手改好下面这两步默认设定的安全边界，免得连着用三天因为 IP 跳得太欢被当机器人封号：',
        ],
        orderedSteps: [
          'Step 1：确保配置首页右上角「配置选项（Config Options）→ 地区设定（Region）」精确停留在 **`中国 (China)`** 且确认「服务模式（Service Mode / TUN vs 系统代理）」按您需求设定准确（桌面刷普通网页用 `System Proxy` 极轻，编程开发切 `VPN / TUN` 需管理员授权）。',
          'Step 2：彻底接管原本默认开启的 **`Auto（自动择优跳跃选择）`**！在 Hiddify 点按连接大圆按钮启动以后，紧接着点击左/下方切进入 **「代理（Proxies）」** 面板——不要长期傻停在最顶行会每几分钟因为波动毫秒切换国家的 `Auto / Best` 分组上面！请在列表里面人工向下滑挑出一台实测稳定且符合业务需求的地区节点（例如明确标识美国西海岸、日本或新加坡）点一下单点焊死锁定使用！',
          'Step 3：如在 Hiddify 运行中怀疑内部绕行规则导致局部国内网站抽风卡顿，切入「配置选项」核查确认未强行勾选全部流量走代理的 **Global（VPN 全局 / 接管一切）** 模式，以及排除不必要残余无效 IPv6 干扰。',
        ],
      },
      {
        heading: '三、常见 Hiddify 连上卡顿、配置覆盖不全与诊断步骤排查',
        body: [
          '当这台全自动工具自己闹起小脾气（例如导进某家机场特殊定制策略时忽然跟期待不一样，或者报底层超时）时，对照以下三条迅速排解：',
        ],
        bullets: [
          '为什么有的精细分流组（比如某机场特意写的 `Netflix 专项分组` + `AI 专用分组` 分走不同路线）导进 Hiddify 全没看见分组全变成了一整排单一清单？→ 这是由于 Hiddify 的交互宗旨就是极简化单一大分组＋内置标准区域分流逻辑，并不会按 Clash YAML 原本自带的多层级花式策略树原封不动展现在面板！假如你高度依赖这套极其精细的一线多策略隔离规则，切回正统 Clash 生态端（桌面 `Clash Verge Rev` / 安卓 `FlClash` / 苹果 `Stash`）会顺心很多。',
          '遇到桌面或手机打开后持续报 `Connection Timeout` 或加载订阅直接红报错：立即对照站内排障流执行手机 5G 热点 cross-check、对齐本机准确网络时钟误差在 90 秒内，并确认电脑上未运行任何未关闭旧款同类工具抢走系统代理或 DNS。',
          '遇到需要往售后或社群求助贴报错截图：记住先在软件「日志（Logs）」页面导出核心错误信息，并务必用 `/tools/log-sanitizer/` 把里面包含个人域名 Token 和真实出口地址遮盖清除后再发出去！',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'sing-box',
      heading: '四、以 sing-box 核心统一驱动的所有合规全平台兄弟产品矩阵',
      subtitle: '拉取数据库收录的全部 sing-box 系工具（包括注重自动集成的 Hiddify、同样通吃多格式极佳的 Karing、原版公式端及极客调优款）。',
    },
    pitfalls: [
      {
        myth: '“装了 Hiddify 把地区设成 `中国` 后，它会把我本地所有的流量直接送回国内，根本无法正常出国翻墙”',
        reality: '100% 搞反了程序预设选项的工程逻辑！`Hiddify` 向导中的「区域设定（Region）」询问的是用户身处的本土地理位置以便自动下载对应直连跳过规则文件（例如选中国就加载 `geosite:cn + geoip:cn DIRECT` 让微信和网银走国内物理通道直通不绕海外；而其他所有国际未收录在大陆名单里的网站全部经过暗号加密通道出国！）。千万不要误选成美国或全局致使所有国产软件被迫经美国绕一大圈卡死！',
      },
      {
        myth: '“Hiddify 默认自动开启的那个 `自动选点（Auto）` 永远替我动态挑最快的服务器，挂着它玩 Claude 和合租 Netflix 最安全最稳”',
        reality: '对于日常纯逛维基、搜文献看图文网站极其爽快无脑；但对 **风控极其严苛的 Claude / Anthropic、ChatGPT、Google Gemini 与查异地共享 IP 的流媒体合租车位账号** 来说，“自动测速跳点”恰恰是头号风控催命符——几分钟前你走香港、两分钟后抖动被它悄悄自动切去了新加坡又跳美国，对方后台风控直接判定为高度异常异地盗号或爬虫黑产池一击封号！用这类应用一定要手选一个稳定非港单点固定死！',
      },
    ],
    checklist: {
      title: 'Hiddify 跨五端从零起步到稳定零风险运行的五条配置检查',
      items: [
        '100% 确认从开源项目源 `github.com/hiddify/hiddify-app` 或外区官方商店合规免费安装正版应用，杜绝国内渠道非原装衍生包。',
        '初次设置向导页务必把 `地区（Region）` 选对 **中国（China）**，保证国内应用直接流畅跳出加密隧道。',
        '充分借助它“安全本地消化多格式订阅”的能力，绝不把私人机场连接贴上外部陌生网页转换地址工具。',
        '针对核心生产 AI 账号（Claude/OpenAI/Gemini）及流媒体合租账号，进入代理表动手点选锁死**单一稳固美国/日本/非送中节点**而避开默认自动乱切分组。',
        '手机、电脑上遇到需要多策略各自精准单独分工（比如同时一边走香港、一边 AI 锁死日本）时，及时知晓切换去更加精细的多组化工具（`Karing` / `Clash Verge Rev` / `Shadowrocket`）。',
      ],
    },
    clusterLinks: [
      {
        groupName: '全自动兼容款（Hiddify vs Karing）、sing-box 核心及订阅故障排查',
        items: [
          { title: 'Karing 跨平台客户端实测档案（推荐比照）', href: '/clients/karing/', badge: '同阵强敌', note: '同样基于 sing-box 支持多格式直读，但在多订阅合并与分流粒度操控更胜一筹' },
          { title: 'sing-box 底座技术规范与常见大更新问题', href: '/clients/sing-box/', badge: '核心底座', note: '彻底了解这颗高性能通用引擎与各图形套壳前端分工架构' },
          { title: 'DNS 解析与分流错误诊断指南', href: '/troubleshooting/dns-error/', badge: 'DNS排障', note: '当发觉误改地区参数或某些国内域名绕圈报错时的排查步骤' },
          { title: '连接超时（Connection Timeout）总排查', href: '/troubleshooting/connection-timeout/', badge: '超时专解', note: '大按钮点连后死转圈连不上外网时的时钟/防火墙/跨网络定位法' },
        ],
        plannedL3: ['Hiddify 桌面与手机端在遇到部分机场特定字段无法还原原策略组时怎么选对替换方案', '外区 iPhone 纯新手用官方免费 Hiddify 替代收费小火箭实测体验优劣点全拆'],
      },
    ],
    faq: [
      {
        q: '同样是官方免费开源且支持在 iOS/Android/Windows 通吃多种订阅格式，`Hiddify` 和 `Karing` 这两款热门工具我该挑哪一个装？',
        a: '可以凭极清晰的使用偏好切开：如果您的需求追求“极端零大脑介入，给我发什么链接我都只想粘贴进去、屏幕上只留一个特大号圆开关按一下就走且界面越简洁清爽越好”（哪怕是完全不懂技术只偶查点学术的家里长辈学生电脑），**`Hiddify`** 最极简；而如果你经常拿着两三个不同的机场账号混搭合并管理（主备结合）、希望在软件里面自己细微地给工作组、AI 组跟视频组分别制定各自单独节点指定策略而又不愿去学太复杂底层语法，功能更加丰富灵活的 **`Karing`** 会让你用得极其过瘾顺手！',
      },
      {
        q: '为什么我装了 Hiddify 把 `地区` 设为中国且连接显示已连上，打开 Edge 浏览器上百度没问题、打开 Google 依然报超时断连？',
        a: '按三个顺位极快排查清楚：① 点开软件面板右侧的「Proxy / 代理节点页面」看一下默认当前选中的节点或者 `Auto` 测试出来是不是一排红字 `Timeout`（如果全池都是超时，多因机场账号到期、流量用光、本机时间不准或当地宽带阻断端口，先切手机热点测一遍！）；② 检查桌面 Windows/Mac 的配置项里当前启动的工作模式是不是处于 **`Proxy Only / System Proxy`** 而您正在测的软件或终端压根不看系统代理（切到完整 `VPN / TUN` 权限开关测试）；③ 电脑之前装过残余老端或者 Chrome 插件（如 SwitchyOmega）还在占端口劫持您的网页请求！',
      },
      {
        q: '在苹果 iPhone 装外区官方版 `Hiddify` 时常听说“打开一会容易偶发后台重启”或者内存微高，跟 `Shadowrocket` 比稳吗？',
        a: '在应对苹果极度严苛的 **`50MB` 系统扩展运行内存限制** 这一条硬门槛上，精简打磨多年的付费专精原生程序 **`Shadowrocket（小火箭）`** 与 **`Stash`** 的底层内存控制确实有着独到极致稳健的优势；而基于跨端代码及 sing-box 框架构建的免费开源软件在开启多条复杂远程规则时偶尔会更吃一点内存空间——日常只加载一套普通中等大小默认中国分流配置通常妥妥稳用完全没问题，但切勿主动在 Hiddify 手机版额外硬塞入几十万行杂七杂八的极大规模第三方去广告列表规则。',
      },
      {
        q: '我在使用 Hiddify 的时候如何检查我的套餐剩余流量和到期日期？为什么有时候面板里不显示这些信息？',
        a: '软件界面上面通常会去尝试自动解析机场订阅 HTTP Response Header 里面携带回来的 `subscription-userinfo` 统计元数据（显示出“已用 XX GB / 总计 XX GB / 到期时间”进度条）。但如果偶尔发现面板里没显示出余量或进度显示为 0，往往有两个可能：① 机场面板下发的该接口或跳转地址没在响应头附带这行标准化字段；② 您的订阅地址经由了某些不传递响应头的简单中转过滤。不用慌张，直接拿浏览器登入服务商官方后台网页面板查看即是最准确真实的实时数字。',
      },
      {
        q: '既然 Hiddify 在导出与解析多个不同机场格式的订阅时那么全能，那我在配置里能否直接导入「单节点分享链接（比如朋友单独借给我的只有一行的 `vless://` 节点）」一起混用？',
        a: '完全可以非常顺滑地直接用上！Hiddify 的配置导入窗口不仅支持完整 https 开头的商业机场订阅 URL、标准本地 YAML/JSON 文档，同样原生支持通过 **「从剪贴板直接添加（Add from Clipboard）」** 吞下零散的单条 `vless://`、`trojan://`、`ss://` 或者 `vmess://` 分享字符串、乃至用手机扫码识别单节点二维码！它会自动把零散节点包裹并套用您在向导里设定的「中国地区智能分流规则」，让单节点瞬间也能享受到微信直连、谷歌加速的安全分级体验！',
      },
      {
        q: '为什么我在 Windows / macOS 打开 Hiddify 的 `TUN (VPN) 模式` 以后，发现国内某些政府服务网站或者公司私有局域网管理系统变得有点打不开或非常慢？',
        a: '检查两点配置边界就能一秒修正恢复：① 首先绝对确认 Hiddify 右上角配置设置页的 **`地区（Region）` 设为「中国（China）」**（绝不能是 `Other / 全局`！）；② 如果某个极其特殊的机构小众国内站点因为没进通用域名规则表导致误入隧道、或者您的公司局域网段在开启 `VPN` 虚拟网卡后需要豁免放行，进到「路由/配置选项」检查确认开启 **`绕过局域网（Bypass LAN）`** 并确保 `Strict Route` 与本地系统无残余企业安全代理打架；公司内网极严格电脑仍最建议平时仅开轻量「系统代理」使用！',
      },
      {
        q: '在 Android 安卓端运行 Hiddify，相比传统的 `v2rayNG` 或 `FlClash`，它在省电保活与“分应用代理跳过国产软件”这两项上做得怎么样？',
        a: '得益于 `sing-box` 单核的高效率设计与持续迭代，**Hiddify 在最新安卓版本上同样已经完整集成了“按应用分割代理 / 分应用黑名单过滤”与基本日常省电优化调校能力**！只要您照样进手机系统设置把电池优化关闭设作无限制并在多任务后台锁好卡片，把微信、支付宝、地图及网银全数跳过不走隧道，全天待机的电耗与稳态表现同样非常稳健可靠。区别仅在如您手机运存特别紧俏（如 4GB/6GB 老备用机）或者全机场节点只用单链 Base64，那么极简极小的 `v2rayNG` 会略占一丝极微弱的轻内存优势。',
      },
      {
        q: '如果在公司工作机或家用台式机装了 Hiddify 后想把它彻底卸掉重装另一款如 Clash Verge Rev，卸载前忘了关连接开关会直接令我电脑断网吗？',
        a: '如果卸载之前您恰好启用的是 **系统代理（System Proxy）模式** 且没在主界面提前拨回关闭按钮就强行杀进程删文件，任何代理端同样会在 Windows/macOS 网络控制面板留存着失效的 `127.0.0.1` 代理地址钩子导致系统全部浏览器短暂断网！好在急救仅仅两步：如果已经卸载删完了软件，Windows 去「系统设置 → 网络与 Internet → 代理」手动关闭「使用代理服务器」（macOS 去「系统设置 → 网络 → Wi-Fi 详细信息 → 代理」把勾取消）瞬间恢复畅通！',
      },
    ],
    related: [
      { title: 'Karing 开源多订阅整合工具手册', href: '/clients/karing/', tag: '强力互补' },
      { title: 'sing-box 底座通用核心完全科普', href: '/clients/sing-box/', tag: '底层内核' },
      { title: 'iOS 免费合规及付费工具全对比', href: '/clients/ios/', tag: 'iOS端' },
      { title: '节点连接超时全维度定位攻略', href: '/troubleshooting/connection-timeout/', tag: '超时排障' },
    ],
  },
];
