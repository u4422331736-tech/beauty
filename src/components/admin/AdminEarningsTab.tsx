import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coins,
  Download,
  Info,
  Pencil,
  Plus,
  Store,
  Trash2,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  AffiliateOrder,
  AffiliateOrderStatus,
  Lang,
  Product,
  PromoCode,
  SiteSettings,
  TrafficChannel,
  UtmLink,
} from '../../types';
import { formatPrice, TRANSLATIONS } from '../../data/translations';
import {
  removeAffiliateOrder,
  saveAffiliateOrder,
} from '../../lib/firestoreService';

interface AdminEarningsTabProps {
  lang: Lang;
  orders: AffiliateOrder[];
  products: Product[];
  utmLinks?: UtmLink[];
  promoCodes?: PromoCode[];
  settings: SiteSettings;
  busy: boolean;
  setBusy: (b: boolean) => void;
  setStatusNotice: (msg: string) => void;
  onRefreshOrders: () => Promise<void>;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n\r;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export const AdminEarningsTab: React.FC<AdminEarningsTabProps> = ({
  lang,
  orders,
  products,
  utmLinks = [],
  promoCodes = [],
  settings,
  busy,
  setBusy,
  setStatusNotice,
  onRefreshOrders,
}) => {
  const t = TRANSLATIONS[lang];
  const eT = t.admin.earnings;
  const uT = t.admin.utmPromos;

  const defaultComm = settings.defaultCommissionPct ?? 7;
  const defaultConv = settings.estimatedConversionPct ?? 3.5;

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingCreatedAt, setEditingCreatedAt] = useState<unknown>(undefined);
  const [statusFilter, setStatusFilter] = useState<'all' | AffiliateOrderStatus>('all');

  const createEmptyOrder = (): Omit<AffiliateOrder, 'id' | 'createdAt' | 'updatedAt'> => ({
    orderDate: new Date().toISOString().slice(0, 10),
    storeName: 'Makeup',
    productId: '',
    productTitle: '',
    orderAmountUAH: 1200,
    orderAmountPLN: 125,
    commissionPct: defaultComm,
    earnedUAH: Math.round((1200 * defaultComm) / 100),
    earnedPLN: Math.round((125 * defaultComm) / 100),
    status: 'pending',
    sourceChannel: 'tiktok',
    utmCampaign: '',
    promoCode: '',
    note: '',
  });

  const [form, setForm] = useState(createEmptyOrder);

  const totalClicks = useMemo(
    () => products.reduce((sum, p) => sum + (Number(p.clicks) || 0), 0),
    [products]
  );

  const forecast = useMemo(() => {
    const avgPriceUAH =
      products.length > 0
        ? products.reduce((s, p) => s + (p.priceUAH || 0), 0) / products.length
        : 650;
    const avgPricePLN =
      products.length > 0
        ? products.reduce((s, p) => s + (p.pricePLN || 0), 0) / products.length
        : 70;
    const estOrders = (totalClicks * defaultConv) / 100;
    return {
      uah: Math.round(estOrders * avgPriceUAH * (defaultComm / 100)),
      pln: Math.round(estOrders * avgPricePLN * (defaultComm / 100)),
    };
  }, [products, totalClicks, defaultConv, defaultComm]);

  const totals = useMemo(() => {
    const acc = {
      confirmedUAH: 0,
      confirmedPLN: 0,
      pendingUAH: 0,
      pendingPLN: 0,
      paidUAH: 0,
      paidPLN: 0,
    };
    for (const o of orders) {
      if (o.status === 'confirmed') {
        acc.confirmedUAH += o.earnedUAH || 0;
        acc.confirmedPLN += o.earnedPLN || 0;
      } else if (o.status === 'paid') {
        acc.paidUAH += o.earnedUAH || 0;
        acc.paidPLN += o.earnedPLN || 0;
      } else {
        acc.pendingUAH += o.earnedUAH || 0;
        acc.pendingPLN += o.earnedPLN || 0;
      }
    }
    return acc;
  }, [orders]);

