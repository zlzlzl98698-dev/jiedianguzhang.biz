import React, { useMemo, useState } from 'react';
import rulesData from '@/data/diagnostics/rules.json';

interface MatchCriteria {
  os?: string[];
  client?: string[];
  symptom?: string[];
  scope?: string[];
  localNet?: string[];
  subError?: string[];
  errorCode?: string[];
  timing?: string[];
}

interface Scenario {
  id: string;
  priority: number;
  match: MatchCriteria;
  title: string;
  severity: string;
  causes: string[];
  evidence: string;
  checks: string[];
  solutions: string[];
  articles: { title: string; href: string }[];
  contactProvider: string;
  needBackup: boolean;
}

const CLIENT_GUIDE_MAP: Record<string, { title: string; href: string }> = {
  'clash-verge-rev': { title: 'Clash Verge Rev 实体档案与排障', href: '/clients/clash-verge-rev/' },
  v2rayn: { title: 'v2rayN 客户端指南', href: '/clients/v2rayn/' },
  shadowrocket: { title: 'Shadowrocket (小火箭) 使用指南', href: '/clients/shadowrocket/' },
  v2rayng: { title: 'v2rayNG 安卓端说明', href: '/clients/v2rayng/' },
  flclash: { title: 'FlClash / Mihomo 指南', href: '/clients/flclash/' },
  hiddify: { title: 'Hiddify / Karing / sing-box 指南', href: '/clients/hiddify/' },
  openclash: { title: 'OpenClash 软路由排查', href: '/clients/openclash/' },
  proprietary: { title: '专属客户端与第三方订阅差异说明', href: '/brands/clients/' },
};

