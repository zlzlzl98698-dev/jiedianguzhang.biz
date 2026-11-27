import React, { useMemo, useState } from 'react';
import { ERROR_CODES } from '@/data/diagnostics/error-codes';
import { ALL_CLIENTS } from '@/data/clients/clients';

interface Props {
  mode: 'http-status' | 'error-codes' | 'client-compat' | 'checklist' | 'log-sanitizer';
}

const CHECKLIST_ITEMS = [
  { id: 'c1', text: '1. 关闭代理后，确认本机普通国内网站可正常打开（排除物理断网）。' },
  { id: 'c2', text: '2. 核对系统时间与标准北京/UTC时间误差在 30 秒以内（防 TLS/VMess 失效）。' },
  { id: 'c3', text: '3. 检查任务管理器或菜单栏，确保没有多个代理软件或游戏加速器同时抢占端口。' },
  { id: 'c4', text: '4. 登录机场官网面板核对剩余流量与有效期，并在客户端刷新一次最新订阅。' },
  { id: 'c5', text: '5. 关闭浏览器自带「安全 DNS (DoH)」，避免绕过 Clash/Mihomo 分流规则。' },
  { id: 'c6', text: '6. 至少切换 3 个不同地区节点并尝试切换手机 4G/5G 热点，区分本地宽带阻断还是节点问题。' },
];

export default function LookupWidget({ mode }: Props) {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('ALL');
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [rawLog, setRawLog] = useState(
    'time="2026-11-26T18:20:11+08:00" level=error msg="failed to fetch https://sub.example.com/api/v1/client/subscribe?token=abc123456789xyz ip=203.0.113.45 uuid=550e8400-e29b-41d4-a716-446655440000 password=MySecretPass99"'
  );

  const filteredErrors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ERROR_CODES.filter((item) => {
      if (mode === 'http-status' && item.category !== 'HTTP') return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
      );
    });
  }, [query, mode]);

  const filteredClients = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CLIENTS.filter((c) => {
      if (platform !== 'ALL' && !c.platforms.includes(platform as never)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.coreEngine.toLowerCase().includes(q) ||
        c.supportedProtocols.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [query, platform]);

  const sanitizedLog = useMemo(() => {
    return rawLog
      .replace(/(token|key|auth|secret|pwd|password)=([^\s&"']+)/gi, '$1=[REDACTED]')
      .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '[UUID-REDACTED]')
      .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, (ip) =>
        ip.startsWith('127.') || ip.startsWith('192.168.') || ip.startsWith('10.') ? ip : '[IP-REDACTED]'
      )
      .replace(/(https?:\/\/[^\s"'<>]+)\/subscribe\/[^\s"'<>]+/gi, '$1/subscribe/[TOKEN-REDACTED]');
  }, [rawLog]);

  if (mode === 'http-status' || mode === 'error-codes') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">
            {mode === 'http-status' ? '订阅 HTTP 状态码实时查询' : '网络错误代码与报错词典'}
          </h2>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入 403、timeout、refused、DNS..."
            className="w-full sm:w-72 rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredErrors.length === 0 ? (
            <div className="col-span-full text-sm text-slate-500 p-4 rounded-xl bg-slate-50 border border-slate-200">
              未匹配到该错误关键字，建议前往 <a href="/diagnose/" className="text-blue-700 underline">交互式故障诊断中心</a> 组合症状排查。
            </div>
          ) : (
            filteredErrors.map((err) => (
              <div key={err.code} className="rounded-xl border border-slate-200 p-4 bg-slate-50/50">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <code className="px-2 py-0.5 rounded bg-slate-900 text-sky-400 font-mono text-xs">{err.code}</code>
                  <span className="text-xs font-mono text-slate-500">{err.category}</span>
                </div>
                <div className="font-bold text-slate-900 text-sm mb-1">{err.title}</div>
                <p className="text-xs text-slate-600 mb-2">{err.meaning}</p>
                <div className="text-xs text-slate-800 bg-white p-2.5 rounded border border-slate-200 mb-2">
                  <strong>建议处置：</strong>{err.quickFix}
                </div>
                <a href={err.articleHref} className="text-xs font-semibold text-blue-700 hover:underline">深入排查指南 →</a>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (mode === 'client-compat') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">客户端协议与平台兼容性查询</h2>
          <div className="flex flex-wrap gap-2">
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="ALL">全部平台</option>
              <option value="Windows">Windows</option>
              <option value="Android">Android</option>
              <option value="iOS">iOS / iPadOS</option>
              <option value="macOS">macOS</option>
              <option value="Linux">Linux</option>
              <option value="OpenWrt">OpenWrt</option>
            </select>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜协议如 Hysteria 2、VLESS、Mihomo..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm w-60"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <th className="py-2.5 px-3">客户端</th>
                <th className="py-2.5 px-3">平台</th>
                <th className="py-2.5 px-3">底层内核</th>
                <th className="py-2.5 px-3">支持协议</th>
                <th className="py-2.5 px-3">订阅格式</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClients.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 font-semibold">
                    <a href={`/clients/${c.slug}/`} className="text-blue-700 hover:underline">{c.name}</a>
                  </td>
                  <td className="py-2.5 px-3 text-slate-600">{c.platforms.join(', ')}</td>
                  <td className="py-2.5 px-3 font-mono text-xs">{c.coreEngine}</td>
                  <td className="py-2.5 px-3 text-slate-700">{c.supportedProtocols.slice(0, 4).join(' / ')}</td>
                  <td className="py-2.5 px-3 text-slate-600">{c.configFormats[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (mode === 'checklist') {
    const doneCount = Object.values(checked).filter(Boolean).length;
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">断网自查六步核对清单</h2>
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200">
            已完成 {doneCount} / {CHECKLIST_ITEMS.length}
          </span>
        </div>
        <div className="space-y-2.5">
          {CHECKLIST_ITEMS.map((item) => (
            <label
              key={item.id}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                checked[item.id] ? 'bg-emerald-50/70 border-emerald-200 text-slate-500 line-through' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <input
                type="checkbox"
                checked={!!checked[item.id]}
                onChange={(e) => setChecked((prev) => ({ ...prev, [item.id]: e.target.checked }))}
                className="mt-1 rounded border-slate-300"
              />
              <span className="text-sm">{item.text}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900">客户端日志敏感信息本地脱敏工具</h2>
        <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
          100% 本地处理 · 不发送至任何服务器
        </span>
      </div>
      <p className="text-xs text-slate-600">
        向机场客服提交日志或社区求助前，先自动剥离订阅 Token、UUID、公网 IP 与密码参数，避免订阅被盗刷。
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">原始报错日志</label>
          <textarea
            rows={6}
            value={rawLog}
            onChange={(e) => setRawLog(e.target.value)}
            className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">脱敏后可安全分享的日志</label>
          <textarea
            rows={6}
            readOnly
            value={sanitizedLog}
            className="w-full rounded-xl border border-slate-200 bg-slate-900 text-emerald-300 p-3 font-mono text-xs"
          />
        </div>
      </div>
    </div>
  );
}
