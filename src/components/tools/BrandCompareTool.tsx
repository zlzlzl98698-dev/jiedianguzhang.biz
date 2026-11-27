import React, { useMemo, useState } from 'react';
import { ALL_BRANDS } from '@/data/brands';

export default function BrandCompareTool() {
  const [brandA, setBrandA] = useState('guangsuyun');
  const [brandB, setBrandB] = useState('muguang');
  const [brandC, setBrandC] = useState('xiaoming');

  const selected = useMemo(() => {
    return [brandA, brandB, brandC]
      .map((slug) => ALL_BRANDS.find((b) => b.slug === slug))
      .filter((b): b is NonNullable<typeof b> => Boolean(b));
  }, [brandA, brandB, brandC]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">多品牌参数与套餐交互对比工具</h2>
          <p className="text-xs text-slate-500 mt-0.5">从统一品牌数据源实时调取 32 家机场资料，对比线路、协议、客户端与数据状态。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: '对比品牌 A', val: brandA, set: setBrandA },
          { label: '对比品牌 B', val: brandB, set: setBrandB },
          { label: '对比品牌 C', val: brandC, set: setBrandC },
        ].map((slot) => (
          <div key={slot.label}>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{slot.label}</label>
            <select
              value={slot.val}
              onChange={(e) => slot.set(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              {ALL_BRANDS.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name} ({b.launchYear})
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="py-3 px-4 w-36">对比维度</th>
              {selected.map((b) => (
                <th key={b.slug} className="py-3 px-4 font-bold">{b.name}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">数据可信状态</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4 font-mono text-xs">{b.dataStatus}</td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">运营年份</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4">{b.launchYear}</td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">入门参考价格</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4 font-mono">{b.entrySummary}</td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">线路类型</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4">{b.lineTypes.join(' · ')}</td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">传输协议</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4">{b.protocols.join(' · ')}</td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">第三方订阅</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4">
                  {b.subscriptionSupport === 'both'
                    ? '支持自研+第三方订阅'
                    : b.subscriptionSupport === 'proprietary-only'
                      ? '仅限专属客户端'
                      : b.subscriptionSupport === 'third-party-only'
                        ? '支持第三方订阅'
                        : '待核实'}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">记录优惠码</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4 font-mono text-blue-700">{b.couponCode || '待核实'}</td>
              ))}
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold bg-slate-50">详情页入口</td>
              {selected.map((b) => (
                <td key={b.slug} className="py-3 px-4">
                  <a href={`/brands/${b.slug}/`} className="text-blue-700 font-semibold hover:underline">查看完整评测 →</a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