export default function DiagnosticWizard() {
  const [os, setOs] = useState('windows');
  const [client, setClient] = useState('clash-verge-rev');
  const [symptom, setSymptom] = useState('all-timeout');
  const [scope, setScope] = useState('all');
  const [localNet, setLocalNet] = useState('normal');
  const [subError, setSubError] = useState('none');
  const [errorCode, setErrorCode] = useState('none');
  const [timing, setTiming] = useState('sudden-all-day');
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => {
    const selection: Record<string, string> = {
      os,
      client,
      symptom,
      scope,
      localNet,
      subError,
      errorCode,
      timing,
    };

    const matched = (rulesData.scenarios as Scenario[])
      .filter((scenario) => {
        const entries = Object.entries(scenario.match) as [keyof MatchCriteria, string[] | undefined][];
        return entries.every(([key, values]) => {
          if (!values || values.length === 0) return true;
          return values.includes(selection[key]);
        });
      })
      .sort((a, b) => b.priority - a.priority);

    const primary = matched[0] || rulesData.defaultScenario;
    const clientGuide = CLIENT_GUIDE_MAP[client] || CLIENT_GUIDE_MAP['clash-verge-rev'];

    return { primary, clientGuide };
  }, [os, client, symptom, scope, localNet, subError, errorCode, timing]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-blue-700 font-semibold">8-Step Local Diagnostic Engine</span>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">依次选择当前设备与故障症状</h2>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
            纯浏览器本地推理 · 零数据上传
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="diag-os" className="block text-sm font-semibold text-slate-800 mb-1.5">
              1. 使用设备及操作系统
            </label>
            <select
              id="diag-os"
              value={os}
              onChange={(e) => setOs(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.os.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="diag-client" className="block text-sm font-semibold text-slate-800 mb-1.5">
              2. 当前使用的客户端软件
            </label>
            <select
              id="diag-client"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.client.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="diag-symptom" className="block text-sm font-semibold text-slate-800 mb-1.5">
              3. 遇到的主要故障症状
            </label>
            <select
              id="diag-symptom"
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.symptom.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="diag-scope" className="block text-sm font-semibold text-slate-800 mb-1.5">
              4. 是否所有节点均出现问题
            </label>
            <select
              id="diag-scope"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.scope.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="diag-localnet" className="block text-sm font-semibold text-slate-800 mb-1.5">
              5. 关闭代理后普通国内网站是否正常
            </label>
            <select
              id="diag-localnet"
              value={localNet}
              onChange={(e) => setLocalNet(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.localNet.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="diag-sub" className="block text-sm font-semibold text-slate-800 mb-1.5">
              6. 是否存在订阅更新错误
            </label>
            <select
              id="diag-sub"
              value={subError}
              onChange={(e) => setSubError(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.subError.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="diag-code" className="block text-sm font-semibold text-slate-800 mb-1.5">
              7. 日志或界面是否出现明确错误代码
            </label>
            <select
              id="diag-code"
              value={errorCode}
              onChange={(e) => setErrorCode(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.errorCode.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="diag-timing" className="block text-sm font-semibold text-slate-800 mb-1.5">
              8. 故障出现时间及持续情况
            </label>
            <select
              id="diag-timing"
              value={timing}
              onChange={(e) => setTiming(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {rulesData.steps.timing.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-500 max-w-xl">{rulesData.privacyNotice}</p>
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            生成本地诊断建议报告
          </button>
        </div>
      </div>

      {/* Diagnostic Report Output */}
      <div className="rounded-2xl border border-slate-200 bg-slate-900 text-slate-100 p-5 sm:p-8 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-800">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
              {submitted ? 'Diagnostic Report Generated' : 'Live Diagnostic Preview'}
            </span>
            <h3 className="text-xl font-bold text-white mt-0.5">{result.primary.title}</h3>
          </div>
          <span className="px-2.5 py-1 rounded text-xs font-mono bg-amber-950/80 text-amber-300 border border-amber-800">
            辅助判断 · 非实机探测
          </span>
        </div>

        <div className="mb-5 rounded-xl bg-slate-950/70 border border-slate-800 p-4 text-xs sm:text-sm text-slate-300">
          <strong className="text-white">判断依据：</strong>{result.primary.evidence}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
            <h4 className="text-sm font-bold text-sky-300 mb-2.5">可能原因</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-200 list-disc pl-4">
              {result.primary.causes.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
            <h4 className="text-sm font-bold text-emerald-300 mb-2.5">优先检查项目（按序执行）</h4>
            <ol className="space-y-2 text-xs sm:text-sm text-slate-200 list-decimal pl-4">
              {result.primary.checks.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4 mb-6">
          <h4 className="text-sm font-bold text-white mb-2.5">建议解决方法</h4>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-200 list-disc pl-4">
            {result.primary.solutions.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-xs sm:text-sm">
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
            <div className="font-bold text-white mb-1">是否需要联系当前服务商？</div>
            <p className="text-slate-300">{result.primary.contactProvider}</p>
          </div>
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
            <div className="font-bold text-white mb-1">是否有必要比较备用服务？</div>
            <p className="text-slate-300">
              {result.primary.needBackup
                ? '建议准备低成本不限时或异构线路备用服务（如排查后确认是服务商全线波动或长期拥塞，可先对比品牌评测与套餐）。'
                : '当前故障主要集中在本地系统设置、端口或账户状态，先完成本机排查即可，无需立即更换服务商。'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
          <a
            href={result.clientGuide.href}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs sm:text-sm font-medium text-white transition-colors"
          >
            {result.clientGuide.title} →
          </a>
          {result.primary.articles.map((art) => (
            <a
              key={art.href}
              href={art.href}
              className="px-3.5 py-2 rounded-lg bg-blue-900/50 hover:bg-blue-800/70 border border-blue-700 text-xs sm:text-sm font-medium text-sky-200 transition-colors"
            >
              {art.title} →
            </a>
          ))}
          {result.primary.needBackup && (
            <a
              href="/brands/guangsuyun/"
              className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              查看主推方案：光速云实测档案 →
            </a>
          )}
        </div>

        <p className="mt-4 text-[11px] text-slate-400">{rulesData.disclaimer}</p>
      </div>
    </div>
  );
}
