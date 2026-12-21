import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BarChart3,
  Download,
  FileText,
  MousePointerClick,
  Store,
  TrendingUp,
} from 'lucide-react';
import { Article, Category, Lang, Product } from '../../types';
import { formatPrice, TRANSLATIONS } from '../../data/translations';

interface AdminAnalyticsTabProps {
  lang: Lang;
  articles: Article[];
  products: Product[];
}

interface StoreMetric {
  storeName: string;
  productCount: number;
  clicks: number;
  sharePct: number;
}

interface ArticleMetric {
  article: Article;
  linkedCount: number;
  clicks: number;
  avgClicks: number;
  topProduct: Product | null;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n\r;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export const AdminAnalyticsTab: React.FC<AdminAnalyticsTabProps> = ({
  lang,
  articles,
  products,
}) => {
  const t = TRANSLATIONS[lang];
  const aT = t.admin.analytics;

  const totalClicks = useMemo(
    () => products.reduce((sum, p) => sum + (Number(p.clicks) || 0), 0),
    [products]
  );

  const avgClicksPerProduct = useMemo(() => {
    if (products.length === 0) return '0.0';
    return (totalClicks / products.length).toFixed(1);
  }, [totalClicks, products.length]);

  const storeMetrics = useMemo<StoreMetric[]>(() => {
    const map = new Map<string, { productCount: number; clicks: number }>();
    for (const p of products) {
      const store = (p.storeName || 'Other').trim();
      const entry = map.get(store) || { productCount: 0, clicks: 0 };
      entry.productCount += 1;
      entry.clicks += Number(p.clicks) || 0;
      map.set(store, entry);
    }

    return Array.from(map.entries())
      .map(([storeName, data]) => ({
        storeName,
        productCount: data.productCount,
        clicks: data.clicks,
        sharePct: totalClicks > 0 ? Math.round((data.clicks / totalClicks) * 100) : 0,
      }))
      .sort((a, b) => b.clicks - a.clicks || b.productCount - a.productCount);
  }, [products, totalClicks]);

  const articleMetrics = useMemo<ArticleMetric[]>(() => {
    const productById = new Map(products.map((p) => [p.id, p]));
    return articles
      .map((article) => {
        const linked = (article.linkedProductIds || [])
          .map((id) => productById.get(id))
          .filter((p): p is Product => Boolean(p));
        const clicks = linked.reduce((sum, p) => sum + (Number(p.clicks) || 0), 0);
        const sortedLinked = [...linked].sort(
          (a, b) => (Number(b.clicks) || 0) - (Number(a.clicks) || 0)
        );
        return {
          article,
          linkedCount: linked.length,
          clicks,
          avgClicks: linked.length > 0 ? Math.round((clicks / linked.length) * 10) / 10 : 0,
          topProduct: sortedLinked[0] || null,
        };
      })
      .sort((a, b) => b.clicks - a.clicks);
  }, [articles, products]);

  const categoryMetrics = useMemo(() => {
    const cats: Category[] = ['face', 'body', 'hair'];
    return cats.map((cat) => {
      const list = products.filter((p) => p.category === cat);
      const clicks = list.reduce((sum, p) => sum + (Number(p.clicks) || 0), 0);
      const sharePct = totalClicks > 0 ? Math.round((clicks / totalClicks) * 100) : 0;
      return {
        category: cat,
        label: t.categories[cat],
        productCount: list.length,
        clicks,
        sharePct,
      };
    });
  }, [products, totalClicks, t.categories]);

  const topProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => (Number(b.clicks) || 0) - (Number(a.clicks) || 0))
        .slice(0, 5),
    [products]
  );

  const maxArticleClicks = useMemo(
    () => Math.max(1, ...articleMetrics.map((m) => m.clicks)),
    [articleMetrics]
  );

  const handleExportCsv = () => {
    const rows: (string | number)[][] = [
      ['Section', 'Name', 'Brand / Category', 'Store / Linked Count', 'Clicks', 'Share %'],
      ...storeMetrics.map((s) => [
        'Store',
        s.storeName,
        '',
        `${s.productCount} products`,
        s.clicks,
        `${s.sharePct}%`,
      ]),
      ...articleMetrics.map((m) => [
        'Article',
        m.article.title[lang],
        t.categories[m.article.category],
        `${m.linkedCount} linked products`,
        m.clicks,
        '',
      ]),
      ...products.map((p) => [
        'Product',
        p.name[lang],
        `${p.brand} (${t.categories[p.category]})`,
        p.storeName,
        Number(p.clicks) || 0,
        totalClicks > 0 ? `${Math.round(((Number(p.clicks) || 0) / totalClicks) * 100)}%` : '0%',
      ]),
    ];

    const csvContent =
      '\uFEFF' + rows.map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `syaivo-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const topStore = storeMetrics[0];
  const topArticle = articleMetrics[0];

  return (
    <div className="mt-8 space-y-8">
      {/* Header & Export CSV */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#391D59]">{aT.title}</h2>
          <p className="text-sm text-[#6C5489] mt-1">{aT.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
        >
          <Download className="w-4 h-4" />
          <span>{aT.exportCsv}</span>
        </button>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#6D4C94]">
            <span className="text-[11px] font-bold uppercase tracking-wider">{aT.activeStores}</span>
            <Store className="w-4 h-4 text-[#743FB8]" />
          </div>
          <p className="font-serif text-3xl text-[#391D59] mt-2 tabular-nums">
            {storeMetrics.length}
          </p>
        </div>

        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#6D4C94]">
            <span className="text-[11px] font-bold uppercase tracking-wider">{aT.topStore}</span>
            <Award className="w-4 h-4 text-[#743FB8]" />
          </div>
          <p className="text-lg font-bold text-[#391D59] mt-2 truncate">
            {topStore ? topStore.storeName : '—'}
          </p>
          {topStore && (
            <p className="text-xs text-[#743FB8] font-semibold mt-0.5 tabular-nums">
              {topStore.clicks} {aT.clicksUnit} ({topStore.sharePct}%)
            </p>
          )}
        </div>

        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#6D4C94]">
            <span className="text-[11px] font-bold uppercase tracking-wider">{aT.topArticle}</span>
            <FileText className="w-4 h-4 text-[#743FB8]" />
          </div>
          <p className="text-sm font-bold text-[#391D59] mt-2 line-clamp-2 leading-snug">
            {topArticle ? topArticle.article.title[lang] : '—'}
          </p>
          {topArticle && (
            <p className="text-xs text-[#743FB8] font-semibold mt-1 tabular-nums">
              {topArticle.clicks} {aT.clicksUnit}
            </p>
          )}
        </div>

        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#6D4C94]">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {aT.avgClicksPerProduct}
            </span>
            <TrendingUp className="w-4 h-4 text-[#743FB8]" />
          </div>
          <p className="font-serif text-3xl text-[#743FB8] mt-2 tabular-nums">
            {avgClicksPerProduct}
          </p>
        </div>
      </div>

      {/* Main Two-Column Analytics Breakdown: Stores + Articles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Store Breakdown */}
        <div className="lg:col-span-5 bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6">
          <div className="flex items-center gap-2 text-[#5B2D96]">
            <Store className="w-4 h-4" />
            <h3 className="text-base font-bold text-[#391D59]">{aT.storesTitle}</h3>
          </div>
          <p className="text-xs text-[#6C5489] mt-1">{aT.storesSubtitle}</p>

          <div className="mt-5 space-y-4">
            {storeMetrics.length === 0 ? (
              <p className="text-sm text-[#6C5489]">{aT.noData}</p>
            ) : (
              storeMetrics.map((store) => (
                <div
                  key={store.storeName}
                  className="p-4 rounded-2xl bg-[#F2E9FC] border border-[#DCC7F5]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#391D59]">{store.storeName}</p>
                      <p className="text-xs text-[#6D4C94]">
                        {aT.productsCount(store.productCount)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-extrabold text-[#5B2D96] tabular-nums">
                        {store.clicks}
                      </p>
                      <p className="text-[11px] text-[#6D4C94] tabular-nums">
                        {store.sharePct}% {aT.shareLabel}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-[#DFCEF7] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(4, store.sharePct)}%` }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#8E59CF] to-[#6832AD]"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Article Breakdown */}
        <div className="lg:col-span-7 bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6">
          <div className="flex items-center gap-2 text-[#5B2D96]">
            <BarChart3 className="w-4 h-4" />
            <h3 className="text-base font-bold text-[#391D59]">{aT.articlesTitle}</h3>
          </div>
          <p className="text-xs text-[#6C5489] mt-1">{aT.articlesSubtitle}</p>

          <div className="mt-5 space-y-4">
            {articleMetrics.length === 0 ? (
              <p className="text-sm text-[#6C5489]">{aT.noData}</p>
            ) : (
              articleMetrics.map((item) => {
                const barWidth = Math.round((item.clicks / maxArticleClicks) * 100);
                return (
                  <div
                    key={item.article.id}
                    className="p-4 rounded-2xl bg-[#F2E9FC] border border-[#DCC7F5]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#743FB8]">
                          {t.categories[item.article.category]} · {aT.linkedCount(item.linkedCount)}
                        </span>
                        <h4 className="text-sm font-bold text-[#391D59] mt-0.5 leading-snug">
                          {item.article.title[lang]}
                        </h4>
                        {item.topProduct && (
                          <p className="text-xs text-[#6C5489] mt-1">
                            {aT.topProductInArticle}:{' '}
                            <span className="font-semibold text-[#4F3173]">
                              {item.topProduct.brand} {item.topProduct.name[lang]}
                            </span>{' '}
                            ({item.topProduct.clicks || 0})
                          </p>
                        )}
                      </div>
                      <div className="sm:text-right shrink-0">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#743FB8] text-white text-xs font-bold tabular-nums">
                          <MousePointerClick className="w-3.5 h-3.5" />
                          <span>{item.clicks}</span>
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 h-2 rounded-full bg-[#DFCEF7] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(4, barWidth)}%` }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-[#743FB8]"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Categories + Top 5 Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6">
          <h3 className="text-base font-bold text-[#391D59]">{aT.categoriesTitle}</h3>
          <div className="mt-4 space-y-3.5">
            {categoryMetrics.map((cat) => (
              <div key={cat.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#391D59]">
                    {cat.label}{' '}
                    <span className="text-[#6D4C94] font-normal">
                      ({aT.productsCount(cat.productCount)})
                    </span>
                  </span>
                  <span className="text-[#5B2D96] font-bold tabular-nums">
                    {cat.clicks} ({cat.sharePct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#E5D3F8] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#743FB8] transition-all duration-500"
                    style={{ width: `${Math.max(4, cat.sharePct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6">
          <h3 className="text-base font-bold text-[#391D59]">{aT.topProductsTitle}</h3>
          <div className="mt-4 divide-y divide-[#E5D3F8]">
            {topProducts.map((product, index) => (
              <div
                key={product.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#E5D3F8] text-[#5B2D96] text-xs font-extrabold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#391D59] truncate">
                      {product.brand} · {product.name[lang]}
                    </p>
                    <p className="text-[11px] text-[#6D4C94]">
                      {product.storeName} · {formatPrice(product.priceUAH, product.pricePLN, lang)}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#743FB8] tabular-nums shrink-0">
                  <MousePointerClick className="w-3.5 h-3.5" />
                  <span>{product.clicks || 0}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