  const storeTotals = useMemo(() => {
    const map = new Map<string, { count: number; uah: number; pln: number }>();
    for (const o of orders) {
      const store = o.storeName || 'Other';
      const entry = map.get(store) || { count: 0, uah: 0, pln: 0 };
      entry.count += 1;
      entry.uah += o.earnedUAH || 0;
      entry.pln += o.earnedPLN || 0;
      map.set(store, entry);
    }
    return Array.from(map.entries())
      .map(([storeName, data]) => ({ storeName, ...data }))
      .sort((a, b) => b.uah - a.uah);
  }, [orders]);

  const filteredOrders = useMemo(
    () => (statusFilter === 'all' ? orders : orders.filter((o) => o.status === statusFilter)),
    [orders, statusFilter]
  );

  const openNew = () => {
    setEditingId(null);
    setEditingCreatedAt(undefined);
    setForm(createEmptyOrder());
    setShowForm(true);
  };

  const openEdit = (order: AffiliateOrder) => {
    setEditingId(order.id);
    setEditingCreatedAt(order.createdAt);
    setForm({
      orderDate: order.orderDate,
      storeName: order.storeName,
      productId: order.productId,
      productTitle: order.productTitle,
      orderAmountUAH: order.orderAmountUAH,
      orderAmountPLN: order.orderAmountPLN,
      commissionPct: order.commissionPct,
      earnedUAH: order.earnedUAH,
      earnedPLN: order.earnedPLN,
      status: order.status,
      sourceChannel: order.sourceChannel || 'direct',
      utmCampaign: order.utmCampaign || '',
      promoCode: order.promoCode || '',
      note: order.note,
    });
    setShowForm(true);
  };

