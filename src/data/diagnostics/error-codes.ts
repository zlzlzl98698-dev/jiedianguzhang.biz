export interface ErrorCodeEntry {
  code: string;
  category: 'HTTP' | 'TCP/TLS' | 'DNS' | 'Client';
  title: string;
  meaning: string;
  commonCauses: string[];
  quickFix: string;
  articleHref: string;
}

export const ERROR_CODES: ErrorCodeEntry[] = [
  {
    code: 'HTTP 200 (0 Nodes)',
    category: 'HTTP',
    title: '订阅返回 200 但解析节点数为零',
    meaning: '服务器成功响应请求，但返回内容不包含当前客户端能识别的节点数据。',
    commonCauses: ['套餐到期或流量用尽后面板返回提示文本', '把 Clash YAML 链接填进仅支持 Base64 的软件', '节点使用了旧版客户端不支持的 Hy2/Reality 协议'],
    quickFix: '登录官网确认流量与期限，升级客户端并核对订阅格式参数。',
    articleHref: '/troubleshooting/subscription-http-200-empty/',
  },
  {
    code: 'HTTP 403',
    category: 'HTTP',
    title: 'Forbidden（拒绝访问）',
    meaning: '订阅服务器或前端防火墙（如 Cloudflare）拒绝了本次拉取请求。',
    commonCauses: ['请求频率过高触发频控', '客户端 User-Agent 被规则拦截', '当前出口 IP 处于受限名单'],
    quickFix: '更换订阅请求 User-Agent，或间隔数分钟后通过代理重试。',
    articleHref: '/troubleshooting/subscription-403/',
  },
  {
    code: 'HTTP 404',
    category: 'HTTP',
    title: 'Not Found（订阅地址不存在）',
    meaning: '当前请求的订阅路径或 Token 在服务端已失效。',
    commonCauses: ['在面板重置了订阅链接导致旧 Token 作废', '服务商迁移了订阅域名', '复制链接时截断了末尾字符'],
    quickFix: '重新登录服务商官网面板复制最新完整订阅链接。',
    articleHref: '/troubleshooting/subscription-404/',
  },
  {
    code: 'HTTP 502 / 504',
    category: 'HTTP',
    title: 'Bad Gateway / Gateway Timeout',
    meaning: '反向代理收到上游订阅面板无响应或超时。',
    commonCauses: ['服务商面板后端正在重启、更新或短暂过载', '订阅转换后端服务器故障'],
    quickFix: '等待 15 分钟观察官网公告；若使用第三方订阅转换，改用官网原生态订阅地址。',
    articleHref: '/troubleshooting/subscription-502/',
  },
  {
    code: 'Connection refused',
    category: 'TCP/TLS',
    title: '目标端口主动拒绝连接',
    meaning: '数据包到达目标地址但对应端口没有监听进程或被本地防火墙拦截。',
    commonCauses: ['浏览器配置的代理端口（如 7890）与客户端实际监听端口不一致', '代理内核未成功启动却开启了系统代理', '服务端节点端口临时关闭'],
    quickFix: '核对客户端混合端口是否与系统代理端口一致，确认内核已正常启动。',
    articleHref: '/troubleshooting/connection-refused/',
  },
  {
    code: 'Connection reset / EOF',
    category: 'TCP/TLS',
    title: '连接被对端或中间网络重置',
    meaning: 'TCP 会话建立后收到 RST 包或连接意外终止。',
    commonCauses: ['传输特征被中间网络设备阻断', '服务器端强制踢出超设备数并发连接', 'TLS 参数/SNI 配置错误'],
    quickFix: '检查设备数是否超限，更新订阅并切换其他传输协议或入口节点。',
    articleHref: '/troubleshooting/connection-reset/',
  },
  {
    code: 'i/o timeout',
    category: 'TCP/TLS',
    title: '网络读写超时',
    meaning: '等待目标服务器回包超过预设时间仍无任何响应。',
    commonCauses: ['本机断网或运营商路由丢包严重', '节点服务器宕机或入口 IP 不可达', '本机时间错误导致握手异常等待'],
    quickFix: '同步系统时间、切手机热点测试并对比多个不同地区节点。',
    articleHref: '/troubleshooting/connection-timeout/',
  },
  {
    code: 'TLS handshake timeout',
    category: 'TCP/TLS',
    title: 'TLS 安全握手超时或失败',
    meaning: '建立加密通道前未能完成证书交换与密钥协商。',
    commonCauses: ['本机系统时间偏差大于 90 秒', 'SNI 域名受干扰或节点 TLS 证书过期', '网络中间存在 HTTPS 劫持'],
    quickFix: '先自动同步操作系统时钟，再确认是否本地校园网/公司网存在 HTTPS 拦截。',
    articleHref: '/troubleshooting/tls-handshake-failed/',
  },
  {
    code: 'NXDOMAIN / DNS Failed',
    category: 'DNS',
    title: '域名解析失败',
    meaning: 'DNS 服务器无法将目标域名解析为有效 IP 地址。',
    commonCauses: ['客户端配置了不可用的上游 DoH/DNS 服务器', '浏览器安全 DNS 与 Clash Fake-IP 冲突', '本地网卡 DNS 设置残留'],
    quickFix: '关闭浏览器安全 DNS，检查客户端 DNS 上游可达性并刷新系统 DNS 缓存。',
    articleHref: '/troubleshooting/dns-error/',
  },
  {
    code: 'Address already in use',
    category: 'Client',
    title: '本地监听端口被占用',
    meaning: '代理内核试图绑定 7890/7897/10808 等本地端口时被另一进程抢占。',
    commonCauses: ['同时开启两个代理软件', '旧版代理内核崩溃未完全退出', '其他软件占用了相同端口'],
    quickFix: '结束重复代理进程或将客户端混合端口更改为 17890 等高位端口。',
    articleHref: '/troubleshooting/port-conflict/',
  },
];
