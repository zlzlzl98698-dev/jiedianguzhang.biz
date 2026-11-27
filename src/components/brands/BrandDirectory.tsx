import React, { useMemo, useState } from 'react';
import { ALL_BRANDS } from '@/data/brands';

export default function BrandDirectory() {
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'all' | 'tier1' | 'measured' | 'third-party' | 'proprietary'>('all');
  const [sortBy, setSortBy] = useState<'tier' | 'price'>('tier');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_BRANDS.filter((b) => {
      if (tierFilter === 'tier1' && b.promoTier !== 'primary' && b.promoTier !== 'tier1') return false;
      if (tierFilter === 'measured' && !b.speedtestImage) return false;
      if (tierFilter === 'third-party' && b.subscriptionSupport !== 'both' && b.subscriptionSupport !== 'third-party-only') return false;
      if (tierFilter === 'proprietary' && b.subscriptionSupport !== 'proprietary-only') return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.englishName.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.protocols.some((p) => p.toLowerCase().includes(q)) ||
        b.lineTypes.some((l) => l.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'price') {
      return [...list].sort((a, b) => {
        const minA = a.plans.length ? Math.min(...a.plans.map((p) => p.priceCny)) : 9999;
        const minB = b.plans.length ? Math.min(...b.plans.map((p) => p.priceCny)) : 9999;
        return minA - minB;
      });
    }
    return [...list].sort((a, b) => a.tierRank - b.tierRank);
  }, [query, tierFilter, sortBy]);

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: `全部品牌 (${ALL_BRANDS.length})` },
              { id: 'tier1', label: '第一推广梯队 (11)' },
              { id: 'measured', label: '含原始测速图' },
              { id: 'third-party', label: '支持第三方订阅' },
              { id: 'proprietary', label: '仅专属客户端' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id as typeof tierFilter)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  tierFilter === tab.id
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="筛选品牌名、VLESS、IEPL..."
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm w-56 focus:border-blue-600 focus:outline-none"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800"
            >
              <option value="tier">按档案与推广梯队排序</option>
              <option value="price">按最低标注套餐金额排序</option>
            </select>
          </div>
        </div>
        <div className="text-xs text-slate-500">
          提示：商业展示顺序（第一推广梯队）与客观实测状态分开标示；含有「待复核/历史档案」标签的品牌代表数据尚未更新至最新周期。
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
          <div className="text-base font-bold text-slate-900">未找到匹配的机场品牌档案</div>
          <p className="text-sm text-slate-500">请尝试清除搜索词或切换筛选条件查看全部 32 家品牌档案。</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTierFilter('all');
            }}
            className="mt-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold cursor-pointer"
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((brand) => (
            <article key={brand.brandId} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition-all flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    {brand.logo ? (
                      <img src={brand.logo} alt={`${brand.name} Logo`} width="44" height="44" className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0" />
                    ) : (
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-white text-sm shrink-0"
                        style={{ backgroundColor: brand.accentColor }}
                      >
                        {brand.name.slice(0, 2)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <a href={`/brands/${brand.slug}/`} className="font-bold text-slate-900 hover:text-blue-700 text-base truncate">
                          {brand.name}
                        </a>
                        {brand.promoTier === 'primary' && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-700 text-white rounded">主推</span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">{brand.launchYear}</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 shrink-0">
                    {brand.dataStatus}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-3">{brand.summary.replace(/`([^`]+)`/g, '$1')}</p>

                <div className="text-xs bg-slate-50 rounded-lg p-2.5 border border-slate-100 space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">入门参考：</span>
                    <span className="font-mono text-slate-800 text-right">{brand.entrySummary.replace(/`([^`]+)`/g, '$1')}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">订阅方式：</span>
                    <span className="text-slate-800">
                      {brand.subscriptionSupport === 'proprietary-only'
                        ? '仅专属客户端'
                        : brand.subscriptionSupport === 'both'
                          ? '自研+第三方订阅'
                          : brand.subscriptionSupport === 'third-party-only'
                            ? '第三方订阅'
                            : '待核实'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <a href={`/brands/${brand.slug}/`} className="text-xs sm:text-sm font-semibold text-blue-700 hover:underline">
                  查看评测与数据 →
                </a>
                {brand.affiliateUrl && (
                  <a
                    href={brand.affiliateUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener"
                    data-affiliate-brand={brand.brandId}
                    data-cta-pos="directory-card"
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-blue-700 hover:text-white text-slate-800 border border-slate-200 transition-colors"
                  >
                    注册入口
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