  const handleSelectCatalogProduct = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) {
      setForm((prev) => ({ ...prev, productId: '' }));
      return;
    }
    setForm((prev) => {
      const uah = prod.priceUAH || prev.orderAmountUAH;
      const pln = prod.pricePLN || prev.orderAmountPLN;
      return {
        ...prev,
        productId: prod.id,
        storeName: prod.storeName || prev.storeName,
        productTitle: `${prod.brand} ${prod.name[lang]}`,
        orderAmountUAH: uah,
        orderAmountPLN: pln,
        earnedUAH: Math.round((uah * prev.commissionPct) / 100),
        earnedPLN: Math.round((pln * prev.commissionPct) / 100),
      };
    });
  };

  const updateAmounts = (uah: number, pln: number, pct: number) => {
    setForm((prev) => ({
      ...prev,
      orderAmountUAH: uah,
      orderAmountPLN: pln,
      commissionPct: pct,
      earnedUAH: Math.round((uah * pct) / 100),
      earnedPLN: Math.round((pln * pct) / 100),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      await saveAffiliateOrder(form, editingId || undefined, editingCreatedAt);
      await onRefreshOrders();
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving order');
    } finally {
      setBusy(false);
    }
  };

  const handleQuickStatus = async (order: AffiliateOrder, nextStatus: AffiliateOrderStatus) => {
    setBusy(true);
    try {
      const { id, createdAt, updatedAt, ...rest } = order;
      void updatedAt;
      await saveAffiliateOrder({ ...rest, status: nextStatus }, id, createdAt);
      await onRefreshOrders();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error updating status');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    try {
      await removeAffiliateOrder(id);
      await onRefreshOrders();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error deleting order');
    } finally {
      setBusy(false);
    }
  };

  const handleExportCsv = () => {
    const rows: (string | number)[][] = [
      [
        'Date',
        'Store',
        'Order Description',
        'Order UAH',
        'Order PLN',
        'Commission %',
        'Earned UAH',
        'Earned PLN',
        'Status',
        'Channel',
        'UTM Campaign',
        'Promo Code',
        'Note',
      ],
      ...orders.map((o) => [
        o.orderDate,
        o.storeName,
        o.productTitle,
        o.orderAmountUAH,
        o.orderAmountPLN,
        o.commissionPct,
        o.earnedUAH,
        o.earnedPLN,
        o.status,
        o.sourceChannel || '',
        o.utmCampaign || '',
        o.promoCode || '',
        o.note,
      ]),
    ];

    const csvContent =
      '\uFEFF' + rows.map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `syaivo-earnings-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const statusMeta = (status: AffiliateOrderStatus) => {
    if (status === 'paid') {
      return {
        label: eT.statusPaid,
        badgeClass: 'bg-[#E2F3E8] text-[#1F6B3B] border-[#B6E2C6]',
      };
    }
    if (status === 'confirmed') {
      return {
        label: eT.statusConfirmed,
        badgeClass: 'bg-[#EAE0FA] text-[#5B2D96] border-[#C9AEED]',
      };
    }
    return {
      label: eT.statusPending,
      badgeClass: 'bg-[#FDF4DF] text-[#8A5A12] border-[#EED9A4]',
    };
  };

  return (
    <div className="mt-8 space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#391D59]">{eT.title}</h2>
          <p className="text-sm text-[#6C5489] mt-1">{eT.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#C2A3EB] bg-[#F9F5FE] text-xs font-bold text-[#4F3173] hover:bg-[#E7D4FA] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{eT.exportOrdersCsv}</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{eT.addOrderBtn}</span>
          </button>
        </div>
      </div>

      {/* Helper Banner */}
      <div className="rounded-2xl bg-[#E7D7FA]/75 border border-[#CCAEEB] px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[#4F3173]">
        <Info className="w-4 h-4 text-[#743FB8] shrink-0 mt-0.5" />
        <p className="leading-relaxed">{eT.howItWorksHint}</p>
      </div>

      {/* 4 Revenue KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#6D4C94]">
            <span className="text-[11px] font-bold uppercase tracking-wider">{eT.kpiConfirmed}</span>
            <CheckCircle2 className="w-4 h-4 text-[#743FB8]" />
          </div>
          <p className="font-serif text-3xl text-[#391D59] mt-2 tabular-nums">
            {formatPrice(totals.confirmedUAH, totals.confirmedPLN, lang)}
          </p>
        </div>

        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#6D4C94]">
            <span className="text-[11px] font-bold uppercase tracking-wider">{eT.kpiPending}</span>
            <Clock className="w-4 h-4 text-[#9A6A1E]" />
          </div>
          <p className="font-serif text-3xl text-[#391D59] mt-2 tabular-nums">
            {formatPrice(totals.pendingUAH, totals.pendingPLN, lang)}
          </p>
        </div>

        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#6D4C94]">
            <span className="text-[11px] font-bold uppercase tracking-wider">{eT.kpiPaid}</span>
            <Wallet className="w-4 h-4 text-[#257942]" />
          </div>
          <p className="font-serif text-3xl text-[#257942] mt-2 tabular-nums">
            {formatPrice(totals.paidUAH, totals.paidPLN, lang)}
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#F4E9FE] to-[#E6D4FA] border border-[#BD9BE8] rounded-3xl p-5">
          <div className="flex items-center justify-between text-[#5B2D96]">
            <span className="text-[11px] font-bold uppercase tracking-wider">{eT.kpiForecast}</span>
            <TrendingUp className="w-4 h-4 text-[#743FB8]" />
          </div>
          <p className="font-serif text-3xl text-[#5B2D96] mt-2 tabular-nums">
            ≈ {formatPrice(forecast.uah, forecast.pln, lang)}
          </p>
          <p className="text-[11px] text-[#6D4C94] mt-1">
            {eT.forecastHint(totalClicks, defaultConv, defaultComm)}
          </p>
        </div>
      </div>

      {/* Add / Edit Order Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-[#F9F5FE] border border-[#BD9BE8] rounded-3xl p-6 sm:p-8 space-y-5 shadow-md"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#E5D6F7]">
            <h3 className="font-serif text-2xl text-[#391D59]">
              {editingId ? eT.editOrderTitle : eT.newOrderTitle}
            </h3>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#743FB8] text-white text-xs font-bold tabular-nums">
              <Coins className="w-3.5 h-3.5" />
              <span>
                {eT.calculatedPayout}: {formatPrice(form.earnedUAH, form.earnedPLN, lang)}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldDate}
              </label>
              <input
                type="date"
                required
                value={form.orderDate}
                onChange={(e) => setForm((prev) => ({ ...prev, orderDate: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldStore}
              </label>
              <input
                type="text"
                required
                value={form.storeName}
                onChange={(e) => setForm((prev) => ({ ...prev, storeName: e.target.value }))}
                placeholder="Makeup, Notino, iHerb..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldStatus}
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, status: e.target.value as AffiliateOrderStatus }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              >
                <option value="pending">{eT.statusPending}</option>
                <option value="confirmed">{eT.statusConfirmed}</option>
                <option value="paid">{eT.statusPaid}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldProduct}
              </label>
              <select
                value={form.productId}
                onChange={(e) => handleSelectCatalogProduct(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              >
                <option value="">—</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.brand} — {p.name[lang]} ({p.storeName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldCustomTitle}
              </label>
              <input
                type="text"
                required
                value={form.productTitle}
                onChange={(e) => setForm((prev) => ({ ...prev, productTitle: e.target.value }))}
                placeholder="COSRX + CeraVe..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldOrderUAH}
              </label>
              <input
                type="number"
                min={0}
                max={500000}
                value={form.orderAmountUAH}
                onChange={(e) =>
                  updateAmounts(
                    Number(e.target.value) || 0,
                    form.orderAmountPLN,
                    form.commissionPct
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldOrderPLN}
              </label>
              <input
                type="number"
                min={0}
                max={120000}
                value={form.orderAmountPLN}
                onChange={(e) =>
                  updateAmounts(
                    form.orderAmountUAH,
                    Number(e.target.value) || 0,
                    form.commissionPct
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {eT.fieldCommission}
              </label>
              <input
                type="number"
                step="0.5"
                min={0}
                max={50}
                value={form.commissionPct}
                onChange={(e) =>
                  updateAmounts(
                    form.orderAmountUAH,
                    form.orderAmountPLN,
                    Number(e.target.value) || 0
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {uT.fieldChannelOrder}
              </label>
              <select
                value={form.sourceChannel || 'direct'}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, sourceChannel: e.target.value as TrafficChannel }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              >
                <option value="tiktok">{uT.channels.tiktok}</option>
                <option value="instagram">{uT.channels.instagram}</option>
                <option value="telegram">{uT.channels.telegram}</option>
                <option value="youtube">{uT.channels.youtube}</option>
                <option value="direct">{uT.channels.direct}</option>
                <option value="other">{uT.channels.other}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {uT.fieldUtmOrder}
              </label>
              <select
                value={form.utmCampaign || ''}
                onChange={(e) => {
                  const slug = e.target.value;
                  const matched = utmLinks.find((l) => l.campaignSlug === slug);
                  setForm((prev) => ({
                    ...prev,
                    utmCampaign: slug,
                    sourceChannel: matched ? matched.source : prev.sourceChannel,
                    promoCode: matched && matched.promoCode ? matched.promoCode : prev.promoCode,
                  }));
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              >
                <option value="">—</option>
                {utmLinks.map((link) => (
                  <option key={link.id} value={link.campaignSlug}>
                    {link.campaignSlug} ({uT.channels[link.source]})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {uT.fieldPromoOrder}
              </label>
              <select
                value={form.promoCode || ''}
                onChange={(e) => setForm((prev) => ({ ...prev, promoCode: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              >
                <option value="">—</option>
                {promoCodes.map((p) => (
                  <option key={p.id} value={p.code}>
                    {p.code} ({p.storeName})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {eT.fieldNote}
            </label>
            <input
              type="text"
              value={form.note}
              onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            />
          </div>

          <div className="pt-4 border-t border-[#E5D6F7] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm font-medium text-[#5C437A] hover:bg-[#EFE6FA] cursor-pointer"
            >
              {t.admin.cancel}
            </button>
            <button
              type="submit"
              disabled={busy}
              className="px-6 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-sm font-medium hover:bg-[#5B2D96] cursor-pointer disabled:opacity-50"
            >
              {busy ? t.admin.saving : t.admin.save}
            </button>
          </div>
        </form>
      )}

      {/* Store Revenue Summary Strip */}
      {storeTotals.length > 0 && (
        <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#391D59] mb-3.5">
            <Store className="w-4 h-4 text-[#743FB8]" />
            <span>{eT.storeTotalsTitle}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {storeTotals.map((st) => (
              <div
                key={st.storeName}
                className="rounded-2xl bg-[#F1E6FC] border border-[#DCC7F5] px-4 py-3 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-bold text-[#391D59]">{st.storeName}</p>
                  <p className="text-[11px] text-[#6D4C94]">{st.count} ×</p>
                </div>
                <span className="text-base font-extrabold text-[#5B2D96] tabular-nums">
                  {formatPrice(st.uah, st.pln, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Ledger */}
      <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h3 className="text-base font-bold text-[#391D59]">{eT.ordersListTitle}</h3>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'pending', 'confirmed', 'paid'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#743FB8] text-white'
                    : 'bg-[#EFE6FA] text-[#5C437A] hover:bg-[#E2D1F7]'
                }`}
              >
                {st === 'all'
                  ? t.filters.all
                  : st === 'pending'
                    ? eT.statusPending
                    : st === 'confirmed'
                      ? eT.statusConfirmed
                      : eT.statusPaid}
              </button>
            ))}
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <p className="text-sm text-[#6C5489] py-6 text-center">{eT.emptyOrders}</p>
        ) : (
          <div className="space-y-3">
            {filteredOrders.map((order) => {
              const meta = statusMeta(order.status);
              return (
                <div
                  key={order.id}
                  className="rounded-2xl bg-white border border-[#E5D6F7] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-[#6D4C94] tabular-nums">
                        {order.orderDate}
                      </span>
                      <span className="font-extrabold text-[#743FB8]">{order.storeName}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      {order.sourceChannel && (
                        <span className="px-2 py-0.5 rounded-full bg-[#EFE6FA] text-[#5B2D96] text-[11px] font-bold">
                          {uT.channels[order.sourceChannel]}
                        </span>
                      )}
                      {order.promoCode && (
                        <span className="px-2 py-0.5 rounded-full bg-[#F5EEFE] border border-[#C9AEED] text-[#743FB8] font-mono text-[11px] font-bold">
                          {order.promoCode}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-[#391D59]">{order.productTitle}</p>
                    <p className="text-xs text-[#6C5489]">
                      {formatPrice(order.orderAmountUAH, order.orderAmountPLN, lang)} ×{' '}
                      {order.commissionPct}%
                      {order.note ? ` · ${order.note}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <span className="text-base font-extrabold text-[#5B2D96] tabular-nums mr-1">
                      +{formatPrice(order.earnedUAH, order.earnedPLN, lang)}
                    </span>

                    <select
                      disabled={busy}
                      value={order.status}
                      onChange={(e) =>
                        handleQuickStatus(order, e.target.value as AffiliateOrderStatus)
                      }
                      className="px-2.5 py-1.5 rounded-xl border border-[#D4BEF0] bg-[#F9F5FE] text-xs font-semibold text-[#391D59] cursor-pointer"
                    >
                      <option value="pending">{eT.statusPending}</option>
                      <option value="confirmed">{eT.statusConfirmed}</option>
                      <option value="paid">{eT.statusPaid}</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => openEdit(order)}
                      className="p-2 rounded-xl border border-[#D4BEF0] text-[#472B66] hover:bg-[#EFE6FA] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleDelete(order.id)}
                      className="p-2 rounded-xl border border-[#F0D5D5] text-[#8C3B3B] hover:bg-[#FDEFEF] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
