import React, { useState } from 'react';

interface Props {
  mode: 'traffic' | 'monthly-cost' | 'cost-per-gb' | 'multiplier' | 'bandwidth';
}

export default function CalculatorWidget({ mode }: Props) {
  // Traffic calculator state
  const [hours1080p, setHours1080p] = useState(1.5);
  const [hours4k, setHours4k] = useState(0.3);
  const [aiQueries, setAiQueries] = useState(60);
  const [cloudSyncGb, setCloudSyncGb] = useState(10);

  // Cost calculators state
  const [price, setPrice] = useState(99);
  const [months, setMonths] = useState(12);
  const [discountPct, setDiscountPct] = useState(100);
  const [trafficGb, setTrafficGb] = useState(69);
  const [isAnnualMonthlyReset, setIsAnnualMonthlyReset] = useState(true);

  // Multiplier state
  const [baseTrafficGb, setBaseTrafficGb] = useState(100);
  const [multiplier, setMultiplier] = useState(2);

  // Bandwidth converter state
  const [mbps, setMbps] = useState(500);
  const [mbs, setMbs] = useState(62.5);

  if (mode === 'traffic') {
    const monthlyVideoGb = (hours1080p * 1.5 + hours4k * 7.0) * 30;
    const monthlyWebAiGb = (aiQueries * 0.004) * 30 + 8;
    const totalGb = Math.round(monthlyVideoGb + monthlyWebAiGb + cloudSyncGb);

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900">月度代理流量消耗估算器</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">每日 1080P 流媒体时长（小时）</label>
            <input type="number" min="0" step="0.5" value={hours1080p} onChange={(e) => setHours1080p(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">每日 4K 超清流媒体时长（小时）</label>
            <input type="number" min="0" step="0.5" value={hours4k} onChange={(e) => setHours4k(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">每日 AI 对话 / 网页查阅次数</label>
            <input type="number" min="0" step="10" value={aiQueries} onChange={(e) => setAiQueries(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">每月代码拉取 / 网盘同步等下载量（GB）</label>
            <input type="number" min="0" step="5" value={cloudSyncGb} onChange={(e) => setCloudSyncGb(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
        </div>
        <div className="rounded-xl bg-slate-900 text-white p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-sky-400">ESTIMATED MONTHLY TRAFFIC (1x 倍率)</div>
            <div className="text-3xl font-bold font-mono mt-1">{totalGb} GB / 月</div>
          </div>
          <div className="text-xs text-slate-300 max-w-sm">
            建议选购档位：{totalGb <= 60 ? '60–80GB 轻量年付档即可' : totalGb <= 150 ? '建议 150GB–200GB 标准月付档' : '建议 300GB 以上中高流量档'}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'monthly-cost') {
    const effectiveTotal = price * (discountPct / 100);
    const monthlyCost = months > 0 ? (effectiveTotal / months).toFixed(2) : '0.00';
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900">套餐折合月均成本计算器</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">套餐总价（元）</label>
            <input type="number" min="1" step="1" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">付费周期（月数，年付填 12）</label>
            <input type="number" min="1" step="1" value={months} onChange={(e) => setMonths(Number(e.target.value) || 1)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">优惠码折扣（%）例如 8折填 80</label>
            <input type="number" min="10" max="100" step="5" value={discountPct} onChange={(e) => setDiscountPct(Number(e.target.value) || 100)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
        </div>
        <div className="rounded-xl bg-slate-900 text-white p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="text-xs font-mono text-sky-400">折后实际总支付</div>
            <div className="text-2xl font-bold font-mono mt-1">¥{effectiveTotal.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs font-mono text-emerald-400">折合月均成本（非月付单价）</div>
            <div className="text-2xl font-bold font-mono mt-1">¥{monthlyCost} / 月</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'cost-per-gb') {
    const totalAvailableGb = isAnnualMonthlyReset ? trafficGb * months : trafficGb;
    const perGb = totalAvailableGb > 0 ? (price / totalAvailableGb).toFixed(3) : '0.000';
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900">每 GB 真实流量单价计算器</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">支付金额（元）</label>
            <input type="number" min="1" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">标称流量（GB）</label>
            <input type="number" min="1" value={trafficGb} onChange={(e) => setTrafficGb(Number(e.target.value) || 1)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">周期月数（一次性包填 1）</label>
            <input type="number" min="1" value={months} onChange={(e) => setMonths(Number(e.target.value) || 1)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
          <input type="checkbox" checked={isAnnualMonthlyReset} onChange={(e) => setIsAnnualMonthlyReset(e.target.checked)} className="rounded border-slate-300" />
          <span>按月重置流量（例如年付 ¥99 每月 69GB 勾选此项；一次性包或不按月重置取消勾选）</span>
        </label>
        <div className="rounded-xl bg-slate-900 text-white p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-sky-400">周期总可用上限</div>
            <div className="text-2xl font-bold font-mono">{totalAvailableGb} GB</div>
          </div>
          <div>
            <div className="text-xs font-mono text-emerald-400">每 GB 核算成本</div>
            <div className="text-2xl font-bold font-mono">¥{perGb} / GB</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'multiplier') {
    const actualUsable = multiplier > 0 ? (baseTrafficGb / multiplier).toFixed(1) : '0';
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900">节点倍率实际可用流量计算器</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">套餐剩余流量（GB）</label>
            <input type="number" min="1" value={baseTrafficGb} onChange={(e) => setBaseTrafficGb(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">所选节点倍率（如 0.5 / 1 / 2 / 5）</label>
            <input type="number" min="0.1" step="0.1" value={multiplier} onChange={(e) => setMultiplier(Number(e.target.value) || 1)} className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
          </div>
        </div>
        <div className="rounded-xl bg-slate-900 text-white p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-sky-400">REAL DATA TRANSFER CAPACITY</div>
            <div className="text-3xl font-bold font-mono mt-1">{actualUsable} GB 真实传输量</div>
          </div>
          <p className="text-xs text-slate-300 max-w-sm">
            当节点标注 {multiplier}x 倍率时，您实际下载 10GB 文件将从套餐中扣除 {(10 * multiplier).toFixed(1)}GB 账面流量。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
      <h2 className="text-lg font-bold text-slate-900">网络速率 Mbps 与 MB/s 双向换算</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">带宽速率（Mbps / 兆比特每秒）</label>
          <input
            type="number"
            min="0"
            value={mbps}
            onChange={(e) => {
              const v = Number(e.target.value) || 0;
              setMbps(v);
              setMbs(Number((v / 8).toFixed(2)));
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">文件下载速度（MB/s / 兆字节每秒）</label>
          <input
            type="number"
            min="0"
            value={mbs}
            onChange={(e) => {
              const v = Number(e.target.value) || 0;
              setMbs(v);
              setMbps(Number((v * 8).toFixed(1)));
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
          />
        </div>
      </div>
      <div className="rounded-xl bg-slate-900 text-white p-4 text-xs sm:text-sm font-mono">
        换算关系：1 Byte = 8 bits · {mbps} Mbps 理论下载峰值 = {mbs} MB/s（实测中扣除协议开销通常约为 {(mbs * 0.88).toFixed(1)} MB/s）
      </div>
    </div>
  );
}
