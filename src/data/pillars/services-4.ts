import type { PillarTopicDoc } from './types';

export const SERVICES_TOPICS_4: PillarTopicDoc[] = [
  {
    pillar: 'services',
    slug: 'claude-access-error',
    title: 'Claude 访问异常与报错急救指南 — 区分地区拦截、Cloudflare 阻断与账号禁用状态',
    h1: 'Claude 访问异常（Access Error / Unavailable / Disabled）分型定界与精准抢救方法',
    description:
      '系统区分 Anthropic Claude 页面弹出的三类完全不同级别错误：Unsupported region（换区即解）、Cloudflare 1020（换干净单点+清Cookie）与 Account Disabled（风控冻结应对）。',
    primaryKeyword: 'Claude 访问异常',
    answer:
      '打开 `claude.ai` 时页面报出红色或拦截界面，千万不要把所有英文警告混为一谈随便乱试乱刷新——错误类型决定了你应当换节点还是停止瞎戳。遇到 **`Claude is not available in your country`** 属于纯出口国家不合规（切美国/日本/英国/新加坡稳定单点即恢复）；遇到 **Cloudflare 错误 1020 / 循环滑块转圈** 说明目前选用的廉价共享机房 IP 黑名单评分过高或带有脏 Cookie（换冷门干净单节点 + 开无痕新窗解决）；遇到 **提示账号处于 `disabled` 状态** 则意味着该号已触发严厉安全风控封禁，此时频繁更换上十个节点的 IP 同样不能直接救回，只能走申诉或彻底更换纯净低污染网络环境重新起号。',
    conditions: [
      '不要在出现异常报错后紧接着连续刷新 F5 十几次或短时用 4 个国家节点连续硬撞同一个账号，防止临时拦截升级为永久账号冻结！',
      '港澳区域全线明确受限，不要幻想凭借某家香港“宣称 DNS 解锁”节点长期安全养主力付费 Claude Pro 账号。',
    ],
    dataStatus: 'partial',
    sources: ['Anthropic 服务异常分类与 Cloudflare WAF 报错手册', 'Claude 封号前置风险指纹模型', 'ALL_BRANDS 支持 AI 线路对照'],
    sections: [
      {
        heading: '一、三类截然不同严苛度的 Claude 报错屏幕诊断识别表',
        body: [
          '当屏幕跳转拒绝服务页面时，请第一秒用手机拍下或者仔细看清报错英文原句属于下面哪一个梯次再动手操作，避免误操作把本来换个节点就能救回来的号彻底折腾报废：',
        ],
        table: {
          caption: 'Anthropic Claude 三大访问报错原句、真实含义及最高安全急救方案',
          headers: ['屏幕上出现的真实英文/状态特征', '底层拦截防线', '严重等级与账号存活态', '唯一安全、正确的抢救操作'],
          rows: [
            ['1. `App unavailable / Claude is currently not available in your location`', 'IP 地理定位围栏校验（GeoIP Blocking）', '轻微可逆：账号本身 100% 活着无伤！单纯你现在连错了出口地方', '关掉网页，将 Clash AI 分组手动稳固切换至 **美国（首选）** 或 **日本/新加坡**，开浏览无痕页新开即可秒登'],
            ['2. `Sorry, you have been blocked` / Cloudflare `Error 1020 / 403` / 验证滑块转不停', '边缘 WAF 安全防火墙拦截高危共享源地址', '中度警惕：如果硬撞多次会波及账号，马上停手', '立即停刷！从廉价万人共享低倍节点移到冷门或高净度美国/日本稳态单点；彻底清除 `claude.ai` 本地 Cookie 後无痕重启'],
            ['3. 登录提示 `Your account has been disabled` 伴随无法进入任何工作台', 'Anthropic 账号级反欺诈/违规风控终裁系统', '严重账号级封禁：当前账户本身已被后台永久停用！', '停止无意义换机场死试，先用诚恳合规英语填表申诉；若申诉驳回，必须重构干净独立节点网络与合规支付来源后再起新号'],
            ['4. `Something went wrong` / 对话流写一半断开提示连接重置或 `Claude Code CLI` 报错 403/529', '长连接链路抖动或官方算力过载', '轻微临时态：多因节点波动或官方服务器当期拥塞（529 Overloaded）', '检查 `status.anthropic.com`；如果是个人 CLI 终端报超时确认开启了 TUN 模式且全局锁住同城单节点'],
          ],
        },
      },
      {
        heading: '二、为什么刚刚切出不支持区到了“美国节点”，打开无痕页之外的正常主浏览器还是继续报错？',
        body: [
          '这是超过一半以上遭遇过 `Claude Access Error` 用户都会撞墙的缓存陷阱：“我明明听话切到洛杉矶美西节点了，怎么浏览器刷新十次还是说我的位置不可用或者转圈报 403？”',
        ],
        orderedSteps: [
          '元凶 A：本地浏览器在刚才您错误从香港节点敲门被拦截的那一刻，被 Cloudflare 和网页脚本往本地硬盘写入了一枚带着“拒绝/受限地理标识”的 Cookie 以及 `localStorage` 缓存令牌！以后每次重新刷新正常网页，您的浏览器依然乖乖把这块写满污染档案的小标记递交过去，结果被服务端直接按老黑底拒之门外。解法：按下快捷键清理所有关于 `anthropic.com` 和 `claude.ai` 的站点数据及 Cookie（或按 `Ctrl+Shift+N` 新建完全干净无痕窗口验证）。',
          '元凶 B：本机开着未被代理拦截接管的 **IPv6 泄漏通道** 或 **浏览器 WebRTC 泄漏通道**！即使您的 IPv4 交通走了老牌专线的美国节点，但只要操作系统给本地无线网卡配了一个具有直接外网路由能力（或被墙半截拦截）的原生 IPv6 网关，部分验证校验报文悄悄走原生 IPv6 直飞或泄露，前端服务器一眼比对出 IPv4 是美国而环境或 DNS/辅助探针漏出了受限区特征！请检查彻底关闭本机多余本地 IPv6 后重新测开。',
          '元凶 C：您的 Clash 分流规则表里只写了一条 `claude.ai`，而把登录验证认证跳转用到的相关域留在了默认自动选路规则里（仍走在刚才默认的香港01），导致访问登录页跳转与验证认证发出的两个请求挂在完全不同国家的 IP 地址上，立刻触发安全警告打断流程！改使用全库覆盖完善的 `geosite:anthropic`（打包涵盖全部伴随子域与 CDN 静态加速源）。',
        ],
      },
      {
        heading: '三、如果是写代码调 `Anthropic API / Claude Code CLI` 遭遇 `403 Forbidden` 或 `Connection Error` 该怎么修？',
        body: [
          '开发者往往能顺利在浏览器网页聊得很开心，切去本地 VS Code 插件、Cursor 或者终端命令行 `claude` 时突然爆出各种连接错误：',
        ],
        subheadings: [
          {
            title: '1. 命令行报错 `API Error: Connection error`（根本没过代理）',
            body: [
              '终端命令默认绝不理会浏览器装的开关或仅仅“打开桌面系统代理”。必须在客户端启用带管理员驱动权限的 **TUN 增强虚拟网卡模式**，确保全机终端 TCP 出站强制转交给您选好的单一美西/日本节点处理；如果是在不支持 TUN 权限的受限办公机上，务必明确向您的 Shell 环境变量注入 `export HTTPS_PROXY=http://127.0.0.1:7897`（端口号需对齐您客户端软件当前的监听实际端口）。',
            ],
          },
          {
            title: '2. 终端返回官方 HTTP `403 Forbidden` 但 `curl https://api.anthropic.com` 连得通',
            body: [
              '这极可能说明您所连的那台机场节点 IP 被太多自动化抢 API 的免费脚本用烂，已陷入 Anthropic API WAF 防护黑名单（或该节点被送中/落在受限港台地区）。千万别拿那个节点用程序死循环重试！立马切换至冷门编号美西/东京稳定节点（或是自用小机链式独享落地出口）并验证 `curl -x http://127.0.0.1:7897 https://ipinfo.io/country` 实打实呈现目标地区如 `US` / `JP`。',
            ],
          },
        ],
      },
    ],
    liveModule: {
      type: 'service-matrix',
      slice: 'Claude',
      heading: '四、站内涵盖 AI 实证与限定条件参照表（辅助筛选合规备用线路）',
      subtitle: '真实调取数据库记录中披露了 AI 适用支持度或诚实边界的参考服务档案（非港与干净固定节点仍靠您终端规则手动焊死）。',
    },
    pitfalls: [
      {
        myth: '“为了防止再报 Claude Access Error，我在 Clash 规则里把 Claude 组放进了‘每 3 分钟自动切换最顺节点’模式”',
        reality: '火上浇油的自杀动作！前文及 Claude 专篇均已反复强调，对于极度讲究身份一致性的 Anthropic 风控系统而言，几分钟内在不同节点 IP 之间高频横跳是最严重的违规账号共用欺诈信号之一。AI 组必须是 **手动锁定单个美西/日本优质节点** 的固定配置，哪怕它比另一个号慢 30ms 也绝不乱动！',
      },
      {
        myth: '“因为用机场登 Claude 官网弹出 Cloudflare 403，所以我花点钱去淘宝买第三方现成已经开好号的个人拼车中转镜像网站肯定没毛病”',
        reality: '不但您所有的商业源码与私密创意对话全被未知中间平台管理员明文收集留底，第三方镜像底层靠大量号池倒卖并发请求，不仅极其容易突然整站遭到 Anthropic 一锅端全部停权，还随时伴随跑路与隐私失窃惨剧。坚持自建纯净节点心态或靠谱专线单人单点独立访问才是最可靠安全出路。',
      },
    ],
    checklist: {
      title: '解决与杜绝 Claude 访问报错（Access Error）五项黄金护栏',
      items: [
        '第一秒辨别屏幕上英文到底是地区不可用、Cloudflare 拦截还是 Account Disabled，切莫盲目狂按刷新键硬撞。',
        '针对 `claude.ai` 与 `anthropic.com` 全链路子域统一打进手选固定的单一 **美国本土 / 日本 / 英国 / 纯净新加坡** 节点。',
        '只要此前尝试通过香港或受限点登过，立即全部清除站点 Cookie 并使用无痕隐私新标签页验证连通恢复情况。',
        '用终端 `CLI` 与代码编译器报错时核对已开启管理员授权下的 **TUN 模式** 及屏蔽干扰 IPv6 路由。',
        '切忌把主力已付费账号反复接入到超廉价大水牛共享极高污染 IP 节点或频繁跨洲在手机与电脑切换完全不相干城市节点。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'Claude 主专篇、AI 全域规范及底层 IP 解析集群',
        items: [
          { title: 'Claude 机场防封号深度选型策略', href: '/services/claude/', badge: 'Claude主篇', note: '全面透视 Anthropic 账户风控边界、链式代理落地与区域挑拣准则' },
          { title: 'AI 大模型通用网络需求规范总纲', href: '/services/ai-requirements/', badge: '底线规范', note: '一套网络配置同时顺滑跑稳 ChatGPT、Claude、Gemini 与 Cursor IDE' },
          { title: '原生住宅 IP 与机房 IP 区别科普', href: '/network/native-ip/', badge: '原理深入', note: '彻底看懂什么叫低 Fraud Score 洁净出口以及为何高价值账号依赖它' },
          { title: 'ChatGPT Network Error 修复专篇', href: '/services/chatgpt-network-error/', badge: '同级排错', note: '横向对比 Cloudflare 1020 与长输出 SSE 断流的不同治法' },
        ],
        plannedL3: ['Anthropic Account Disabled 官方高成功率英文合规申诉思路与模板注意点', '在 Clash Verge Rev 里为多个 AI 平台分别设立不同固定低并发节点的规则覆写文件写法'],
      },
    ],
    faq: [
      {
        q: '为什么我挂着某品牌的新加坡节点，打开 Claude 偶尔能进去对话，过半小时刷新界面却直接突然报错 Access Error？',
        a: '这种时好时坏的反复现象，极高概率出自两个诱因之一：① 您的机场分流设置没锁定单个节点，客户端在自动测速下每过十来分钟就把您悄悄从新加坡 01 切去香港 03 或日本 02 了（去客户端把 AI 组彻底改成手动单选 fixed 节点立刻杜绝）；② 同一时间内该机场那枚新加坡公网出口上挤了太多人狂刷自动化爬虫请求，致使这枚 IP 的临时信誉分在高峰期跌破了 Cloudflare 放行红线，挑同机场美国本土节点或者更换较稳定少拥挤的中等专线即可稳如泰山。',
      },
      {
        q: '如果手机端下载的官方 Claude iOS App 打开老是转圈报错，跟电脑网页版报错检查逻辑一样吗？',
        a: '大体网络规律完全一样（一样严禁香港与乱切国家），唯一多出来的手机隐患是“系统语言及 Apple App Store 登录区、以及蜂窝网络切换时一瞬间泄露的本地真实通道”。使用 iOS 官方端请确保您手机里的 Shadowrocket / Stash 一贯打开、所连单节点稳定处在美国或日本，并在网络从公司 Wi-Fi 跳到 5G 那一分钟不要在里面连续强发提问，待信号切换稳妥后再继续聊天对话。',
      },
      {
        q: '每次遇到连接错误查看 `status.anthropic.com` 时，看到哪个组件亮红灯说明可以直接躺平不用折腾自家网络？',
        a: '在状态页里面重点盯住核心的 **`claude.ai`（网页主站界面）**、**`api.anthropic.com`（API 与开发端接入网关）** 以及 **`Claude Code`** 三条健康绿条！只要上面出现黄色的 `Degraded Performance` 或者橙红色的 `Elevated Error Rates / Major Outage`，就代表是 Anthropic 官方机房自身正在大规模宕机或扩容修补，此时老老实实休息半小时喝口水等官方绿灯恢复，千万别手欠把本地好端端的一套正确配置和订阅全部删掉重装！',
      },
      {
        q: '“账号刚刚注册激活甚至没来得及问哪怕一个问题，仅仅验证完手机收短信后网页下一秒秒弹 `Disabled`”，这种极早期秒封一般原因在哪？',
        a: '极速秒封（Zero-prompt Disabled）几乎只跟三大前置风险指纹同时爆发相关：① 您在注册瞬间使用的节点出口处于“极高频万人共享注册黑名单池”（或者刚开着会自动切节点的负载均衡组注册过程中半路切过了香港/另一国 IP！）；② 所使用的虚拟接码平台手机号码段已经被 Anthropic 风控系统全段标记为一次性欺诈回收号；③ 您的电脑系统语言、时区及浏览器 WebRTC 泄漏出了明显处于中国内地且跟所填位置不符的特征，或者使用了明显有自动化脚本特征的非纯净指纹浏览器配置环境。重起下一组时必须先换干净独立非高黑产美国/日本单一节点、改原生清洁无痕浏览器并关紧泄漏通道再行注册。',
      },
      {
        q: '如果平时既要打开 Claude，又在同台电脑开着大量其他高带宽下载或者跨国游戏，如何避免这些大流量把 Claude 的固定节点连累拥塞或变 IP？',
        a: '通过客户端标准 `Rule（规则模式）` 建立物理互不干扰的隔断分组！为 `anthropic.com` 与 `claude.ai` 建立一个专门的 **`🤖 Claude 手动锁死组`**（选住一枚冷门稳健低并发的美国/日本单节点），而在默认全局日常网页、YouTube 视频下载以及其它应用上另外走另一条日常优选分组或者第二家大流量分流机场！这既能保证 Claude 在一个长达数月周期内永远对着远端呈现唯一稳定的洁净 IP 身份、绝不受日常看剧波动牵连，又不浪费您贵价核心专线节点宝贵的高纯流量额度。',
      },
      {
        q: '为什么安卓或苹果手机上的 Claude 官方移动客户端 App 在遇到连接错误时提示常常语焉不详，只能反复旋转然后弹一个弹窗叫 Retry？',
        a: '原生移动应用把大量详细的 HTTP Status Code（例如 Cloudflare 1020 与 403 / 429）包裹屏蔽在通用前端弹窗之下。在手机端如果连点 Retry 连续失败超过两次，千万别再盲按！应当立刻去打开电脑桌面端的浏览无痕窗或打开移动浏览器登录 `claude.ai` 网页版复测一眼，网页版能直观亮出你到底是被判了地区未支持、Cloudflare 阻断还是账号确实遭遇封禁禁用，方便迅速做出切节点还是改申诉的正确决定。',
      },
      {
        q: '如果同一个高信誉美西节点上，平时连网页版 `claude.ai` 一帆风顺，但在电脑挂上 IDE 或本地代理脚本跑高并发请求 API 时突然爆出一堆 429 或 Access Denied 是怎么回事？',
        a: '这直接暴露了两个截然不同的风控口径边界：网页对话由前端 Cloudflare 严格核对真实浏览器环境特征、JavaScript Challenge 与单会话连续度；而开发者调 API 接口时（尤其是高频率开多协程同时发送并发调用）如果选用的客户端忘了配置一致出口、或者同一枚公共机场 IP 在同一个高峰瞬间正被好几十位其他开发者同步调动相同入口地址，非常容易触发 Anthropic 网关面向单出口 IP 触发临时并发速率封控（`Rate Limit / Cloudflare 1020`）！做高频密集开发调 API 的话，极度推荐使用支持**单独静态个人小鸡通过机场做中转链式落地**（让 Anthropic 看到唯一完全由您自己独占的洁净出口 IP），既享有稳健过海速度又彻底告别并发连坐干扰！',
      },
      {
        q: '不小心曾经误用香港节点打开了一次 `claude.ai` 网页被弹回 `App unavailable` 或者直接报错后，后来换成干净正常的美国节点刷新怎么还在接着报错？',
        a: '因为您的 Chrome/Edge 浏览器本地存储里还死死攥着刚才那次在受限香港节点状态下生成或打标记录下来的风险 Cookie 与浏览器会话标签状态（Session/LocalStorage）！就像拿了盖过拒签章的通行条继续去敲干净大门一样当场还会被前端缓存弹回来。正确洗白切换步骤：**先彻底把浏览器里关于 `claude.ai`、`anthropic.com` 和 `challenges.cloudflare.com` 的所有 Cookie 与本地站点数据全部清理清空 → 关闭老标签页 → 在确认本地已经切去安全纯净美国固定节点之后，重新打开一个全新无痕隐身窗口重登验证**！',
      },
      {
        q: '如果确认是自己正在用着的一条美国或者日本节点忽然遭到 Cloudflare 盾密集拦截弹出错误码 `1020 / Access Denied`，一般要等多久或怎么应急最稳妥？',
        a: 'Cloudflare 对单个出口 IP 进行威胁阻断（1020 或强人机循环验证）的持续期并无固定解除时钟——如果是整枚公共 IP 已被同车其他高频并发用户彻底弄黑了信誉，等待半小时依然很难洗白。最快速务实的应急姿势是在同一服务商节点列表中**避开前两号拥挤大众美日点、向后挑冷门编号或英国/澳大利亚节点手动锁死重新打开无痕窗口接入**；如果您经常依赖高频率研发与大模型连续输出，建议配备一套具备良好实测基线的专线月卡组合并配合独立清洁链式节点彻底隔离多人并发污染。',
      },
    ],
    related: [
      { title: 'Claude 机场选型与防封策略专篇', href: '/services/claude/', tag: 'Claude总览' },
      { title: 'AI 工具通用网络需求白皮书', href: '/services/ai-requirements/', tag: 'AI准则' },
      { title: 'AI 服务连接失败总诊断树', href: '/services/ai-connection-failed/', tag: '排错主篇' },
      { title: '原生 IP 原理与低风控筛选科普', href: '/network/native-ip/', tag: '底层科普' },
    ],
    showAffiliate: false,
  },
  {
    pillar: 'services',
    slug: 'gemini-something-went-wrong',
    title: 'Gemini “Something went wrong” 修复大全 — 账号年龄/Workspace/IP送中与域名拆解',
    h1: 'Gemini 报错“Something went wrong”怎么办？非网络错误（账号锁/年龄/企业权限）与送中八步根除指南',
    description:
      '专为解决明明开了美国/日本节点打开 Google Gemini 仍旧弹出“Something went wrong”报错打造：逐层剥离香港阻断、IP 送中、账号归属锁、年龄限制与多域割裂。',
    primaryKeyword: 'Gemini Something went wrong',
    answer:
      '不同于直接白纸黑字警告地区不开放，Google Gemini 最迷惑人的故障恰恰是一句模棱两可的 **`Something went wrong`（出了点问题，请稍后重试）**。据大量一线排障案例汇总，出现这句提示至少一半以上根本不是简单的断网，而是**“账号资格边界（账号资料未满 18 周岁 / 使用高校或公司禁用 AI 的 Google Workspace 子账号 / 账户关联国家仍历史性锁死在非开放区）”**与**“隐性网络层割裂（本地 IPv6 旁路露真身 / 日本新加坡节点已被定位送中 / `googleapis` 伴随域名未走同节点）”**互相交织触发的结果！排除法极其简单：**用无痕模式切到一个全新的纯个人普通美国 Gmail 小号并挂固定美西节点测一次**，瞬间即可切出死结在账号还是在节点！',
    conditions: [
      '部分由公司/学校管理员控制域名的教育号和商业企业后缀号（即使长相也是在 Gmail 打开），只要后台管理员未打开 Early Access Apps 开关，全天下换一百个顶配美国节点也会固定报 Something went wrong。',
      '查看及修改“Google 账户服务条款关联国家”有专门官方表单申诉路径且周期较慢；多账号体系下直接按需新备一枚普通纯净美区个人 Gmail 测试最立竿见影。',
    ],
    dataStatus: 'measured',
    sources: ['Google Gemini Troubleshooting & Workspace Policy', '光速云 08-19 Gemini 实测限制对照档案', 'IPv6/Cookie 污染排障记录'],
    sections: [
      {
        heading: '一、一分钟终极切刀测试法：瞬间辨明到底“死在谷歌账号属性”还是“死在代理节点”',
        body: [
          '当你的主页或者对话界面不停抛出 `Something went wrong`，绝不要顺着老思路一味疯狂重连换机场订阅！只要做一个耗费不到六十秒的对比试验，谜底立刻水落石出：',
        ],
        orderedSteps: [
          '维持你目前手里这条**明确归属美国本土（推荐洛杉矶/圣何塞）且测试能在 `google.com` 最底下显出「美国」字样**的代理节点不动。',
          '打开 Chrome / Edge **全新无痕隐身窗口（Ctrl+Shift+N）**，先别登你现在出问题的常用那个主力号，试着去登另一个**自己普通 `@gmail.com` 个人小号（或者临时注册一个全新美区个人账号并把出生年份诚实填到成年）**打开 `https://gemini.google.com/`！',
          '判决结果一：如果无痕新窗换个个人小号瞬间进去了且对答如流！这就 **100% 证明您目前这家机场节点完好无损**，真正把你原有账号拦在外面的元凶是旧账号本身的「关联归属地区锁死」、「未满 18 岁年龄校验不足」或者「高校/公司 Workspace 管理员禁权策略」！',
          '判决结果二：如果连换了一个纯个人合规普通号进无痕模式后开美西节点也一样弹报错！此时才确定问题卡在网络分流规则漏写子域名、未隔离本机残缺 IPv6 旁路泄漏、或者您手里的美国节点恰好是高危风控黑户/被送中问题段。',
        ],
        table: {
          caption: '触发 Gemini “Something went wrong” 的五大真正底层元凶全拆解对照表',
          headers: ['具体底层病灶类别', '高发出现人群特征', '为什么不会给直白错误反而吐这句万能敷衍语？', '精准对口修复解法'],
          rows: [
            ['1. 账号属于 `Google Workspace`（学校/公司后缀邮箱）', '用 `.edu` 校友信箱或企业域名登录用户', '学校 IT 管理员在后台关闭了 Early Access / Gemini 扩展功能权限，前端不单独给出详细机构报错', '直接切换使用自己普通的个人 `@gmail.com` 后缀账户即可瞬间开通'],
            ['2. 账号「付款/服务条款关联归属区」仍锁定于香港/中国', '老账号多年前曾设过港/中区绑卡或定位记录（哪怕今天挂着美国节点）', 'Google 服务内部校验账号归属地比看当前出口 IP 权限更优先，撞车发生无解降级报错', '前往 Google 官方关联国家变更申请页提交核审，或日常工作直接换备一枚美/日归属个人个人账号'],
            ['3. 账号信息里“出生日期未设定或不满 18 周岁”', '随手乱填出生年份或者儿童监管保护账号', '出于未成年生成式 AI 合规强制保护政策，后台静默封禁拒绝开启推理服务', '前往 `myaccount.google.com/birthday` 核验修正已成年出生日期与验证身份年龄'],
            ['4. 本地原生 **IPv6** 旁路直漏或日本/新加坡出口已“送中”', '开启了家宽双栈直连或多人共刷含位置定位节点', '校验 API 请求走原生本地 IPv6 发包或者所连海外 IP 在 Google 地理库被标成了 HK/CN，触发前后冲突', '在客户端关闭无外网保护的本机 IPv6 接管并换用明确未送中的美国/干净日本号段'],
            ['5. 代理分流规则不全导致核心域名与接口域分头跑', '自制老旧 Clash 规则里仅仅加了一行 `gemini.google.com`', '网页同时要调 `generativelanguage.googleapis.com`、`proactivebackend-pa` 和登录认证接口，走去两个不同国家出口节点立马报错', '直接使用最新版规范规则集 `geosite:google-gemini`，统一捆绑入同一手选美/日固定单点'],
          ],
        },
      },
      {
        heading: '二、如果是“网络配置或规则层”原因造成报错，按以下五步彻底清理死角',
        body: [
          '当通过“无痕切小号对照试验”发现并非账号自身锁区问题时，照着下面五条网络修正步骤从头清一遍绝对见效：',
        ],
        subheadings: [
          {
            title: '1. 彻底关闭代理链路中的局部 IPv6 旁路泄露',
            body: [
              'Google 旗下的极多子域名早已全面默认优先解析返回 `AAAA`（IPv6）地址。在内地电信/移动/联通双栈家宽上，如果您的机场客户端只是代理了 IPv4 出口而没拦住电脑直接往国内物理网卡上的原生 IPv6 通道发包，系统就会绕过您的美国代理一脚把您的真国内地址送到 Gemini 验证接口前面！去代理客户端设置中关闭冗余的 IPv6 支持，并在分流设置或系统网卡临时关闭不走代理的原生 IPv6 后刷新即刻改善。',
            ],
          },
          {
            title: '2. 把“日常默认看网页香港组”和“全部 Google AI 生态子域”物理剥离',
            body: [
              '即使您习惯日常把浏览器挂在香港节点上实现 40ms 秒开全网，请务必在 Clash Verge Rev / Stash / Shadowrocket 的策略分流规则里加进标准集合 `GEOSITE,google-gemini,🤖 AI专用组`（并连带确保 `aistudio.google.com` 与 `alkalimakersuite-pa.clients6.google.com`、`proactivebackend-pa.googleapis.com` 等伴随域名全部指派进美国/日本手选节点组内）！因为一旦其中哪怕一个静态或 API 子域走去了香港，前端网页立马就会给您端出大大的 `Something went wrong`。',
            ],
          },
          {
            title: '3. 绕过“已被众包定位污染送中（CN）”的新加坡/台湾/旧日本节点',
            body: [
              '翻阅全站实测归档记录（如光速云 08-19 实测图集与全网高频实操反馈）就会知道：当大量国内手机用户挂着新加坡或台湾节点开启本地定位软件后，那些共享节点极其容易在 Google GeoIP 底层地理数据库里滑进 HK/CN 送中池。遇到原先好好的某节点忽然开始报地区错误或 Something went wrong，立刻开 `google.com/ncr` 拉到页面最底左看一眼小地名标识，只要不是清晰美国/日本国别标，立马去列表换另外编号的美国西海岸（LAX/SJC）或日本东京节点测试。',
            ],
          },
        ],
      },
      {
        heading: '三、清理浏览器残留指纹与第三方扩展干扰的最后一步确认',
        body: [
          '很多人换对节点改完规则后直接顺手在原标签页猛按刷新依然继续看报错界面——记住前端 JavaScript 应用程序会在 `SessionStorage`、`IndexedDB` 与 Cookie 里暂存当前受限错误状态：',
        ],
        bullets: [
          '请一定要手动点击地址栏左侧小锁图标 → 「Cookie 和网站数据」 → 把 `google.com` 与 `gemini.google.com` 缓存一键清理移除（或全套改用无痕新窗口打开重登测试）。',
          '临时关闭浏览器安装的修改语言环境扩展、强改 Canvas 指纹插件与极个别会吞拦截长响应流的强力去广告拦截脚本（比如某些误拦截 `clients6.google.com` 请求的奇葩规则订阅清单），确认正常恢复后再逐一打开筛选出惹祸的单个扩展。',
        ],
      },
    ],
    liveModule: {
      type: 'service-matrix',
      slice: 'Gemini',
      heading: '四、站内涵盖 Gemini 可用测试与香港限定真实批注的品牌参照矩阵',
      subtitle: '实时提取数据库中有客观实测结果并注明港区不可用/非港可用状态的代表品牌档案，切忌误解全区无差别通连。',
    },
    pitfalls: [
      {
        myth: '“我账号在 Google Play 充过几十美金且平时天天正常看 YouTube，绝对不可能是账号本身原因，肯定全是这个机场节点骗我！”',
        reality: '大错特错！即便您花了真金白银买过普通区服会员甚至天天用来刷 YouTube 4K，只要账号在很早以前设置的「Terms of Service 关联法律服务国家（可通过 Google 政策关联页面核查）」落在香港或者未开通区，或者是当年顺手用学校 Alumni `.edu` / 企业 Workspace 账号做的绑定，又或是生日填成未满 18 周岁——这三条无论换世界上多么贵、多么纯净的美国真原生家庭宽带节点，Google Gemini 照样铁面无私统一扔出那句 `Something went wrong`！一分钟“无痕换个空白普通美区 gmail 小号测”立判黑白。',
      },
      {
        myth: '“只要我在电脑桌面打开全局代理模式（Global）并选中香港 01，既然全球都会绕到香港那我至少总该开得开 Gemini 网页界面吧？”',
        reality: '由于香港与澳门本身在 Google 官方条款里就被彻底归入了与内地同等不受支持的禁止访问清单，把模式调去 Global 挂香港不仅毫无用处，反倒彻底锁定死掉！Global 仅适合用来临时排查「是否属于分流规则表遗漏域名导致走岔」，前提是您必须同时把选中的节点换到**美国本土或者干净未送中日本**再试。',
      },
    ],
    checklist: {
      title: '八步终结 Gemini “Something went wrong” 全流程检查单',
      items: [
        '执行 1 分钟分界诊断：保持美国固定节点不动，开浏览器无痕窗口换一枚普通成年个人 Gmail 测试小号确认问题归属。',
        '若小号正常通顺：核查原大号是不是 `.edu`/企业 Workspace 禁权号、生日信息不满 18 岁，或检查 Terms 服务关联地是否仍锁定香港/非支援区。',
        '若小号同样报错：打开 `google.com/ncr` 翻到左下角底部查看此美国/日本节点是否没出现“送中”定位错误。',
        '检查客户端确保完整引入并生效最新 `geosite:google-gemini`（禁止将 `googleapis`/`gstatic` 等子域与 `gemini.google.com` 分手走向不同地区节点）。',
        '彻底排查本机双栈环境并关闭未受保护走代理路由的残余本地 **IPv6** 出口旁路泄露。',
        '彻底清除浏览器对 `gemini.google.com` 的本地 Cookie 站点缓存后关闭重开测试；排查高强度去广告浏览器扩展有没有误拦截相关接口域。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'Gemini 深度选型、IPv6 故障修复与相关 AI 排错导航',
        items: [
          { title: 'Google Gemini 机场选购与送中原理主篇', href: '/services/gemini/', badge: '主篇详解', note: '从政策地理名单和 IP 定位众包送中原理系统读懂非港挑选法则' },
          { title: 'IPv6 旁路连接异常及双栈关闭修复指南', href: '/troubleshooting/ipv6-issues/', badge: '核心排障', note: '治本消灭家庭光猫 IPv6 地址导致的验证失效和网页超时顽疾' },
          { title: 'AI 工具服务连接失败全面五层定位图', href: '/services/ai-connection-failed/', badge: '总排错树', note: '快速定界浏览器能开 vs IDE/终端不通的综合排错分支' },
          { title: 'ChatGPT Network Error 修复专篇', href: '/services/chatgpt-network-error/', badge: '同系列', note: '横跨对比 OpenAI 流式长输出报错与 Google Gemini 校验报错差异' },
        ],
        plannedL3: ['Google 账号服务条款关联国家查询地址及官方修改申请通过实操经验', '如何在 Chrome / Edge 只针对单站点彻底拦截禁用本地原生 IPv6 访问'],
      },
    ],
    faq: [
      {
        q: '我已经确认了是“Google 账号自身 Terms 关联国家曾经被锁在香港/非支持区”，改回美国怎么操作最快速有效？',
        a: '可以前往 Google 官方公开提供的账号国家地区变更申请表单页（Google Terms of Service / Region Association request，搜索对应官方政策入口）用纯净稳定美国节点挂靠并如实填写迁移原因提交审定，但人工审核周期通常要几天到两周不等。在等待期间或者对于实在难以通过修改的历史老工作号，最现实极速解决法是就在当前稳定美西节点环境下顺手另建（或切用）一枚专属于 AI 生产力工作区的全新干净纯个人 `@gmail.com` 账号并行使用，几分钟搞定毫不耽误当天项目推进。',
      },
      {
        q: '如果在手机开启 Gemini App 的瞬间弹出了 `Something went wrong`，和电脑网页端排查一样吗？',
        a: '比电脑网页版多出了一项极关键的「系统语言与移动蜂窝/GPS硬件环境侦测」！手机上的 Google / Gemini App 会直接调取系统的「地区格式与默认语言」以及手机插着的实体 SIM 卡移动归属识别。部分测试显示在苹果或安卓端即使网通了，只要开过系统地理位置给 Google 服务看出了当地 Wi-Fi 或周边信号塔位置，App 同样极其容易弹窗拒绝——这时直接在手机自带移动浏览器（如 Safari / Chrome 无痕窗口）里打开 `gemini.google.com` 网页版并添个桌面快捷图标使用，通过率往往瞬间暴涨接近百分百！',
      },
      {
        q: '站在站内实测图角度，如果我想挑一个看 Google Gemini 不爱轻易被送中掉线的稳健机场路线，优先注意什么特征？',
        a: '重点关注两项：第一是不要过度贪图超低门槛万人抢爆公共入口的大水牛低价节点池（因为里面几万台手机同时挂定位极快就把原本新加坡、台湾 IP 集体“定位送中”）；第二是在挑选具体落地节点时尽量使用带有丰富 **美国节点群** 或者有较多独立日本高标准机房（最好有标注诸如物理专线与较好 IP 管理体系的常规主流档如光速云美日节点群、一翻云、可信云、速界、极连云等月付自测观察）。',
      },
      {
        q: '明明之前用的好好的日本节点能秒问 Gemini，今天上午却开始一直报 `Something went wrong`，怎么确定是不是刚被送中了？',
        a: '只需要 5 秒钟现场验证：挂着那同一枚日本节点不动，另外开一个无痕窗口直直访问 `https://www.google.com/ncr` 搜索一个单词并将网页拖到底看左下角定位国家标是不是已经偷偷从「日本」变成了「香港」或「中国」，同时用手机测一下这个节点下 YouTube 左上角角标。如果确定刚刚被 Google 地理更新判入“送中”，立即从该机场列表挑选另外一两个编号较靠后的美西或日本备选节点替换并重启浏览器无痕测试。',
      },
      {
        q: '在使用网页版 Gemini 过程中突然弹 `Something went wrong`，是不是代表提问文本碰触了官方的内容安全红线过滤器？',
        a: '确实存在这一类**非技术性内容安全策略触发**场景！当在极其敏感或者大批量自动生成容易误触官方合规边界（或者上下文突然混杂损坏的超大格式附件 PDF / 崩溃的图片分辨率报文）时，前端接口有时也会懒得给出详尽拒答语而直接显示 `Something went wrong`。最快速的鉴别办法很简单：不要在原报错窗口连续重试，左上角直接点 **`New Chat（新建一段完全空白新对话）`** 输入一句最简单的 `Hello`，如果新对话一秒正常秒回，那妥妥说明网络节点丝毫无碍！',
      },
      {
        q: '如何彻底杜绝因为 Windows/macOS 系统底层自带的残缺 IPv6 地址悄悄泄露出真实位置，导致明明代理开了美国节点打开 Gemini 却依旧跳错？',
        a: '最稳一招是从**“系统底层 + 代理核心规则双层卡死”**：第一步在 Clash Verge Rev / Mihomo 客户端设置及配置 YAML 全局选项里确认保持 `ipv6: false`（如果不需特殊纯 IPv6 内网资源时彻底屏蔽核内无保护 IPv6 解析下发）；第二步直接前往 Windows 控制面板网卡适配器设置（取消勾选 `Internet 协议版本 6 (TCP/IPv6)`）或者苹果 macOS 终端/网络配置将该接口 IPv6 设为「仅本地链接（Link-local only）」。堵上这套隐形漏斗后，您的浏览器再也不会傻乎乎地越过美国代理直接用本地宽带 V6 地址偷跑向 Google 验证接口！',
      },
    ],
    related: [
      { title: 'Gemini 机场选购与防送中完整指南', href: '/services/gemini/', tag: 'Gemini总篇' },
      { title: 'IPv6 旁路漏网与连接异常清理', href: '/troubleshooting/ipv6-issues/', tag: '防泄漏' },
      { title: 'AI 工具全套网络环境硬需求', href: '/services/ai-requirements/', tag: '总准则' },
      { title: 'AI 服务连接失败全层定位', href: '/services/ai-connection-failed/', tag: '总排障' },
    ],
    showAffiliate: true,
    affiliateBrandId: 'guangsuyun',
  },
];
