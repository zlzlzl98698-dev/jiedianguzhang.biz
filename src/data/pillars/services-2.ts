import type { PillarTopicDoc } from './types';

export const SERVICES_TOPICS_2: PillarTopicDoc[] = [
  {
    pillar: 'services',
    slug: 'gemini',
    title: 'Google Gemini 机场与访问异常指南 — 港澳限制、送中拦截原因及美/日/新安全切换',
    h1: 'Google Gemini 可用性与连接异常指南：彻底解决地区不可用、“送中”与账号降级报错',
    description:
      '全面分析 Google Gemini（含 Gemini Advanced）无法使用的三大元凶：中国港澳地区政策禁止、IPv6/Google IP 定位被“送中（CN）”以及浏览器账号区服缓存冲突。',
    primaryKeyword: 'Gemini 机场',
    answer:
      '用代理访问 Google Gemini（网页版 `gemini.google.com` 或 Android/iOS 官方客户端）最常遇到的拦路虎并不是服务器连不上，而是页面弹出 **`Gemini isn’t supported in your country`（当前地区暂不支持）** 或莫名报错 **`Something went wrong`**。结合站内 2026-08 真实测速归档结果（典型如光速云 08-19 实测原图明确显示**几乎所有香港节点在 Gemini 均标记失败/不支持**，同时部分特定协议节点甚至出现 Google CDN 定位飘移送中）：想要稳妥长期打开 Gemini，**第一要务是坚决放弃港澳节点，在分流组内专挑明确未送中的「美国、日本或新加坡」独立稳定节点；第二要务是排查本机残留未屏蔽的原生 IPv6 旁路，以及核验 Google 账号个人资料和系统位置服务没有被同步定位回受限地区**。',
    conditions: [
      '即使同一批购买的新加坡或日本节点，一旦该出口 IP 被大量用户频繁带入国内定位 App 采集（俗称“IP 送中”），Google 也会暂时将这枚海外 IP 误判至受限地理库从而直接屏蔽 Gemini！',
      '部分由企业/学校管理员统一控管的 Google Workspace 账户（G Suite 账号）必须在单位管理员后台手动打开“Gemini 抢先体验开关”方可用，与代理节点好坏完全无关。',
    ],
    dataStatus: 'measured',
    sources: ['Google Gemini 支持国家列表及区域合规机制', '2026-08-19 光速云实测图集（Gemini 失败/送中真实记录）', 'Google IP 送中归因模型'],
    sections: [
      {
        heading: '一、为什么明明同一个节点能秒开 Google Search 与 YouTube，偏偏点开 Gemini 就打不开？',
        body: [
          '这是无数用户感到最为莫名其妙的现象之一：“我挂着香港 01 号节点，连 `google.com` 搜索每秒弹出、看 YouTube 4K60fps 毫不掉帧，同一秒同一个浏览器窗口打开 `gemini.google.com` 却直接跳回说明页拒绝我使用！”',
          '原因非常简单且在政策层已存在多年：Google 搜索与 YouTube 属于常规国际泛内容站点（即便面向部分特殊地区仅是未设本地服务器而非全禁止服务接入）；而 **Google Gemini（大语言生成式 AI 产品）在上线伊始就在服务条款与地理围栏系统里严格圈定了准入地区名单——中国大陆、中国香港以及中国澳门均被明确排除在支持区以外！** 并且 Google 对 Gemini 入口采用的 GeoIP 归属库更新和风控审查比常规搜索严格数倍。',
        ],
        subheadings: [
          {
            title: '1. 香港节点为什么在站内实测图中普遍呈现“Gemini 失败（×）”？',
            body: [
              '查看本站保留的 2026-08 实测原图档案（比如光速云 08-19 测试以及多批横测档案）可以看到清晰的对照规律：**绝大多数标注香港位置的专线落地机，在 Gemini 实测一栏均呈现明确不可用或仅偶有例外绕过，绝不是因为香港节点慢，纯粹是香港地区公网 ASN 段和本地原生 IP 都被 Google 列在了禁止清单中！** 即便有个别机场宣称通过某种「DNS 强行解锁分流（把发往 Gemini 域名流量二跳转发去美国）」做过临时香港伪解锁，一旦 Google 升级验证手段或转发上游不稳定，照样瞬间失灵。因此用 Gemini 最踏实的硬方案永远是**直接切换到原本就合法在支持区列表里的海外落地节点（美西/日本/新加坡/台湾常规纯净节点）**。',
            ],
          },
          {
            title: '2. 比香港限制更隐蔽的杀手：“日本/新加坡节点居然也被 Google 送中定位了！”',
            body: [
              '经常听到有同学纳闷：“我已经老老实实避开香港切到新加坡或者台湾/日本节点了呀，为什么打开 `google.com` 一看页面最左下角小字地区却写着「香港」甚至「中国」，打开 Gemini 依然拒绝我？” 这就是代理行业大名鼎鼎的 **“Google IP 送中（GeoIP 定位飘移）”** 现象！',
              '当成百上千名用户连着同一个机场共享新加坡/台湾节点时，不仅在浏览 Google，同时手机开着开启了精准 GPS 定位与各种本地定位上报的地图或国内应用！Google 拥有庞大的移动位置众包地理库（通过 Android 设备 Wi-Fi BSSID 与基站 GPS 反推当前公网出口 IP 所处的真实物理城市）。当大量携带中国大陆/香港 GPS 坐标的设备频繁通过同一枚机场节点出口 IP 与 Google 后台发生位置心跳交互时，Google 算法在一两周内就会得出结论：“这枚原本注册在新加坡或台湾机房的 IP，实质物理用户全在中国内地/香港！”，于是干脆把这枚 IP 的服务地理标签改判成 CN 或 HK —— 这在光速云 08-19 实测截图（发现部分新/台 VLESS 节点 YouTube 出现送中标记）以及灵动云（台湾节点被判 ES）档案上均有客观见证！一旦某节点出现送中标签，只有更换同地区旗下其他尚未被送中的编号节点（如换去美国节点或日本新开干净号段）才能秒恢复 Gemini。',
            ],
          },
        ],
        table: {
          caption: '访问 Google Gemini 的各核心地区节点实测表现与稳定性评级矩阵',
          headers: ['出口区域选择', '政策合规支持度', '容易遭遇“IP 送中”风险概率', '真实日常使用推荐优先级'],
          rows: [
            ['美国本土（洛杉矶 / 圣何塞 / 硅谷）', '100% 核心首发区！全功能（如最新图像/音频/Deep Research）首发全支持', '【极低】美西大厂 IP 基数极大且部分跨国路由本身离本土近，极少彻底送中', '★★★★★ 最稳黄金首选（尤其推荐买 Gemini Advanced/Workspace 用户长锁美国节点）'],
            ['日本（东京 / 大阪）', '全面支持！且拥有远高于美国节点的国内物理低延迟体验', '中低（偶有极高频万人共挤的老编号机器可能出现定位偏移，切同区他号即可）', '★★★★☆ 亚洲流畅优选（日常响应极其迅速干脆）'],
            ['新加坡 / 台湾地区', '政策支持区', '中高（极易因共享用户手机国内位置权限频繁交互导致被 Google 标记送中飘移）', '★★★☆☆ 可做日常补充备选，发现界面底部定位变香港/中国后立即切去日/美号段'],
            ['中国香港 / 澳门地区', '明确政策禁止服务区！绝大多数常规与原生香港 IP 均遭拦截', '不适用（本身直接归属禁止区）', '★☆☆☆☆ 严禁列入 Gemini 专属策略组！请务必从规则中踢除全部 HK 节点'],
          ],
        },
      },
      {
        heading: '二、除了选错香港与送中之外，引发 Gemini 无法使用或报错的四大隐藏本地故障',
        body: [
          '当你在确认自己的节点处于美国干净原生区、且打开 `google.com` 左下角明明显示“美国”时，点开 `gemini.google.com` 却依然弹出 “Something went wrong” 或 “此账号无权使用”，问题几乎一定出在这四个被忽略的个人终端配置与账号属性上：',
        ],
        orderedSteps: [
          '陷阱 1：登录的 Google 账号本身“个人资料关联归属地 / 商店付款地区”仍锁在未开通区，或未满 18 周岁年龄限制！Google 判定 Gemini 资格不仅看眼前出口 IP，还会联合扫描当前登录账号本身的「Google Payments 付款资料地址」与「Google 服务条款关联国家（Google Terms of Service Country）」——如果你几年前把主号 Google Play 归属区域长期锁死在一个未支持 Gemini 区域，甚至账户出生年份填成了未成年人（未满 18 岁同样直接禁止访问或报 Something went wrong），那么换十个美国顶级原生节点都打不开！验证办法极其简单：在浏览器打开一个新的无痕模式窗口或者新申请一个美国区资料测试小号登录体验，瞬间立判是账号本身还是节点问题（亦可检查 Google 服务归属申请页面）。',
          '陷阱 2：操作系统和浏览器开着残缺的原生本地 **IPv6** 路由绕过代理直接打通向 Google！国内家庭宽带目前普遍分发了真实可用、且 Google 部分域名已经响应 IPv6 的双栈网络。如果你的代理软件没有正确接管拦截 IPv6 交通，或者所连节点自身不支持出海 IPv6，电脑系统发往 Gemini 校验域的请求可能一半走了你的美国 IPv4 节点、另一半校验请求悄无声息通过本地宽带真实 IPv6 发了出去（彻底暴露了国内源地址）！解决法：在客户端禁用本地多余 IPv6 或开启完整路由劫持拦截屏蔽无效 IPv6。',
          '陷阱 3：`googleapis.com` 与 `gstatic.com`、`accounts.google.com`、以及 `gemini.google.com` 被分散分流到了不同国家的节点！就像所有现代云大厂一样，Gemini 页面会加载一系列后端认证接口与模型流接口。如果规则清单写得残缺，把 `gemini.google.com` 放进了美国组，却把 `clients6.google.com` 或 `bard.google.com` 留在了“默认自动选择香港01”，前后两端校验地理 IP 撞车直接弹出报错提示框！解决法：直接使用完整维护良好的 `geosite:google-gemini`（或将 `DOMAIN-KEYWORD,google`、`DOMAIN-SUFFIX,googleapis.com` 统一绑定一致的无港 AI 策略组）。',
          '陷阱 4：使用了公司、大学配发的 **Google Workspace 教育/企业子账户**！很多高校 alumni.edu 校友邮箱或者企业域名后缀账户，因为学校或单位 IT 管理员未在控制台全局激活 Early Access Apps / Gemini AI 扩展权限，永远报权限禁止。切换成普通个人 `@gmail.com` 账户登录即一秒正常。',
        ],
      },
      {
        heading: '三、在 Clash Verge Rev / Mihomo 里为 Gemini 搭建“永不误撞香港、防送中”最优分流结构',
        body: [
          '千万别为了用一次 Gemini 就被迫忍受平时刷网站也要放弃超快香港节点的折磨。把“日常高网速走香港/新加坡 ＋ Gemini/OpenAI 永远稳走美国/日本”自动化隔离开，只需要下面三分钟建立一套标准专属策略组：',
        ],
        subheadings: [
          {
            title: '1. 利用配置覆写筛选剔除“香港 / HK / 澳门”关键词',
            body: [
              '在 Clash Verge Rev 或 Mihomo 的配置文件覆写（Merge / Script）或者面板自选规则中，新增一个名为 `✨ Gemini & AI 专用组` 的独立选择组，并在机场的远程节点过滤正则表达式里设置 `exclude-filter: "(?i)港|HK|Hong|澳|MO|Macao|过期|流量"`。从此无论服务商下周更新多少台新香港节点，都不会被不小心塞进您的 AI 分流组内！',
            ],
          },
          {
            title: '2. 为什么强烈建议优先用“单个手动指定美国或日本稳定节点”替代随机负载均衡？',
            body: [
              '在 Google 系统访问模型时，如果同一个会话期间的出口 IP 因为频繁优选在台湾、新加坡和美西之间不停跳跃，极其容易引发登录验证二次盘查弹窗乃至风控告警。人工点选列表内某个平时少有人挤、底部实测在 `google.com` 左下角牢牢标着「美国」或「日本」的固定低丢包节点保持长期对接，往往几周都不掉一次线。',
            ],
          },
        ],
      },
    ],
    liveModule: {
      type: 'service-matrix',
      slice: 'Gemini',
      heading: '四、站内各品牌 Gemini / Google AI 实测支持状况与失败限定如实对照表',
      subtitle: '真实汇总 ALL_BRANDS 中包含 Gemini 可用实测表现与限定边界（含诚实公开光速云香港节点 Gemini 失败、非港地区可用的客观记录）。',
    },
    pitfalls: [
      {
        myth: '“所有写着‘解锁流媒体（Netflix/Disney+）’的机场节点，就肯定同样 100% 能够秒开网页版 Google Gemini”',
        reality: '流媒体与 AI 大模型判定走的是两套彻底不相干的风控数据库！比如香港节点看香港区 Netflix 与香港区 Disney+ 堪称天选流畅顺滑无敌，但由于香港本身压根就不在 Gemini 运营许可清单内，该香港节点即使属于价值不菲的原生住宅 IP，打开 Gemini 一样是一面冷冰冰的拒绝墙！',
      },
      {
        myth: '“我挂着日本节点在谷歌主页看到右上角和语言全都成了日语，却进 Gemini 依然报错不支持，肯定是我买的机场在挂羊头卖狗肉！”',
        reality: '请务必往下滑到 `google.com` 搜索引擎页面的**最底部一行左角**看地区小灰字（或直接在地址栏进入 `google.com/preferences` 检查）！很多时候只是因为您 Chrome 浏览器自己缓存了过去的账号偏好语言，或者那枚日本节点实际上已被大规模国内带定位手机流量“送中”定位回了 HK/CN！同时不要忽略前面提到的**账号年龄限制、Google Workspace 企业管控及未清除旧 IPv6 漏点**三大账号与本地因素。',
      },
    ],
    checklist: {
      title: '彻底修复 Google Gemini 访问异常的六条按序核对清单',
      items: [
        '确认当前所连节点位于明确开放区（首选 **美国本土** 或 **日本**，彻底清除港澳地区）。',
        '打开 `google.com` 滑至页面最底部，确认谷歌识别出当前出口的地理位置并非中国大陆或中国香港（没遭遇“送中”漂移）。',
        '确认当前使用的 Google 账户属于个人普通 `@gmail.com`、账户设定年龄大于 18 岁，且谷歌服务的关联国家未历史性锁死在非开放区。',
        '排查是否已在浏览器/客户端安全隔离并关闭掉可能会绕开 IPv4 节点走国内物理通路的残缺本地 IPv6 连接。',
        '确保分流规则文件覆盖完整全部 `gemini.google.com`、`bard.google.com`、`generativelanguage.googleapis.com` 与 `proactivebackend-pa.googleapis.com` 等伴随域名齐头切走相同安全节点。',
        '测试遇到顽固错误提示 `Something went wrong` 时，用浏览器无痕隐身窗口新开测一遍彻底排除陈旧浏览器本地存储干扰。',
      ],
    },
    clusterLinks: [
      {
        groupName: 'Gemini 精准报错修复、全站 AI 矩阵与防送中底层知识',
        items: [
          { title: 'Gemini “Something went wrong” 精确报错专解', href: '/services/gemini-something-went-wrong/', badge: '报错急救', note: '从账号年龄、Google Workspace 权限到伴随 API 域名全覆盖排错' },
          { title: 'AI 工具网络环境硬需求总纲规范', href: '/services/ai-requirements/', badge: '底线规范', note: '一图看懂 ChatGPT、Claude 与 Gemini 三大 AI 在地域/IP/协议共同准则' },
          { title: 'IPv6 连接异常与旁路泄漏彻底关闭教学', href: '/troubleshooting/ipv6-issues/', badge: '防漏修复', note: '修复由于本地运营商下发残缺 IPv6 导致的验证失败和全超时卡死' },
          { title: '原生 IP（Native IP）与送中形成原理解析', href: '/network/native-ip/', badge: '原理科普', note: '看懂 Google 是怎样通过定位众包把海外干净 IP 判进限制区的' },
        ],
        plannedL3: ['如何查看与申请改换已被历史锁定非支持区的 Google Account Terms 所属国家', '2026 实测稳定直通 Gemini 与 AI Studio API 节点的常用日本/美西挑选小技巧'],
      },
    ],
    faq: [
      {
        q: '站内主推品牌光速云既然实测图显示“香港节点 Gemini 失败”，那日常用光速云还能顺畅使用 Gemini 吗？',
        a: '完全可以！在光速云（及其他大多数正统专线品牌）的 2026-08 实测档案里，如实揭露香港区不支持 Gemini 是为了帮您跳过无用试错弯路——因为任何正派服务的正常香港节点本来就在 Google 地理限制名单里。您只需在订阅节点列表里切换选择它的**新加坡、日本或美国方向节点**（同时避开标注送中的个别试点号），在客户端挂好 `Rule` 分流规则，即可兼顾“日常看网页高速走香港＋调用 Gemini 与 ChatGPT 稳定走新/日/美”两全其美。',
      },
      {
        q: 'Google AI Studio (`aistudio.google.com`) 获取免费/付费 Gemini API Key 调用同样受香港与送中规则限制吗？',
        a: '是的，且开发调用 API 时更加敏感！即使在本地 Python / Node.js / Cursor 里写好了正确的 Key，如果电脑端没开启全局 TUN 模式、或者虽然开了系统代理但终端脚本走没走代理压根不知道、又或者终端连去了香港/送中节点，调接口直接秒抛 `400 User location is not supported for the API use`。开发场景切记先开启增强 TUN 模式并确保终端直指美国/日本洁净节点。',
      },
      {
        q: '用安卓 Android 手机自带 Google App 打开 Gemini 为什么比电脑浏览器更容易突然报当前国家不支持？',
        a: '因为安卓系统手机上的官方 Google App / Gemini App 除了读取您的出口网络节点 IP 以外，还会拥有系统级读取权限直接感知您「SIM 电话卡 MCC/MNC 移动国家运营商代号」、「手机当前物理系统定位 GPS（Location Services）」甚至「本地 Wi-Fi 周边扫描清单」！相比之下，电脑浏览器或隔离好的桌面网页端几乎仅仅看纯公网出口 IP 归属和账号资料即可过关，成功率高得多。',
      },
      {
        q: '如何快速判断某枚日本或新加坡节点是不是已经不幸“送中”了？',
        a: '只需两秒操作，不要去什么复杂的测试工具：挂上那个待测节点，直接打开浏览器无痕页访问 `https://www.google.com/ncr`，随便搜索一个英文字母，将页面直接猛拉到最底端看左下角显示的地名小黑点，或者直接访问 YouTube 随便点开一个视频看左上角 `YouTube` LOGO 旁边有没有出现小角标字样（比如正常日本应当显示 `JP`、新加坡显示 `SG`；**如果不带任何小角标甚至出现 `HK` 或者下方出现简体定位提示且提示无法使用本地推荐**，基本确定已经被谷歌服务判为送中或香港重定向，换下一个编号节点即可）。',
      },
    ],
    related: [
      { title: 'Gemini 报 Something went wrong 专项排错', href: '/services/gemini-something-went-wrong/', tag: '报错专解' },
      { title: 'AI 服务综合网络环境硬要求', href: '/services/ai-requirements/', tag: 'AI规范' },
      { title: 'IPv6 旁路漏网关闭修复指引', href: '/troubleshooting/ipv6-issues/', tag: '防泄漏' },
      { title: '原生 IP 与“送中”机制技术科普', href: '/network/native-ip/', tag: '底层科普' },
    ],
    showAffiliate: true,
    affiliateBrandId: 'guangsuyun',
  },
  {
    pillar: 'services',
    slug: 'ai-requirements',
    title: 'AI 工具网络环境需求白皮书 — 地区合规、出口 IP 纯净度与分流稳定度通用标准',
    h1: 'ChatGPT / Claude / Gemini / Cursor 等 AI 工具网络需求总纲：如何搭建零封号高可用网络栈？',
    description:
      '一份通吃全部主流海外生成式 AI 平台、IDE 编程助手与大模型 API 接口的网络需求规范指南：解析地域红线、风控评分体系、并发会话一致性和客户端精细分流写法。',
    primaryKeyword: 'AI 工具网络需求',
    answer:
      '无论您日常用的是 **ChatGPT、Claude、Google Gemini、Perplexity 还是 AI 编程工具（Cursor / Windsurf / Copilot / Claude Code）**，所有 AI 工具对代理网络环境的硬性工程需求都可以浓缩为四根顶梁柱：**第一是“地理位置必须严格避开受限区（核心踢除香港/澳门，常规重仓美国西海岸、日本东京/大阪与新加坡）”**；**第二是“出口 IP 必须具备足够良好的纯净声誉（低 Fraud Score，避免成千上万人拿着廉价爬蟲共享 IP 同时发海量并发请求触发连坐验证码甚至封停）”**；**第三是“同一对话与开发会话周期内出口 IP 必须保持高度连贯稳定（严禁在多国家之间开优选/负载均衡自动高频切线跳 IP）”**；**第四是“对终端、IDE、CLI 必须开启增强型 TUN 模式或正确环境变量注入，配合完美屏蔽本地 DNS/WebRTC/IPv6 泄漏”**。',
    conditions: [
      '没有任何网络代理能够绕开 AI 厂商自身的账号实名风控（如违规内容审核、虚拟信用卡黑卡段拦截、高危批量脚本调用判定）。',
      '部分国内与海外合规编程工具自身服务协议亦随地区动态变动，确保本地配置完整匹配目标工具最新的服务可用区域说明。',
    ],
    dataStatus: 'measured',
    sources: ['主流大模型区域合规矩阵（OpenAI/Anthropic/Google）', 'Cloudflare / IPQS / Fraud Score 风控原理', 'IDE 与 CLI 工具代理通道测试规范'],
    sections: [
      {
        heading: '一、为什么能看 4K 视频却“带不动 AI 生产力”？四大技术需求门槛彻底拆解',
        body: [
          '在普通用户的直觉里，“网速好 = 一切海外应用都能秒用”。然而在实际使用大模型服务与现代 AI 编程助手时，恰恰相反：哪怕一条只有 15Mbps 的干净稳定链路往往完胜一条 800Mbps 但万人混用、天天跳区且频繁丢包的极速大水牛线。',
          '因为大语言模型服务相比普通看网页视频网站，背靠着远更昂贵的 GPU 推理算力与高严苛防滥用商业网关保护体系。以下四项才是决定你日常跟 AI 协作时到底顺不顺滑的核心基建基准：',
        ],
        table: {
          caption: '三大头部大模型及 AI 编程工具网络硬性需求横向对照基准表',
          headers: ['核心技术需求维度', 'OpenAI (ChatGPT / Codex)', 'Anthropic (Claude / Claude Code)', 'Google (Gemini / AI Studio)', 'AI IDE 助手（Cursor / Copilot）'],
          rows: [
            ['核心地区准入红线', '严禁港澳地区；新/日/美/台均良好开放', '极其严厉！首选**美国本土**、其次日/新/英；港澳及含混区极高危', '严禁港澳地区及已被“送中”定位 IP；美/日最稳，留意账号归属锁', '支持区广但高度关联底层调用的模型提供商实际节点规则'],
            ['对共享低质 IP 容忍度', '中等：高风险段易反复弹 Cloudflare 人机滑块或报错降速', '极低！高风险万人共抢垃圾共享 IP 极其容易触发永久 `Account Disabled`', '中高：主要看有没有混入高频国内定位导致整个节点 IP 被标注送中', '中高：极拥挤公共节点偶见接口并发限制 `Rate Limit` 提早触顶'],
            ['对中途切节点（IP 漂移）敏感度', '中度：切区易断正在流式输出代码框并提示刷新验证', '最高危级敏感！短时跨国家跳 IP 是最常见杀号导火索之一', '中度：若从支援区意外划入不支持区或送中节点当场直接中断报错', '高敏感：长上下文文件批量上传中断往往需要重头再走 Token 计费！'],
            ['协议与底层长连接依赖度', '重依赖 `SSE / WebSocket` 不断连；语音交互另强需低抖动 `UDP`', '高度依赖端到端长加密稳定性与本地终端 `CLI / TUN` 完整接管', '依赖干净完整的关联域组（googleapis / gstatic 同出同一出口）', '强依赖编辑器底层进程走 **`TUN 虚拟网卡` 或强 HTTP 代理**（不支持普通浏览器插件代理）'],
          ],
        },
      },
      {
        heading: '二、搭建零折腾、高抗封“全栈 AI 工作流专用网络规则组”实操指导',
        body: [
          '只要您在电脑/手机采用了支持开源标准规则框架的客户端（强烈建议选用基于 Mihomo 内核的 Clash Verge Rev / FlClash / Stash 或 sing-box 系的 Karing/Hiddify），花三分钟部署以下结构即可彻底解放日常开发和思考流：',
        ],
        orderedSteps: [
          '规则一：坚决践行“AI 与常规娱乐彻底物理分道扬镳”！把你机场列表分成截然不同的两套代理组：`🚀 日常加速`（只管网页与 4K 媒体，允许包含超低延迟香港节点并用自动测速动态挑最优）以及 `🤖 AI 核心生产组`（类型必须选 **手动固定选择 `select`**，彻底屏蔽剔除全部香港、澳门、0.1x 下载共享节点，只选进少数 3–5 个低丢包的新加坡、日本或美国节点）。',
          '规则二：全链路规则覆盖精准不缺漏！不要只针对一个 `chatgpt.com` 写分流规则而放任辅助登录域流向默认组！在配置规则覆写里引用社区维护完善的全部 AI 规则列表（确保 `openai.com`、`oaistatic.com`、`anthropic.com`、`claude.ai`、`gemini.google.com`、`generativelanguage.googleapis.com`、`cursor.sh`、`cursor.com`、`githubcopilot.com` 整捆进同一手选固定节点）。',
          '规则三：针对 Cursor / Windsurf / Claude Code 等本地编辑器和终端工具，**务必开启桌面端 `TUN 模式`（或至少明确配置好 HTTP_PROXY 并检查禁用 HTTP/2 降级冲突如 Cursor 常见 HTTP2 Error）**！许多新手浏览器畅游无阻，一打开 Cursor 问代码就卡在 `Connecting...`，十有八九是因为编辑器后台进程根本没去听浏览器的传统“系统代理”设置！',
          '规则四：死守“固定单选单点”原则并堵住系统级隐私缝隙！为工作主力 AI 账号手选定死一个延迟稳、低丢包的美西/日本/新加坡固定编号节点；开启客户端加密远端 DNS / Fake-IP；关闭浏览器会泄露出本地真 IP 的 WebRTC 通道；禁止用残缺双栈 IPv6 旁路漏出去问验证接口。',
        ],
      },
      {
        heading: '三、遇到 IDE（Cursor / VS Code Copilot / Antigravity /终端 Agent）连不上模型接口的三类独有排障技巧',
        body: [
          '桌面开发工具（IDE 与命令行 Agent）往往比网页版浏览器更加矫情，遇到网页能开 AI、代码编辑器却死活提示超时或 Connection Error 时，排查重点如下：',
        ],
        subheadings: [
          {
            title: '1. 编辑器进程不认系统代理（未开 TUN 导致的假连接失败）',
            body: [
              '以终端里的 `claude`、`codex` CLI 或部分用 Go/Rust/Node 底层直接拨号的网络库为例，它们不像 Chrome 会乖乖读取 Windows/macOS 系统面板勾选上的本地端口。此时最彻底省心的是在 Clash Verge Rev 里按管理员提权打开 **TUN 虚拟网卡增强模式**（同时在高级规则确认放行本地局域网 IP 段避免内网数据库失联）。',
            ],
          },
          {
            title: '2. Cursor 等编辑器常见的 `HTTP/2` 协议长连接复用断流报错',
            body: [
              '部分基于 Electron/Node 架构的 AI IDE 客户端默认强走 `HTTP/2` 多路复用流向后端大模型网关，一旦碰上某些跨境中转代理链路上中间网关丢包或者窗口超限 Reset，编辑器立刻弹出极度烦人的红色 Connection failed（有时伴随 `NGHTTP2` 报错）。在确认节点稳定的同时，可以在编辑器设置里搜索 `HTTP/2` 尝试勾开 **`Disable HTTP/2`** 回退至更宽容稳健的 HTTP/1.1 模式测试，或者切去另一条 TCP 底座稳定性极佳的 VLESS-Reality / Trojan IEPL 专线。',
            ],
          },
          {
            title: '3. 本地 `localhost` 与内网大模型微调接口（如 Ollama / vLLM）不要被 TUN 误拦截',
            body: [
              '在配置开发机的 TUN 模式时，务必确认规则第一条包含 `IP-CIDR,127.0.0.0/8,DIRECT,no-resolve` 及局域网全段 `DIRECT` 且勾选了系统回环免绕行，免得调用自己本机跑的本地模型测试环境也被吸进远程代理通道卡死。',
            ],
          },
        ],
      },
    ],
    liveModule: {
      type: 'service-matrix',
      slice: 'ai',
      heading: '四、站内全品牌数据库 AI 能力实证与风险限定汇总总表（真实库读出）',
      subtitle: '拉取数据库内所有记录有 ChatGPT / Claude / Gemini 实测结论或局限说明的品牌，供综合比较挑选非港稳定方案参考。',
    },
    pitfalls: [
      {
        myth: '“买一套价格越贵的商业全能机场，不用改任何分流设置直接开着默认全局就能把全部大模型喂饱且不封号”',
        reality: '绝对不能开着全盘默认「自动测速（url-test）」或随便拖进香港节点不设分流！哪怕再顶级、每 GB 再昂贵的机场，如果它默认排在最前列的永远是最低延迟 30ms 的香港入口、或者把你每几分钟因为波动从东京甩向新加坡，你的 Claude 与 Gemini 照样大概率爆地区拒访和跳风控告警！精细化分流隔离 AI 规则组的动作哪怕花一万块也替代不了你自己花三分钟在软件里点好设置。',
      },
      {
        myth: '“我的机场在各个测速网站上均亮着绿灯标榜支持解锁 ChatGPT/Claude，以后怎么狂跑并发自动化脚本都没问题”',
        reality: '代理测速工具所谓的“支持解锁”，绝大部分仅仅是用轻量脚本 `curl` 了一次首页或登陆接口看有没有立即返回 403 Deny 而已，它代表此刻该节点并未被一刀切拉黑，绝不代表它容许同一时间百来个匿名用户高强度轰炸、也不保护账号免受异常并发脚本检测导致的账单停权处理。高敏高频核心研发号永远优先使用低拥挤、独立固定非港稳线甚至个人链式独享出口落地。',
      },
    ],
    checklist: {
      title: '搭建全能型 AI 生产级网络基础设施六项必备 checklist',
      items: [
        '客户端设立专属 `🤖 AI 专用组` 并采用手动精选 `select` 策略（严格禁用自动跳跃与负载均衡）。',
        '彻底从 AI 候选节点名单剔除全部香港（HK）、澳门（MO）与高危被送中异常节点，核心锁在美西/日本/纯净新加坡。',
        '确认分流规则涵盖全系伴随域名（auth0/oaistatic/googleapis/anthropic/cursor 等全生态子域统一同行）。',
        '使用编程助手、命令行 CLI Agent 及桌面集成工具时，正常拉起管理员权限下的 **TUN 虚拟网卡增强模式**（保持局域网/localhost 正确直连）。',
        '彻底关闭或阻断导致泄密的本地残缺 IPv6 旁路及浏览器 WebRTC 真 IP 露出。',
        '高产核心工作付费账户坚决避免使用来历不明的超廉价百人共享水牛通道与乱七八糟共享密码合租账号。',
      ],
    },
    clusterLinks: [
      {
        groupName: '三大 AI 分项攻略、报错定位与原生网络深化阅读',
        items: [
          { title: 'ChatGPT 可用区域限制与 App/Web 差异详解', href: '/services/chatgpt/', badge: 'OpenAI', note: '看懂 2026 实测里香港节点对网页版与移动端究竟表现差在哪' },
          { title: 'Claude 极严防封策略与 CLI 环境调优指南', href: '/services/claude/', badge: 'Anthropic', note: '理解为何切国家必死号以及如何手选焊死固定出口与链式落地' },
          { title: 'Google Gemini 非支持区与送中排查大全', href: '/services/gemini/', badge: 'Google AI', note: '彻底解决地区禁用、账号属地锁及浏览器 IP 定位飘移问题' },
          { title: 'AI 服务连接全面失败快速排障定位流', href: '/services/ai-connection-failed/', badge: '排障核心', note: '打不开网页、白屏卡住或控制台报 Connection Refused 五分钟解' },
        ],
        plannedL3: ['Cursor 与 Windsurf 在国内跨网环境下关闭 HTTP/2 解决长对话卡死的图文设置教程', '如何用几块钱美金月费独立云搭配靠谱机场拉出“100% 专属洁净固定 AI 落地链式代理”实战'],
      },
    ],
    faq: [
      {
        q: '如果我日常就是写代码和问各种大模型为主，根本不看长视频追剧，选全库里哪档价格和服务结构最对胃口？',
        a: '纯高频文本 AI 加上文档查证，一个月实耗流量通常极其省（往往才 **15GB–45GB/月** 之间！）。所以你最核心需要的不是“几百 GB 流量”，而是“低丢包不中断 ＋ 稳健的日/新/美节点 ＋ 开放标准客户端允许配置隔离规则”。在站内数据库里，比如 2020 老牌沉淀可支持全套开放客户端的光速云（轻量百元档或极速月付版）、一翻云（主打 VLESS-Reality 物理专线及原生定位口径，支持第三方）以及具备真实实测图的极连云/光年梯（¥18 月付入门）/可信云/速界（¥25 月付，均明确坦诚提示 AI 限制边界）都极其契合逐步月试挑选！',
      },
      {
        q: '每次在家里换了一台电脑或重装浏览器再登进我的同一个 AI 主账号时，有必要彻底同步一样的地区和设定吗？',
        a: '是的，非常有帮助！尤其是在对风控高度敏感的 Claude 和某些风控严格的新建账号上，尽量在两台机器上同步导出一样的 Clash 配置文件模板，并人为在 AI 分组下拉手选定死完全一致的那一个节点编号（例如两台机器统统绑定同一个美西节点或东京节点），避免因为物理切换设备引发远端服务器检测到短时间两套大跨度洲际出口同时登录发出安全拦截。',
      },
      {
        q: '使用 AI 服务时如果经常遭遇 `Cloudflare Verify you are human` 无尽循环打圈验证过不去怎么搞？',
        a: '遇到无尽转圈认证过不了通常只有三个原因：第一是当前挑的那个共享节点本身在 Cloudflare 威胁数据库上黑名单评分已经炸掉，**直接切换同地区另一组编号靠后或冷门些的纯净节点**往往一换立消；第二是浏览器开着过于激进修改 User-Agent/屏蔽 Canvas 指纹的隐私插件反而被防护识别为异常爬虫，关掉奇怪伪装扩展用原生 Chrome 测试；第三检查电脑系统本地日期时间有没有和世界标准时间偏离好几分钟导致安全签名验证失效。',
      },
      {
        q: '在同一个软件里挂了好几个不同的 AI 订阅（比如一边问 ChatGPT、一边开 Cursor 补全代码、一边用 Claude Code 命令行），如何科学统筹机场选择？',
        a: '最稳健的工程配置原则是：**所有核心大模型资产统一集中在支持第三方开放标准端且非香港区节点充沛（含优质美国、日本与新加坡线池）的老牌专线品牌上面**（避免选那些总共只有十个节点且八个全挤在香港的小机场）。另外若工作强度极大，切记不要拿免费或者 5 元拥塞走量节点跑高频登录付费账户，每月投入 ¥18–¥25 的清晰实测专线（同时备好手选单点隔离分组规则）能够让整个开发流程体验几乎趋近原生本地开发体验！',
      },
      {
        q: '为什么打开了代理客户端的 TUN 模式依然有少数开发插件或 Python 脚本当中调用的海外 API 报错超时？',
        a: '部分特定运行环境（如 Docker Desktop 容器虚拟子网内部、WSL2 虚拟机默认不走宿主机普通系统代理或开启了严格自定 CA 校验导致 Python `requests/urllib3` 抓不到证书链，或者是局域网/公司强制拦截外部 DoH）容易与本地 TUN 产生小摩擦。碰到开发工具局部不通时先查两个点：① 验证在该终端里手动设上明确端口代理 `HTTP_PROXY=http://127.0.0.1:7897`（注意开启客户端 Allow LAN 如跨 WSL/Docker 边界）能不能直通；② 检查是不是系统防病毒软件在拦截终端脚本并发出站请求！',
      },
    ],
    related: [
      { title: 'AI 工具连不上报错统一诊断枢纽', href: '/services/ai-connection-failed/', tag: '排障入口' },
      { title: 'ChatGPT / OpenAI 可用性专题', href: '/services/chatgpt/', tag: 'ChatGPT' },
      { title: 'Claude 极严防封策略与架构', href: '/services/claude/', tag: 'Claude' },
      { title: 'Gemini 地区限制及防送中专题', href: '/services/gemini/', tag: 'Gemini' },
    ],
    showAffiliate: true,
    affiliateBrandId: 'guangsuyun',
  },
];
