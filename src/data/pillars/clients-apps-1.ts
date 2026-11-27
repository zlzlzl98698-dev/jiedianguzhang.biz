import type { PillarTopicDoc } from './types';

export const CLIENT_APP_TOPICS_1: PillarTopicDoc[] = [
  {
    pillar: 'clients',
    slug: 'clash-verge-rev',
    title: 'Clash Verge Rev 下载、官方安全核验、服务模式 TUN 配置与常见报错指南',
    h1: 'Clash Verge Rev（CVR）完整技术档案与实战指南：Tauri 架构、Mihomo 核心、TUN 服务与脚本覆写',
    description:
      '全面梳理桌面端首选开源客户端 Clash Verge Rev（基于 Mihomo 内核）：涵盖唯一官方 GitHub Releases 核验、Windows/macOS/Linux 芯片选包、7897 端口冲突排查与订阅覆写脚本写法。',
    primaryKeyword: 'Clash Verge Rev',
    answer:
      '**Clash Verge Rev（简称 CVR）** 是目前 Windows、macOS 与 Linux 三大桌面端活跃度最高、综合体验最稳健的开源 **Mihomo（原 Clash.Meta）** 图形客户端。它采用 Rust + Tauri 原生 WebView 架构取代笨重的老式 Electron 壳，平时内存占用仅几十 MB，完整支持 VLESS-Reality、Hysteria 2、TUIC、Trojan 等现代主流协议；内置直观的 **服务模式（Service Mode）** 一键提权开启 TUN 虚拟网卡与强大的全局扩展脚本（Script / Merge）。下载务必死守唯一开源地址 `https://github.com/clash-verge-rev/clash-verge-rev`，严防搜索引擎高仿中文假下载站投毒！',
    conditions: [
      '适用平台：Windows（x64/arm64）、macOS（Apple Silicon M 系选 aarch64，Intel 选 x64）、Linux（DEB/RPM/AppImage）。',
      '与传统“仅专属客户端”机场不兼容：使用前请确认机场在协议库中允许导出标准 Clash/Mihomo YAML 订阅链接。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS Clash Verge Rev 官方档案', 'clash-verge-rev GitHub Releases 规范', 'Mihomo 内核与服务模式权限定位'],
    sections: [
      {
        heading: '一、Clash Verge Rev 核心技术规格、授权透明性与下载校验准则',
        body: [
          '当决定告别早已公开停止维护且存在历史漏洞的原版 Clash for Windows（CFW）时，Clash Verge Rev 是绝大多数桌面对等平滑迁入的第一梯队标准答案。以下是您在安装与升级前必须确认的硬核参数：',
        ],
        table: {
          caption: 'Clash Verge Rev（CVR）官方收录核心技术参数档案表',
          headers: ['核心属性维度', '核实记录细节', '实战避坑要点说明'],
          rows: [
            ['底层核心引擎', 'Mihomo（原 Clash.Meta）v1.18+ / Alpha', '完整支持 Shadowsocks、VMess、VLESS (Reality)、Trojan、Hysteria 2、TUIC 与 WireGuard'],
            ['支持平台与官方源', 'Windows / macOS / Linux（GitHub 免费开源）', '唯一源：`https://github.com/clash-verge-rev/clash-verge-rev`（核对作者名与拼写）'],
            ['配置兼容性', 'Clash YAML / Mihomo YAML + JS 覆写与 Merge 合并', '兼容极强；但不适合仅有闭源独立客户端接入的纯专属品牌（参见 `/brands/clients/`）'],
            ['默认混口/权限要求', '常用默认混合端口 `7897`（可修改）', 'Windows 开 TUN 需安装 Service Mode；macOS 需授权网络权限；Linux 需 `tun` 设备权限'],
            ['桌面安全核心警示', '严禁通过中文广告站下载所谓“绿色中文官网包”', '搜索竞价页常现二次打包木马，务必直认 GitHub Releases 核验压缩包完整性'],
          ],
        },
        subheadings: [
          {
            title: '1. 各系统与 CPU 架构精准下载选包对照（别把 macOS ARM 和 Intel 下反！）',
            body: [
              '点开官方 GitHub Releases 页面下的 Assets 展开长列表时，很多人面对十几个包不知所措。请直接按自己的主板芯片挑对应文件名：',
              '**Windows 台式/轻薄本**：几乎全部普通 Intel/AMD 处理器下载 `Clash.Verge_x.x.x_x64-setup.exe`（推荐直接走安装向导，如需免安装绿色迁移则拿对应 `x64_portable.zip`）；只有使用高通骁龙芯片的 Windows on ARM 笔记本才选择 `arm64`。',
              '**macOS 苹果电脑**：M1 / M2 / M3 / M4 全系列苹果自研芯片务必严挑 **`aarch64.dmg`（或 `arm64`）** 原生构建（零 Rosetta 转译损耗、极省电静谧）；唯有老旧 Intel MacBook 才选择 `x64.dmg`。安装首次双击如遭 Gatekeeper 拦阻报未验证开发者或已损坏提示，绝不意味文件损坏，前往「系统设置 → 隐私与安全性」核查点开“仍要打开”即可。',
              '**Linux 桌面端**：Debian / Ubuntu 优先下 `.deb`（执行 `sudo apt install ./Clash*.deb`）；Fedora/RHEL 选 `.rpm`；跨发行通用选 `.AppImage`（注意先执行 `chmod +x` 并在 Ubuntu 24.04+ 确保补装 `libfuse2t64`）。',
            ],
          },
          {
            title: '2. 应对 Windows Defender 误报删掉 `clash-verge-service` / `mihomo.exe` 的安全处理',
            body: [
              '因为免费开源团队没有采购天价商业 EV 代码签名证书，部分 Windows Defender 在启发式扫描下偶尔会隔离核心可执行程序导致报内核启动失败。只要 100% 确定文件来源确属上述官方 GitHub 仓库且与 Release 公布的校验和吻合，正确的解法是进「Windows 安全中心 → 保护历史记录」还原被隔离文件，并在排除项中**仅添加该软件这一个独立英文安装目录（如 `D:\Apps\ClashVerge\`）**。绝不可为图方便关掉整个系统防病毒或把系统下载文件夹设为全白名单！',
            ],
          },
        ],
      },
      {
        heading: '二、服务模式（Service Mode）安装、系统代理 vs TUN 模式与高级覆写配置',
        body: [
          '装完软件并顺畅导入机场标准订阅链接（在「订阅」页填入链接点导入，如拉取报 `403` 可编辑该条目更换 User-Agent 头重试）以后，决定软件用起来稳不稳的关键全落在下面三个常用选项上：',
        ],
        orderedSteps: [
          '区分「系统代理（System Proxy）」与「TUN 模式（虚拟网卡）」日常开关分工：平时仅用 Chrome/Edge 查网页看 YouTube，只开 **`系统代理`** 足够轻量安全、不弹窗不改网卡路由；一旦跑命令行 `git clone` / `npm` / `pip` / Docker / Claude Code CLI 或游戏需要全系统穿透，必须开启 **`TUN 模式`**。',
          '无弹窗优雅授权启动 TUN 关键：不要去右键修改 CVR 主程序属性强制“开机以管理员运行”（那会导致 Windows UAC 拦掉静默开机自启）！正确方式是在 CVR 「设置（Settings）」左侧找到 **服务模式（Service Mode）→ 点击安装图标（Shield/小盾牌）** 授权一次，往后服务模式亮起绿色标识后即可正常用户态免密码丝滑一键起停 TUN 网卡！',
          '使用「全局扩展脚本（Global Script）」给高敏 AI 服务精准锁稳节点：如果觉得订阅原配置里把所有外网全部自动测速（`url-test`）跳着连容易引发 Claude/ChatGPT 账号风控或流媒体乱换区，在 CVR「订阅」页面全局扩展脚本贴入 JavaScript 小片段，可将指定 `openai`、`anthropic`、`google-gemini` 自动划进手动选择的固定单节点组，即使机场下次更新订阅覆盖全节点也不会洗掉你的锁线规则！',
        ],
      },
      {
        heading: '三、Clash Verge Rev 最高频三大故障与版本升级无损保命流',
        body: [
          '从一线社群与站内排障工单统计来看，围绕 Clash Verge Rev 出现最高频的三个实战故障与标准化救治动作十分清晰：',
        ],
        bullets: [
          '故障一：**「服务模式未安装或核心启动失败导致 TUN 开关灰色 / 点不动」** → 排查杀软是否隔离了内核二进制文件（`verge-mihomo.exe`）；在设置页先卸载再重装服务模式；或者彻底右键退出 CVR 并重新以「管理员身份」打开运行一次安装服务模式恢复。',
          '故障二：**「本地端口 `7897` 被占用（Port conflict）致使软件打开全部无流或打红叉」** → CVR 新版本默认混合端口改用 `7897`（不同于老一代 CFW 的 `7890`）。若打开软件报错端口冲突，Windows 执行 `netstat -ano | findstr 7897` 查看哪款未退出干净的残留内核占用；同时提醒如之前在终端/Git/Telegram 写死配置了 `7890`，要么改成跟随 `7897`，要么直接在 CVR 设置改回 `7890`。',
          '故障三：**「订阅更新报 `TLS handshake timeout` 或 `403 Forbidden`」** → 首先确保在机场遇到本地宽带封锁订阅域名时，右键该订阅条目开启 **`通过代理更新（Use Proxy）`**（前提是当前有至少一条旧节点仍连得通）；遇到五秒盾或 UA 过滤时试换 User-Agent 为 `clash-verge` 或 `ClashMeta` 重试。',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'mihomo',
      heading: '四、同 Mihomo 生态跨平台开源客户端家族技术对照',
      subtitle: '实时提取 ALL_CLIENTS 中基于同一 Mihomo（Clash.Meta）规则引擎家族的跨系统工具矩阵，方便实现桌面到移动无缝接力。',
    },
    pitfalls: [
      {
        myth: '“懒得连外网折腾去 GitHub，直接在百度搜‘Clash Verge 官网最新免费版下载’，点开排行最顶上带‘官方高速安全下载’汉字的网页就能安”',
        reality: '全网资产失窃头号祸源！大量伪冒中文钓鱼站把真实干净安装包重新打包注入窃取浏览器密码库、Telegram 会话目录与加密货币助记词木马后上线竞价推广！记住：**Clash Verge Rev 从未设立过独立面向中国大陆商业 SEO 推广下载页**，唯一可靠下载渠道只认准开源仓库 `github.com/clash-verge-rev/clash-verge-rev`（核对作者名一字不差！）。',
      },
      {
        myth: '“电脑装完 Clash Verge Rev，不需要管老掉牙的原版 Clash for Windows 删不删，两个凑合留着双保险”',
        reality: '若老旧原版 CFW 曾安装过后台 Service 服务且遗留开着自动系统代理钩子或占用 7890 端口，极易与新端在后台发生静默打架抢端口或退出时互相覆盖代理开关致使一退全机断网！迁移安装新版本前务必走完「旧软件关闭服务模式＋取消系统代理＋控制面板干净卸载」全部步骤。',
      },
      {
        myth: '“遇到大版本升级（如 Mihomo v1.18 跨新迭代）直接闭眼覆盖，出错也没关系”',
        reality: '虽然大部分情况平滑过关，但偶尔内核大版本升级会清理废弃老式 YAML 字段，极少数机场下发历史遗留老字段或您写的复杂第三方覆写 Script 可能触发配置语法检查红字失败！升级前顺手在设置里「导出配置备份 / Profiles 目录复制一份」只要 3 秒钟，一旦报错一键切回无损救命。',
      },
    ],
    checklist: {
      title: '部署与长稳运行 Clash Verge Rev 的六项核查动作',
      items: [
        '安装包 100% 核对源于官方仓库 `clash-verge-rev/clash-verge-rev` Releases，芯片后缀严格与当前 PC/Mac 一致。',
        '若启用 Defender 安全中心放行，仅针对单一核实完毕的程序安装文件夹添排除项。',
        '日常仅看网页浏览开「系统代理」即可；需要跑终端、容器与编程 IDE 穿透时通过安装好 Service Mode 再开启「TUN 模式」。',
        '清理删除旧原版 CFW 服务残余，停用多余 Chrome `SwitchyOmega` 等抢端口老插件。',
        '通过「全局扩展脚本 / 覆写」针对高敏感 AI（OpenAI/Claude/Gemini）建立手动定死固定单节点的分流防护，不直接开全自动瞎跳。',
        '任何外贴报错日志文件送社群提问排障前，先通过 `/tools/log-sanitizer/` 把个人节点与 Token 地址清洗干净再发。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'CVR 专题联动排障、桌面指南与可支持品牌目录',
        items: [
          { title: 'Clash Verge 专门排错与服务模式指南', href: '/troubleshooting/clash-verge/', badge: 'L3专解', note: '专攻内核失踪、服务模式红色报警、覆盖失效及端口冲突修复' },
          { title: 'TUN 模式失效与 Wintun 驱动修复', href: '/troubleshooting/tun-mode-failed/', badge: 'TUN排障', note: '当开启虚拟网卡模式后所有外网反倒彻底打不开或显示权限不足必看' },
          { title: 'Clash 配置文件与 YAML 规则教学', href: '/guides/clash-config/', badge: 'YAML教程', note: '学看懂 `proxies / proxy-groups / rules` 与自己添加覆写脚本细节' },
          { title: '支持 Clash Verge 标准订阅机场筛选库', href: '/brands/clients/', badge: '品牌兼容', note: '核查站内 32 家品牌中谁允许标准订阅导出、避开仅专属端品牌' },
        ],
        plannedL3: ['手把手写三段 JS 全局扩展脚本（Global Script）：自动给 AI/流媒体切固定节点与屏蔽广告干扰', 'macOS 与 Windows 跨机无缝导出迁移全部 CVR Profiles 与局部扩展文件实操'],
      },
    ],
    faq: [
      {
        q: '为什么我的 Clash Verge Rev 左下角写着 `Service Mode` 安装了，一打开 TUN 开关整台电脑连国内淘宝也全部瞬间转圈断网？',
        a: '极高概率发生在以下两个原因同时或之一触发：**1）您本地的 DNS 策略或核心与当前物理宽带运营商网卡发生回环撞车**——先打开侧边栏配置核对关闭多冗余 DoH 抢占，确认配置文件里的 `dns.fake-ip-filter` 是否包含正常国内基础验证域名与本地局域网域；**2）可能是旧电脑内残存另一款网游加速软件、企业安全网关或旧版遗留驱动与 Wintun 接口互相打架**。建议先去系统设置「服务」列表排查停用无关虚拟网卡驱动，或临时先退回标准「系统代理（System Proxy）」维持顺畅上网并按 `/troubleshooting/tun-mode-failed/` 逐项检验解决。',
      },
      {
        q: '我在 Clash Verge Rev 添加了几家不同机场的订阅配置，但想在一套配置里同时把两个机场节点合在一起做“主用＋备用防失联自动切换”能做到吗？',
        a: '完全可以！Clash Verge Rev 不仅可以直接并存保存几十个独立订阅卡片随时鼠标一点秒换，更可以通过自带「Merge / Script（合并覆写）」文件里的 `proxy-providers` 功能把机场 A 订阅网址和机场 B 备用订阅网址同时拉取汇总进同一组 `fallback` 策略组里（注意：合并不同机场配置前不要去网上乱用不明站点在线转订阅，直接利用 CVR 本地自带的 Mihomo 配置融合机制最安全，保证您的私密订阅地址半个字符都不会漏出去！）。',
      },
      {
        q: '为什么有些机场给的订阅网址导进 Clash Verge Rev 后全是一堆空白节点、甚至报错说 `Parse YAML error` 或不支持某字段？',
        a: '核查三件事就能瞬间查明：① 看看是不是机场后台提供的连接实际上是给 **v2rayN** 用的原生 Base64 文本（Mihomo 内核部分版本能识别但旧机场或畸形格式偶尔会解析异常，回到机场面板专门寻找点击 **「复制 Clash 订阅地址」** 专用按钮再重新导！）；② 看看订阅地址是不是被本地宽带或者 Cloudflare 五秒盾拦截直接返回了一段 HTTP 403/404 报错网页 HTML（CVR 把 HTML 当成 YAML 解析当然报错！参考 `/troubleshooting/subscription-failed/`）；③ 核对是否买成「仅专属软件（proprietary-only）」品牌不支持导出外部文件。',
      },
      {
        q: '在 Clash Verge Rev 里面测延迟（点一下闪电小图标或者节点列表右侧毫秒数字），显示 `timeout` 跟在网页真打不开是一回事吗？',
        a: '要注意区分两个小概念：在 CVR 默认设置下的延迟测试实质调用的是 `URL-Test`（发送一次真实加密请求去连测试链接如 `gstatic.com/generate_204`，比老式假 `TCP Ping` 靠谱得多！）。如果节点右边全盘变成红字 `timeout`，首先排除一下自己是不是本地系统时间误差超过 90 秒、内核防火墙没放行，或者是刚刚更新完订阅节点还在初始化；如果只有一两个编号变红 timeout 而旁边的节点显示绿字 `80ms–160ms`，那就说明仅仅是那两台落地服务器处于维护停机中，直接点选绿数字的稳定节点即可。',
      },
      {
        q: '每次关闭 Windows 电脑前如果不先点退出 Clash Verge Rev 就直接点“关机/强制重启”，下次开机后会造成彻底断网吗？',
        a: '如果您之前开启了「系统代理（System Proxy）」且在程序里没有做好优雅关闭通知让系统来得及注销注册表代理指针，某些电脑强行断电重启后打开浏览器有可能会暂时弹出 `ERR_PROXY_CONNECTION_FAILED`！遇到这种状况极其容易恢复：只需把 Clash Verge Rev 重新打开正常运行起来（一秒恢复上网）、或者进 Windows 设置「网络和 Internet → 代理」把“使用代理服务器”关掉即可秒修！平时养成正常关闭习惯或在常规开发环境选用基于自动清除机制的 TUN/安全退出最省心。',
      },
      {
        q: '用桌面端 Clash Verge Rev 给浏览器开了系统代理后，为什么国内企业微信文件传输助手发图还是有些微卡，或者个别特定游戏/公司软件打不开？如何做精确单进程豁免直连？',
        a: '遇到个别独立程序走偏了规则时，Clash Verge Rev 与底层 Mihomo 核心最优雅的精准手术刀工具就是 **`PROCESS-NAME`（精确按操作系统进程名字分流）规则**！您只需点开左侧栏的「连接（Connections）」监控框，把刚才发卡顿那个国内软件窗口稍微刷一下动作，在连接表里一眼就能抓出它的准确后台可执行进程名（例如 `WeChat.exe`、`DingTalk.exe` 或某个内网专有工具 `erp-client.exe`）；紧接着通过 Clash Verge Rev 的全局/单配置 JS 覆写（Script）或者合并规则顶部插入一行 **`PROCESS-NAME,erp-client.exe,DIRECT`**（注意一定要使用规则序列顶部覆盖 `unshift` 优先匹配！），此后该特定程序发出的一切网络数据包 100% 原生本地直连秒飞，完全彻底摆脱干扰！',
      },
      {
        q: '在 GitHub 下载 Clash Verge Rev 桌面安装包的时候，同个页面底下经常提供什么 `portable.zip` 便携版跟 `setup.exe` 安装版，普通日常家用推荐装哪个？',
        a: '绝大部分**只有自己使用的独享个人 Windows 台式机与笔记本电脑，强烈推荐直接选择官方的 `setup.exe` 安装版**，并且把安装目标目录指向干净好找、不带任何中文字符和奇怪空格的固定英文路径（例如 `D:\Tools\ClashVerge\`）；原因在于标准安装版能极其无缝地注册关联系统快捷方式、开机自动启动项以及配套的服务模式路径注册，省去把压缩包扔在桌面或下载栏里哪天不小心手滑误删的麻烦！只有需要在多台临时公用机插上个人加密 U 盘随身带着走（用完即拔不留安装记录）或者极度喜欢极简多版本号同时冷存储对比测试的老极客，才选用解压即走的 `portable.zip` 免安装便携压缩包。',
      },
      {
        q: 'Clash Verge Rev 的「设置 → Clash 内核设置」里有一行叫 `TUN Stack`（提供 System / gVisor / Mixed 三种模式切换），开 TUN 后偶尔碰到特定游戏卡死或电脑 CPU 升高该调哪一项？',
        a: '这是一个非常宝贵的底层内核性能与兼容性微调杠杆：**① `gVisor` 模式**：全用户态模拟实现网络协议栈，特点是与操作系统宿主机内核防火墙冲突的概率最小极稳健，但在极高并发极限跑几百兆千兆大文件下载时 CPU 算力消耗会略微比直接系统转发多占几个百分点；**② `System` 模式**：原生依靠宿主机系统网络协议栈转发，大流量极限跑分最猛最低 CPU 占，但偶尔在遭遇异常装有严格安全监控防护工具或者特别复杂的老版本驱动机时容易触发卡死兼容性异常；**③ `Mixed` 混合模式（当前 Mihomo 最常推荐默认）**：TCP 流直接用速度狂飙不累 CPU 的 `System`，而容易引发死锁冲突和分包重组的 UDP 流转走极其老实安稳的 `gVisor`！所以一旦开了 TUN 发现看视频卡或游戏丢包断连，来这里在 `Mixed` 与 `gVisor` 间切两下测试对比常有立竿见影的奇效！',
      },
    ],
    related: [
      { title: 'Clash Verge 专项故障排查指南', href: '/troubleshooting/clash-verge/', tag: '专属排障' },
      { title: 'TUN 虚拟网卡开启失效修理手册', href: '/troubleshooting/tun-mode-failed/', tag: 'TUN排障' },
      { title: 'Clash YAML 配置结构与覆写逻辑', href: '/guides/clash-config/', tag: '配置教程' },
      { title: 'Windows 客户端完整比对大全', href: '/clients/windows/', tag: 'Win汇总' },
    ],
  },
  {
    pillar: 'clients',
    slug: 'clash-meta',
    title: 'Clash Meta / Clash Meta for Android 下载配置、防杀后台保活与协议指南',
    h1: 'Clash Meta for Android（CMFA）全面指南：安卓规则代理、后台省电调优与向新生态迁移要点',
    description:
      '详尽解析基于 Mihomo 内核的安卓经典开源客户端 Clash Meta for Android（CMFA）：Covers MetaCubeX 官方 GitHub 获取、Private DNS 冲突解除、后台保活与升级对照。',
    primaryKeyword: 'Clash Meta',
    answer:
      '**Clash Meta for Android（常称 CMFA）** 是基于前沿 **Mihomo（Clash.Meta）** 引擎打造的经典开源 Android 客户端，是安卓生态正式接棒并全面淘汰停更老版 Clash for Android（CFA）的主力工具之一。它原生支持 VLESS-Reality、Hysteria 2、TUIC 等现代抗屏蔽节点与完备 Clash YAML 策略组，开源源地址位于 **`https://github.com/MetaCubeX/ClashMetaForAndroid`**（完全免费无广告，切勿从野鸡中文下载站下载改版）。安卓使用核心成功关键在于做好 **「VpnService 授权 ＋ 电池优化无限制加锁防杀后台 ＋ 关闭系统冲突 Private DNS ＋ 开启分应用黑名单跳过微信/网银」**。',
    conditions: [
      '仅适用 Android 平台（桌面端基于同一 Mihomo 引擎的是 Clash Verge Rev / FlClash / Mihomo Party 等，勿混淆下载）。',
      '部分新购入国内定制系统开启的“高危/纯净拦截警示”因未在国内商店上架备案引发，核实源自官方 GitHub Releases 可放心授权放行。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS Clash Meta 官方数据档', 'MetaCubeX/ClashMetaForAndroid Release 指南', 'Android 定制系统保活实践'],
    sections: [
      {
        heading: '一、Clash Meta for Android 核心特性与防山寨核验明细',
        body: [
          '当你在安卓机上习惯使用类似电脑端 Clash 的策略组切换界面并希望支持机场下发的最新 Hysteria 2、VLESS-Reality 协议时，基于 MetaCubeX 官方体系的 Clash Meta for Android 是极为扎实的开源标杆：',
        ],
        table: {
          caption: 'Clash Meta for Android（CMFA）档案核定核心参数清单',
          headers: ['关键技术维度', '核实规格内容', '使用及防坑注意要点'],
          rows: [
            ['驱动核心架构', 'Mihomo (原 Clash.Meta) 内核', '全面支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC'],
            ['软件授权与唯一源', '完全免费开源（GPL/开源许可）', '官方仓库：`https://github.com/MetaCubeX/ClashMetaForAndroid`'],
            ['适用安装硬件架构', 'Android arm64-v8a / universal APK', '近 7 年内主流手机全部挑 `arm64-v8a`，极老古董机或盒选 `universal`'],
            ['配置兼容性', '标准 Clash / Mihomo YAML 订阅链接', '不支持纯底座仅面向自家 App 登录的专属机场；部分旧 CFA 废弃字段需覆写'],
            ['常见最大断流祸端', '系统省电冻结 + 系统“私人 DNS”抢占劫持', '必须放行电池「无限制」、在多任务列表上锁、并将手机系统私人 DNS 暂设为关闭'],
          ],
        },
        subheadings: [
          {
            title: '1. 区分原版停更的 `Clash for Android (CFA)` 与新版 `Clash Meta (CMFA)` / `FlClash`',
            body: [
              '很多老用户手机桌面至今留着几年前的蓝猫图标 `Clash for Android`（原版 Kr328 项目已在 2023 年随大生态宣布归档删库停更！）。继续死抱着停更旧版有两个立竿见影的致命痛点：第一，机场新上线采用 **`VLESS-Reality`、`Hysteria 2` 或 `AnyTLS`** 的优质高速节点，老版压根解析不出来，一导入报错空白甚至跳过；第二，网上搜索“Clash 安卓最新版”冒出无数冒牌钓鱼 APK 均靠捆绑老图标引诱安装盗号！迁移到官方 **`Clash Meta for Android`**（或者更新锐美观跨平台替代品 **`FlClash`** / **`Clash Mi`**）是一劳永逸的正确选择。',
            ],
          },
          {
            title: '2. 新手第一次在 CMFA 导入订阅后必须做的两处神级设置',
            body: [
              '打开 CMFA 填好配置文件成功下载点亮启动后，千万别急着关页面！多花一分钟做好下面两项，您的续航和微信支付顺滑度立刻翻倍：**① 进设置 → 覆写/Meta 配置 → 检查“访问控制（Access Control）”**：选定 **「仅允许已选择的应用绕过（黑名单/绕行模式）」**，把微信、支付宝、QQ、高德地图、淘宝抖音和各大银行统统勾选进去！国内 App 完全脱离 VPN 虚拟通道瞬间不卡也不耗电；**② 在「设置 → 网络」里核实关闭冗余未受支持的 IPv6 解析**，大幅降低无线切换转圈死锁几率。',
            ],
          },
        ],
      },
      {
        heading: '二、四大常见安卓定制系统保活设定（解决熄屏十分钟自动断流核心症结）',
        body: [
          'Android 系统为追求极限续航，默认把任何长时间停留在后台保持大量长连接套接字（Socket）的软件视作“高耗电后台僵尸”，只要您把手机锁屏放进兜里超过 10 分钟，小米澎湃 OS、OPPO ColorOS、vivo OriginOS 和华为/荣耀便极易直接强杀 CMFA 导致外部消息断断续续彻底哑火。按照以下顺序一次性设置完成即可永久免疫：',
        ],
        orderedSteps: [
          '打开手机「系统设置 → 应用管理 → Clash Meta for Android → 耗电/电池管理」：将「智能优化」手动修改为 **“无限制 / 允许完全后台行为 / 不优化”**。',
          '在同一页应用权限配置下打开 **“允许自启动”** 及 **“允许关联启动”**；针对华为/荣耀系统则进入「手机管家 → 应用启动管理」将自动管理关闭并在弹出三开关中全部打勾放开运行。',
          '从屏幕底部上滑悬停进入「多任务卡片视图」，找到 CMFA 窗口卡片轻轻下拉或点右上角卡片菜单 **加挂“小锁头”固定图标**，确保日后点击桌面“一键清理垃圾释放内存”时自动绕开保护它不被清除。',
          '如打开后遇到有延迟绿数字但浏览器打不开任何外网网页：请立即前往手机系统「设置 → 网络和互联网 / 连接与共享 → 私人 DNS（Private DNS）」，将系统自带的第三方 DNS 地址暂切回 **`关闭（Off）`**，让 CMFA 内核自己接管加密 DNS 避免两边互相拦截抢端口！',
        ],
      },
      {
        heading: '三、由老旧 CFA 向 Clash Meta / FlClash 升级迁移常见踩坑解救',
        body: [
          '当旧机场配置导进新版 Clash Meta 内核报错失败或者突然失去效用时，多半出于下面三个经典兼容卡点：',
        ],
        bullets: [
          '废弃老格式校验更加严格：早期几年前的老手写 YAML 配置里某些不严谨的重复键名（Duplicate Keys）、错误缩进或老式无校验 `dns.fallback` 字段在新一代 Mihomo 内核中会被严谨拦截报 Syntax Error，联系服务商获取最新适配 Clash.Meta 的专属模板链接重新拉取一遍即可秒过。',
          '如果 CMFA 报错弹窗提示找不到某条内置核心资源文件：由于移动网络环境下初次启动有时无法直连拉取海外 GitHub 上的最新 GeoIP / GeoSite 基础数据库（导致规则加载空缺），可预先点进插件配置页选择使用带有 CDN 国内可直通镜像节点补充一次 GeoData 文件再点击启动。',
          '喜欢更高视觉流畅度或同样在 Windows 用着 FlClash 习惯的安卓玩家：Clash Meta 配置文件和 **`FlClash`**、**`Clash Mi`** 100% 互通共用 Mihomo 格式，切换极其丝滑无需重复折腾订阅格式转换。',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'Android',
      heading: '四、Android 平台同生态合规开源客户端横向对照表',
      subtitle: '实时比对与 Clash Meta for Android 竞争和互补的所有经过核实洁净 Android 客户端（包括 v2rayNG / FlClash / Karing / Hiddify 等）。',
    },
    pitfalls: [
      {
        myth: '“搜出来的‘Clash 安卓完美汉化破解加速无广告版’装上去功能更多节点更多还不用买机场”',
        reality: '极度高危的钓鱼流氓木马重灾区！正牌 `Clash Meta for Android` 原生自带完整简体中文且 100% 免费完全无广告，从来不需要任何人再去专门搞“汉化版 / 破解去广告版”！凡是打着破解免广告名号打包进中文应用汇的 APK 安装包，几乎都在反编译中顺手混入了窃取通讯录短信、偷窥剪贴板或静默在后台强开商业流氓矿机的恶意代码！务必唯一只从 MetaCubeX 官方 GitHub 获取！',
      },
      {
        myth: '“把小米/荣耀安卓手机里 CMFA 和机场自带另一个一键专属端同时设在后台，断了这一个另一个立马自动接上来”',
        reality: 'Android 系统设计底层同一毫秒绝对仅容许唯独 1 个应用程序持有虚拟接口 `VpnService` 激活授权！任何软件 B 抢行发连接指令的一瞬间，系统内核直接一脚踢断原本开着的 CMFA 通道！同一时刻手机只能开启运行一款软件，卸载不再使用的其他多余加速程序可清除 90% 的无端闪断。',
      },
    ],
    checklist: {
      title: 'Clash Meta for Android 安装部署与稳连防掉线五步检查表',
      items: [
        '核实安装包100% 下载自开源官方源 `MetaCubeX/ClashMetaForAndroid`，根据现代机型精准选择 `arm64-v8a`。',
        '完成手机设置四联保活：电池优化关无限制 ＋ 允许后台自启 ＋ 多任务窗口卡片加锁 ＋ 关停抢权的旧版加速器。',
        '在 CMFA 设置内配全「分应用代理黑名单」，把国产生活及金融类软件强制跳过代理走物理宽带直连。',
        '遇“延迟测试正常绿灯，但浏览器全部网站白屏转圈无响应”，先关系统自带「私人 DNS（Private DNS）」再校验测试。',
        '若您更偏爱极其现代极简的 Flutter 界面或与桌面对齐相同外观体验，亦可在同一 Mihomo 规则标准下比选 `FlClash`。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'Android 全系开源工具比选、安卓系统排障与兼容性指南',
        items: [
          { title: 'Android 全系统客户端选型总对比', href: '/clients/android/', badge: '安卓大全', note: '把 CMFA 与 FlClash、v2rayNG、Hiddify、Karing 放在一起比性能与耗时' },
          { title: 'Android 系统断流、灰开关与私人 DNS 排障', href: '/troubleshooting/android-network/', badge: '专项排障', note: '专攻国产品牌手机熄屏即断网、VPN 接口打架与热点分享故障' },
          { title: 'DNS 解析报错与 Fake-IP 冲突治理', href: '/troubleshooting/dns-error/', badge: 'DNS排障', note: '解决移动网络切换或者手机私人 DNS 引发的域名无法解析难题' },
          { title: '订阅无法更新（403/空内容）统一排错', href: '/troubleshooting/subscription-failed/', badge: '订阅排障', note: '在手机端点击更新配置文件弹出红色失败弹窗时的标准排除流' },
        ],
        plannedL3: ['CMFA 内核老旧 CFA 废弃配置字段通过覆写一键自动修复模板案例', '安卓双开应用与工作资料空间无法继承 CMFA 流量分流解决方法'],
      },
    ],
    faq: [
      {
        q: 'Clash Meta for Android 跟新出来的 FlClash、Clash Mi 都是用同一颗 Mihomo 心脏，普通用户在手机上该留哪一个最舒心？',
        a: '三者本质安全透明度和核心协议解析率（支持 Reality/Hysteria 2 等）几乎处于同一条顶配水平线上：如果您平时经常折腾局部自定义覆写（Override）、习惯原生原教旨的“配置 → 策略组 → 代理”经典竖向清单视图，**CMFA** 经受了多年校验稳如老狗；如果您喜欢跨电脑和安卓两头界面保持一模一样现代卡片美学、视觉排布更加流畅精简，**FlClash** 或 **Clash Mi** 交互体验明显更现代养眼。按操作习惯任选一款唯一官方版长期固定即可，不必手机里堆一大堆！',
      },
      {
        q: '小米或华为手机每次用完手机侧清零清理一键加速或者深夜锁屏待机，早上起来看 CMFA 右上角小钥匙还在，但实测就是完全打不开海外网怎么处理？',
        a: '这是典型的**「虚假 VPN 锁标驻留（系统冻结核心协程但未及时释放接口通知栏图标）」**！当国产手机厂商开启过深「夜间极速省电模式 / 深度休眠控制」在夜间强行冻结进程 CPU 调度时间片时，网络转发内核陷入假死挂起状态导致新请求石沉大海。解决方法：① 把 CMFA 从手机系统内置“夜间省电自动休眠管控清单”彻底放出来设成全天候允许后台运行；② 尽量避免在通知栏无视软件把代理一直强顶着不关，养成真假死时先手点「Stop → Start」重拉起一轮的轻便习惯。',
      },
      {
        q: '安卓手机用 CMFA 挂载了一家提供 50 个节点的订阅，日常手机外出走动时用「自动选择（URL-Test）」好，还是自己手挑一台固定的好？',
        a: '视应用场景切分！如果您只是日常在刷 YouTube 视频、看推特热点和新闻文章，开自动优选能保您在信号变差时无感跳过故障单点十分爽快；**但如果您手机上长期登录使用着重度敏感的 ChatGPT、Claude 或严格风控电商海外账户，绝对不要用全节点自动测速跳 IP**——在客户端单独进入策略面板给 AI 组手动锁定某一台稳定的美国或日本低抖动单节点（或利用配置里本身切好的专门静态固定组），防因跳国家惹来无妄封号。',
      },
      {
        q: '我在电脑桌面使用老版 CFW 或 Clash Verge Rev，把电脑导出修改好的配置文件 YAML 传进手机 CMFA 能直接读懂正常启动吗？',
        a: '绝大部分基础分流规则、节点列表和 `Proxy Groups` 均能够 100% 平滑直接通用读取！但请顺手排查里面两处跨端差异：① 如果电脑端文件在 `external-controller` / `external-ui` 强绑定写死了某些电脑版特有的绝对路径（如 `C:\...`）或者专门为了配合 PC 写的进程名称规则（`PROCESS-NAME,WeChat.exe,DIRECT` 在安卓平台不识别 `.exe`，手机端依赖前文提过的“分应用代理黑名单”管控更准），把无效桌面特化路径或奇怪外部路径删掉即可直接流畅拉起使用！',
      },
      {
        q: '为什么在 CMFA 上开启应用使用一段时间以后，手机系统顶部通知栏的流量统计或者后台详情页面有时会把 Clash Meta 显示成“全机全流量第一大耗电和总消费 App”？是不是它在后台偷跑了？',
        a: '这是 **Android 系统统计虚拟网卡流量归属机制引起的常见统计视错觉（Accounting Artifact）**！当 CMFA（及所有同类 v2rayNG / FlClash）通过安卓系统 `VpnService` 接管您手机的网络转发通道后，手机上 Chrome 浏览器看的 4K YouTube 视频、Telegram 收的几百 MB 视频文件乃至一切经由隧道出入的字节和加解密开销，Android 原生系统都会把这些代理通道耗电和消耗的传输网络统计全部统一叠加记在 CMFA 这个充当转发网关的进程头上！实查它有没有做额外坏事最精准的方法是**对照机场网页面板上后台实际已用流量的每日增量＋确认开启分应用黑名单让国内软件彻底绕过它直走本地**，只要分应用做妥当、非外网使用时段没挂多余大下载，本身软件运行极度清白不会多消耗哪怕一字节！',
      },
      {
        q: '安卓机开着 CMFA 同时想开热点分享给车机或者另一台没装翻墙软件的笔记本电脑用，具体可以在 CMFA 里设置吗？',
        a: '在不取得底层设备 Root 权限的普通家用安卓机上，直接连该热点后系统依然默认放行原生本地网关；但如果想借助这台开着 CMFA 的手机给热点里的笔记本或 Switch 借用代理网络，可以在 CMFA 界面 **设置 → 网络 → 开启「允许来自局域网的连接（Allow LAN）」** 并记下混口端口（通常默认 `7890`），随后把您那台连进手机热点的电脑或平板 Wi-Fi 代理设定指向您的手机局域网关（例如热点常见给对端分配的网关 `192.168.43.1` 端口 `7890`）！如果希望一劳永逸免手填代理共享给所有连热点的设备，则只有已获取 Root 授权的安卓机通过配合专门网桥分享工具（如 VPN Hotspot）才可以实现全自动穿透！',
      },
      {
        q: '用了一段时间安卓版的 CMFA 后，遇到订阅界面节点突然多出一大堆或者我想在手机端单独测试只连某几个节点组怎么快捷收藏筛选？',
        a: 'CMFA 的节点及策略分组视图非常适合做日常极速管理：点进主页面的 **「代理（Proxies）」** 页签后，界面上方会按机场配置文件里面写好预设分组名（比如 `🚀 节点选择`、`🤖 AI 专组`、`🎬 流媒体` 等）横排折叠展开。平时点开右上角图标可以选择切换成按延迟高低自动排序（或者点一次闪电执行一次全场批量真实 `URL-Test`），看到您常用的极速稳定标杆地区（例如稳定新加坡 01 或香港 03）直接点亮选定即可；而且点击页面菜单切换到「规则」模式确认分流开启状态后，下回只需在系统下拉通知栏顺手点开关就能直接启动或关闭上次选妥的一整套精准路线！',
      },
      {
        q: '很多极客在 Android 上安装好 Clash Meta for Android 以后发现有些新机场的脚本或本地 DNS 总是微卡，CMFA 里的「覆写（Override）」功能能和桌面 Clash Verge 一样用吗？',
        a: 'CMFA 内置同样贴心地配置了一套标准覆写功能（在「设置 → 覆写」菜单下找到包含 DNS 强制接管开关、嗅探启用 Sniffer、本地局域网 IP 绕过以及部分基础规则前缀重设等现成图形按钮开关）——但要注意的是：**CMFA 移动端并没有像桌面端 Clash Verge Rev 那样塞进完整的 JavaScript 引擎运行随意长脚本！** 它的主要职责是提供轻量直观的一系列通用标准 YAML 安全调节开关（如直接帮您一键修正废弃老旧 DNS 开关、强行关掉可能泄密的 IPv6 路由等）。如果您实在深度依赖极为高阶、跨全系统的自定义 JS 动态改写，推荐优先选用能从服务商服务端直接下发完整规范 YAML 或同步搭配桌面客户端完成预处理规则输出！',
      },
      {
        q: '我在 CMFA 的日志或者抓包连接窗口看到好几个国内常规手机银行及软件图标不断尝试连接或被分进「代理策略」里跳出安全风控警示，该怎样迅速彻底隔离？',
        a: '第一时间用上安卓系统极其强大的 **「黑名单分应用绕过（Bypass Per-App Proxy）」**：断开连接状态 → 打开 CMFA「设置 → 网络 → 访问控制模式（Access Control Mode）」→ 点选 **`仅允许已选择的应用绕过（Bypass Selected / Blacklist Mode）`** → 紧接着点开下方的「访问控制应用列表」，直接利用右上角搜索框把工行、招行、微信、支付宝、云闪付、高德地图以及一切本土金融和工作考勤 App 全部一个个划勾锁进绕过名单！只要进了这个黑名单，哪怕您哪天手误把分流切换成“Global 全局”，这批手机银行与社交支付软件一样老老实实走原生本机网络绝对不穿过半毫米代理隧道！',
      },
      {
        q: '为什么同一把手机、在同一条家里 Wi-Fi 下使用完全相同的机场配置，有时觉得 `CMFA` 刚打开测延迟比以前老旧客户端慢了两秒钟？',
        a: '先看两点极其细微的核心策略升级差异：**1）真连接探测 vs 伪 TCP 握手**：老停更旧端如果默认或者老配置文件跑的假 `TCP Ping`，哪怕到落地服务器根本不通或者正在握手堵车，光摸到中转门口就立即回报了虚假绿秒；而现代 Clash Meta 核心测速真真实实地替您把 TLS 握手打穿到了 `gstatic.com/generate_204`，用那多出的半秒确认百分百货真价实可用！**2）`Sniffer` 域名嗅探与最新标准并发策略初始化时间**：刚开启瞬间会耗费不到 1 秒加载完整 `GeoSite / GeoIP` 本地分流库并建立安全链接池；一旦运行稳妥起来，长期连续吞吐和防掉线稳定性反倒显著领先陈年旧版本！',
      },
    ],
    related: [
      { title: 'Android 客户端推荐总览与比对', href: '/clients/android/', tag: '安卓汇总' },
      { title: 'Android 网络卡顿与杀后台修复', href: '/troubleshooting/android-network/', tag: '安卓排障' },
      { title: 'FlClash 全端一致新锐工具指南', href: '/clients/flclash/', tag: '同核新锐' },
      { title: 'VPN 与手机端省电保活通识', href: '/vpn/mobile/', tag: '保活攻略' },
    ],
  },
  {
    pillar: 'clients',
    slug: 'v2rayn',
    title: 'v2rayN 安装下载、多核心切换指南与 .NET / 防误杀 / TLS 超时排查专篇',
    h1: 'v2rayN 全解析与深度排障指南：Xray / sing-box / Mihomo 三核心调度、跨平台 v7.x 与报错治理',
    description:
      '全面覆盖由 2dust 长期维护的经典开源客户端 v2rayN（已支持 Windows / macOS / Linux）：涵盖单节点分享与 Base64 兼容、.NET 运行时前置条件、Windows Defender 隔离误报解决及时间误差排查。',
    primaryKeyword: 'v2rayN',
    answer:
      '**v2rayN** 是由知名开发者 **2dust** 长期活跃维护的开源跨平台代理工具（自 v7.x 起全面重构跨出 Windows，原生覆盖 macOS 与 Linux）。它最大的架构特色在于**极简高效的多核心动态调用引擎（可在 Xray-core、sing-box 与 Mihomo 之间按节点特性或策略模式切换）**，对 `vless://` / `vmess://` / `ss://` 单节点分享链接与通用 Base64 订阅支持度无与伦比，也是极客测试验证单一节点真伪连通性的得力重器。安装必须认准官方 GitHub 仓库 `https://github.com/2dust/v2rayN`，日常排障核心围绕 **缺少 .NET 运行时打不开、安全软件误隔离 `xray.exe`、以及系统时间偏大导致握手失败**。',
    conditions: [
      'Windows 版开启底层的 TUN 虚拟网卡必须右键以「管理员身份运行」启动主程序以拉起 sing-box 虚拟驱动（纯系统代理不需要管理员权限）。',
      'v2rayN 默认界面偏向单节点表格排查视图，如果您习惯自动高度细粒度分流规则树且从不想看长长的单服务器端口日志，Clash Verge Rev 视觉与策略管理体验会更接近直觉。',
    ],
    dataStatus: 'measured',
    sources: ['ALL_CLIENTS v2rayN 官方数据档案', '2dust/v2rayN v7.x 跨平台说明', 'Xray-core & TLS 校验报错规章'],
    sections: [
      {
        heading: '一、v2rayN 核心架构优势、协议兼容范围与跨平台 v7.x 选包规则',
        body: [
          '哪怕到了 2026 年各种现代 Rust/Flutter 炫酷桌面客户端百花齐放，v2rayN 在众多开发运维工程师和深度排障玩家桌面依然保留着极高的装机率——因为它不仅极其直接干净、而且能够在一个软件内自由切分管理自建单节点（`vless://` / `trojan://`）、通用机场订阅、甚至一键调试核心日志定位故障点：',
        ],
        table: {
          caption: 'v2rayN 核心架构特性、默认支持格式与运行系统门槛对照表',
          headers: ['关键参数项目', '档案核定明细说明', '部署踩坑与日常提醒'],
          rows: [
            ['底层调度引擎', '多核心集成（Xray-core / sing-box / Mihomo 按需切换）', '能同时承接 Xray 极新 VLESS-Reality 特性及 sing-box TUN 虚拟网卡'],
            ['支持全系主流协议', 'VLESS (XTLS/Reality)、VMess、Trojan、SS、Hysteria 2、TUIC、Socks、WireGuard', '现代协议全覆盖；遇到特殊节点只需检查对应 Core 版本保持最新即可'],
            ['配置与订阅兼容', 'Base64 通用订阅、单节点 URL、Clash YAML/JSON（切对应核心）', '极少数仅提供高度封装复杂 Clash 策略组订阅需通过其核心转换选项开启处理'],
            ['官方唯一正版通道', '`https://github.com/2dust/v2rayN`（免费全开源）', 'Windows 用户务必分辨「WithCore 含核心完整压缩包」vs「无核心仅壳包」！'],
            ['运行前提及权限', '需系统具备对应 .NET Desktop Runtime；TUN 需管理员启动', '只勾选「自动配置系统代理」普通非特权工作机一样随手能跑通网页'],
          ],
        },
        subheadings: [
          {
            title: '1. 新手 Windows 下载绝不可选错包：`v2rayN-windows-64-With-Core.zip` vs 无核心版',
            body: [
              '走进 2dust/v2rayN 的 GitHub Releases 页往往一下子看到一堆压缩包！**新手直接闭眼挑文件名带 `With-Core` 且适合你机型架构的那个大压缩包（绝大多数现代 64 位电脑挑 `v2rayN-windows-64-With-Core.zip` 或对应新版 `Desktop-WithCore` 安装包）**！因为不含 Core 的极小壳包里压根没有自带 `xray.exe` 与 `sing-box.exe` 底层核心，自己没提前配好核心装上一点测试马上红字全报错找不到程序！',
            ],
          },
          {
            title: '2. 为什么强烈建议将它保留作电脑上的“黄金第二备用核验工具”？',
            body: [
              '哪怕您日常习惯全天候开着 Clash Verge Rev 负责自动分流，把绿色免安装的 v2rayN 解压放在固定英文文件夹里作常驻备用查验工具价值极大！每当遇到某家服务商新下的通用单链接怎么导进复杂配置端都报莫名异常时，退出当前软件打开 v2rayN 直接粘贴或更新通用 Base64 订阅测一波真连接，它那极其清白直通底层 `Xray-core / sing-box` 窗口里的原始报错行一秒就能帮你切清“到底是服务器参数真的写错了、还是原本规则软件覆写文件写了错字”。',
            ],
          },
        ],
      },
      {
        heading: '二、攻克 v2rayN 运行四大“开箱就报错”拦路虎（从打不开到 0 流量全包修复）',
        body: [
          '根据后台收录档案统计，首次运行或升级 v2rayN 过程中遇到无法正常点亮使用的状况，九成五集中在这四个本地环境障碍，按步骤一次清理完永不再犯：',
        ],
        orderedSteps: [
          '拦路虎 1：**双击 `v2rayN.exe` 闪退或弹窗提示必须先安装 `.NET Desktop Runtime`** → 老版系统未带最新微软运行库所致！不用去来历不明的插件打包网站乱下 DLL！直接遵照弹窗给出的官方提示前往微软官网 `dotnet.microsoft.com` 下载对应架构（x64）的 **.NET Desktop Runtime（通常为 .NET 8.0 / 6.0 桌面运行时，注意是 Desktop 版不是仅控制台 Runtime）** 双击装好重启即秒开！',
          '拦路虎 2：**点击开启后报错 `找不到核心文件 xray.exe` 或 `sing-box.exe 启动失败`** → 这几乎 100% 是两个原因之一：① 下载时下了“不带 Core 的空壳压缩包”里面本身就没有核心；② 被 Windows 安全中心 Defender / 360 / 火绒误判为黑客工具把刚解压出来的 `bin/xray/xray.exe` 顺手直接静默移进了病毒隔离区！核查确认来源确属 `2dust` 官方包后，进安全中心恢复核心文件并把整座 `v2rayN` 固定英文目录加为单文件夹信任区！',
          '拦路虎 3：**全部节点测“真连接延迟”统统提示 `-1 / timeout` 或 TLS 报错，但其实同个节点别人用完全正常** → 检查电脑右下角系统时间和网络时区！因为 VMess/TLS 协议在密码学防重放握手检查时对 UTC 时钟极其苛刻，哪怕电脑时钟快或慢了 **90 秒**，远端服务端会立刻断然拒绝建立加密链路！在「日期和时间」右键猛点一次“立即同步”即破！',
          '拦路虎 4：**老版本往 v7.x 新跨平台大版本升级导致原配置失效或启动打架** → 强烈建议不要直接把 v7 新文件粗暴覆盖混进十年前的 v5 文件夹里！新建一个干净的新版目录，保留老目录里面的 **`guiConfigs`** 配置数据备份参考，用干净的新文件夹运行新版再按需导入备份。',
        ],
      },
      {
        heading: '三、v2rayN 系统代理 vs Tun 模式操作规范与端口说明',
        body: [
          'v2rayN 的默认本地混合端口设定传统上常与其它桌面软件区隔（常见默认本地混合监听端口如 **`10808`** 为 SOCKS / `10809` 为 HTTP，或新版合一默认监听端口显示于界面最底部状态栏！），请养成随时看一眼软件最底行左侧状态栏写明的端口数字的习惯：',
        ],
        bullets: [
          '日常只开网页时，直接把底部「系统代理」拉到 **`自动配置系统代理`**、路由（Routing）设置为标准 **`绕过大陆 (Bypass mainland)`** 即可畅行无阻，既不改虚拟网卡又不用弹 UAC 管理员提权弹窗。',
          '一旦跑编程终端 `git` / `docker` / `curl` 或需要接管不认系统代理的桌面软件，在底部打开 **`启用 Tun（Tun Mode）`**（切记先关闭运行程序，右键以管理员身份打开 v2rayN 再点开关以拉起核心级虚拟接管；不用 TUN 时及时关闭或记住切回「清除系统代理」再退出）。',
          '排查任何不通故障时按下面板日志输出查看框：只要看到红色 `connection refused` 或 `context deadline exceeded` 立刻用站内报错指南对照定位具体断在本地端口还是远程节点！',
        ],
      },
    ],
    liveModule: {
      type: 'client-matrix',
      slice: 'xray',
      heading: '四、以 Xray-core 及多核互通生态为底座的主流开源工具对比清单',
      subtitle: '实时展示与 v2rayN 同样强兼容通用分享链接、Base64 及现代 VLESS-Reality 协议阵营的跨端开源官方工具档案。',
    },
    pitfalls: [
      {
        myth: '“电脑上装了 Clash Verge Rev，觉得再把 v2rayN 一起开着互相配合代理肯定双倍稳固最快”',
        reality: '极其严重的高发断网碰撞误区！当您同时打开两套桌面软件的系统代理或 TUN 开关，后面打开的那一个每次刷新都会把 Windows 注册表里写入的监听指针强行改过去覆盖前面的（甚至两个虚拟网卡路由表互锁抢夺数据包造成整个电脑卡死红叉！）。在电脑上只能同时**仅启动一款运行，不用前先彻底“清除代理＋退出主程序”**！',
      },
      {
        myth: '“在电脑上导入 v2rayN 的单节点分享链接或者通用订阅后，测试真连接居然能通，为什么我只选了「清除系统代理」开着软件不动网页还是打不开国外？”',
        reality: '新手操作中最常见的认知空白！把机场节点导进软件仅仅算把车停进了车库，还必须点亮软件界面底部的总连接入口：**要么选「自动配置系统代理」（把浏览器导进软件），要么开启「Tun 模式」**，否则仅仅亮着节点列表和延迟数值的 v2rayN 就如同一部一直停在原地挂空挡怠速的汽车，浏览器数据完全绕路没传进来！',
      },
    ],
    checklist: {
      title: 'v2rayN 安装部署及排查常用故障的六道核对关卡',
      items: [
        '确认下载渠道百分百源于开源仓库 `github.com/2dust/v2rayN`，Windows 用户首选携带齐全引擎的 `With-Core` 压缩包且存放全英文纯净目录。',
        '若双击未响应先按照提示从微软官方网站装好正版 `.NET Desktop Runtime`；遇到内核莫名消失查验安全软件隔离区后单独放行该工程目录。',
        '打开后先看电脑右下角时区与时间自动同步精准度（杜绝 90 秒以上偏差），随后在测试框选用「真连接延迟（Real Delay）」淘汰假 ping。',
        '养成看底部「路由（Routing）」保持选用 `绕过大陆 (Bypass Mainland)` 及底栏「系统代理 / Tun」按需正确切换的习惯。',
        '确保机场品牌允许通用标准订阅格式输出（参考 `/brands/clients/`，部分仅支持 Clash YAML 节点若直导报错注意切 core 或使用兼容配置）。',
        '若将底部详细排查日志贴去请教求助时，务必通过 `/tools/log-sanitizer/` 脱敏再分享以免泄露真实 UUID 与域名。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'v2rayN 进阶设置、错误定位与对应 OS 平台总引导',
        items: [
          { title: 'v2rayN 全套保姆级使用教程与分流', href: '/guides/v2rayn-guide/', badge: '实战教程', note: '覆盖真连接测试、路由模板导入规则、多核心切换与常用排障示范' },
          { title: '客户端无法启动与 .NET / 杀软报错专解', href: '/troubleshooting/client-wont-start/', badge: '打不开专解', note: '专攻双击没反应、内核 missing 缺失错误以及运行时库缺损修复' },
          { title: 'TLS 握手失败与系统时间偏差专篇', href: '/troubleshooting/tls-handshake-failed/', badge: '握手排障', note: '一秒解决由于时差、防火墙扫码加密流量导致的 TLS 红色超时故障' },
          { title: 'Windows 客户端完整比选阵营（CVR vs v2rayN）', href: '/clients/windows/', badge: '平台汇总', note: '搞懂桌面日常重规则分流与极客单链调测之间该如何挑客户端' },
        ],
        plannedL3: ['手把手教你在 v2rayN v7.x 里无缝同时把 Clash 订阅切给内置 Mihomo 核心调用的图文攻略', 'v2rayN 怎样导入配置自定义高纯净仅走 AI/特定开发工具路由规则规则组'],
      },
    ],
    faq: [
      {
        q: '为什么在机场后台只提供了一个「Clash 订阅链接」，直接复制导进默认配置着 Xray 核心的 v2rayN 里结果报错或者解析不出节点？',
        a: '因为传统默认以 Xray 内核为主的 v2rayN 默认订阅解析最擅长直接识别通俗的 Base64 编码节点单链接文本，遇到高度封装在 `.yaml` 结构且内嵌复杂 `proxy-groups / rules` 甚至携带新版 Clash 专有协议的订阅时，老参数识别容易水土不服！解决法有两条极其便捷：**① 回到机场官网面板寻找有没有写着「通用订阅 / Base64 / V2Ray 订阅」的那一条链接复制再导**；**② 在最新版 v2rayN（v6.4+ / v7.x）导入配置及核心设定中将其内核类型与转换支持开启搭配内置的 Clash/Mihomo 引擎来解析**，或者干脆直接在桌面装更擅长原生消化 Clash YAML 的 `Clash Verge Rev`！',
      },
      {
        q: 'v2rayN 状态栏底部右侧一直显示监听着类似 `10808`、`10809` 端口，这跟很多教程老讲 Clash 默认的 `7890` / `7897` 有啥不一样？配置外部终端要怎么写？',
        a: '功能原理完全一样，仅仅是不同开源软件作者选定用于本地收发转运代理流量的「门牌端口号」不一样而已！v2rayN 经典默认开在 `10808` (本地 SOCKS5 端口) 及 `10809` (HTTP 代理端口)，而现代 v2rayN 混合端口亦支持多协议复用（始终看你软件底部灰条实际印着的数字为准！）。比如你要给终端里的 Git、Python pip 或 Telegram 写端口连接参数，看到软件底栏写着 `HTTP: 10809`，就在那些工具代理框填入 `http://127.0.0.1:10809` 即可畅通；切忌瞎背别人的 `7890` 硬填进使用着 v2rayN 的电脑里导致连不上！',
      },
      {
        q: '每次升级更新完最新版 v2rayN 之后，发现我以前辛苦设置好的节点和订阅怎么突然全都变成空空白白了？还能找回吗？',
        a: '先别慌乱删掉以前文件夹！v2rayN 把所有的用户配置记录、节点清单以及路由偏好设定全部保存在同级目录下的 **`guiConfigs`** 子文件夹里（新版在特定系统目录如配置目录内）。当您去 GitHub 下载了一个新版大压缩包并顺手解压到一个全新隔离桌面位置打开它时，新文件夹里面的 `guiConfigs` 还是刚生成的一片白纸！只需退出新版软件，去老版目录里把 **`guiConfigs` 整个文件夹**复制覆盖粘贴过来（前提是跨越同一个大版本代际范围，或直接打开旧端手动再导回一次订阅链接）即可一秒恢复所有宝贵设置！',
      },
      {
        q: '为什么我把单节点链接复制进去测试真连接全部是漂亮绿色毫秒数，可一打开系统代理刷 GitHub、Google 却反而显示 `connection refused` 彻底打不开网？',
        a: '如果“软件测速绿了、网页却连不上本地代理端口”，十有八九卡在本地端口转发这一寸地盘：① 检查您的浏览器是不是装着陈旧的第三方代理扩展（如 SwitchyOmega）还在傻傻指向早年停用的旧 Clash 端口号 `7890`，而您的 v2rayN 开在 `10809`！卸载或设为直接跟随系统代理即通；② 检查是不是刚刚不小心启动了多开进程或者某个杀毒卫士拦住了 `v2rayN.exe` 监听本地环回网络接口或核心二进制 `xray.exe` 处于崩退死掉状态——右键底部托盘把「重启核心（Restart Core）」或全端关掉以正常途径重拉起一遍即解！',
      },
      {
        q: 'v2rayN 最新出的 v7.x 版本宣称原生支持了 macOS 和 Linux 跨平台运行，MacBook M 系列芯片上该装 `v2rayN` 还是 `Clash Verge Rev`？',
        a: '这完全取决于您手中主要拿什么类型的配置格式！如果您主力拥有大量的单条独立云节点分享链接（比如公司和自己手头上零散的十几个 VLESS-Reality 节点、或者机场主要只下发通用 Base64 节点列表），跨平台 v7 版 `v2rayN` 让您在 Mac/Win/Linux 统一操作界面、支持直出单点多核心验证极具极客顺手感；反过来如果您主要是买国内正规大型老牌或中坚 IEPL 机场、手握带几十行精美规则集分的 Clash YAML 订阅日常省事工作用，基于系统原生渲染框架 Tauri 打造的 `Clash Verge Rev` 明显字体 UI 渲染与服务 mode 增强接管更加丝滑顺目。',
      },
      {
        q: '在 Windows 电脑用 v2rayN 导入几十个单节点分享链接或订阅之后，怎么样只点一个动作就能把其中假死、慢吞吞或者假延迟的节点批量筛选出来做对比？',
        a: 'v2rayN 的表格批量极客筛选体验向来是所有桌面软件最得心应手的强项：您在主界面节点清单上按快捷键 **`Ctrl + A` 全选所有节点 → 鼠标右键菜单点击「测试服务器真连接延迟（Real Delay / Ctrl + R）」**！软件核心会瞬间开启并发协程去通过每一条节点实实在在发起一次端到端 TLS 加密穿透访问 `generate_204` 验证地址；等几秒钟全部结果回表后，**鼠标直接点击表格最顶端的「测试结果（延迟/ms）」这一列表头栏排序**，所有绿色极速畅通的好节点全部齐刷刷排在最顶部，而底下红字 `-1 / timeout` 假节点全被扔到末尾一目了然！',
      },
      {
        q: '我在 v2rayN 软件设置里看见支持设置「允许来自局域网的连接（Allow LAN）」以及配置额外的「第二入站端口 / SOCKS 端口」，这跟普通浏览器插件或本地 Python 开发有什么绝妙联动玩法？',
        a: '极多专业爬虫数据工程师、自动化测试人员与软件研发团队正是重度依赖这一特性！打开允许局域网接入并看准底部默认混合监听端口（比如 `10808` / `10809`）后，同一间办公室无线 Wi-Fi 局域网下的手机平板乃至测试用的虚拟机都可以不用单独自己安装配置整套订阅软件，直接在设备系统 Wi-Fi 手动 HTTP 代理里填入您这台常开机台式机的内网固定 IP 及对应开放端口 `10809` 共享穿透出国！甚至在高级设置启用「多开端口映射（一节点绑定一端口）」功能，能让同一台电脑跑着的 5 个隔离浏览器指纹窗口分别同时映射通过 5 个不同海外国家落地节点各自平行独立干活而不互相串 IP 污染！',
      },
    ],
    related: [
      { title: 'v2rayN 全维度实用安装及调参教程', href: '/guides/v2rayn-guide/', tag: '使用攻略' },
      { title: '客户端打不开 / 缺运行库 / 杀软报错', href: '/troubleshooting/client-wont-start/', tag: '启动排障' },
      { title: 'TLS 握手超时与系统时钟修正指南', href: '/troubleshooting/tls-handshake-failed/', tag: 'TLS排障' },
      { title: '支持 Base64 / 通用订阅的机场清单', href: '/brands/clients/', tag: '订阅筛选' },
    ],
  },
];
