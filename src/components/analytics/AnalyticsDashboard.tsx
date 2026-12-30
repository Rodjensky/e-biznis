'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  ShoppingCart,
  PieChart as PieChartIcon,
  Globe,
  Store,
  Tag
  ,Activity
  ,AlertTriangle
  ,Package
  ,ArrowUpRight
  ,CalendarDays
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

export const AnalyticsDashboard: React.FC = () => {
  const { formatMoney, products, orders, customers, business, locations } = useBusiness();

  const [analysisPeriod, setAnalysisPeriod] = useState<'all' | 'today' | 'week' | 'month' | 'quarter' | 'year'>('all');

  const isWithinPeriod = (createdAt: string) => {
    if (analysisPeriod === 'all') return true;
    const orderDate = new Date(createdAt);
    if (Number.isNaN(orderDate.getTime())) return false;
    const now = new Date();
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    if (analysisPeriod === 'today') return orderDate >= start;
    if (analysisPeriod === 'week') start.setDate(start.getDate() - 6);
    if (analysisPeriod === 'month') start.setDate(1);
    if (analysisPeriod === 'quarter') start.setMonth(Math.floor(now.getMonth() / 3) * 3, 1);
    if (analysisPeriod === 'year') start.setMonth(0, 1);
    return orderDate >= start;
  };

  const validOrders = orders.filter((o) => o.status !== 'cancelled' && isWithinPeriod(o.createdAt));
  const totalRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const averageOrderValue = validOrders.length > 0 ? totalRevenue / validOrders.length : 0;

  const repeatCustomers = customers.filter((c) => (c.ordersCount || 0) > 1).length;
  const retentionRate = customers.length > 0 ? Math.round((repeatCustomers / customers.length) * 1000) / 10 : 0;

  const mobileMoneyOrders = validOrders.filter(
    (o) => o.paymentMethod === 'moncash' || o.paymentMethod === 'natcash'
  ).length;
  const mobileMoneyShare =
    validOrders.length > 0 ? Math.round((mobileMoneyOrders / validOrders.length) * 1000) / 10 : 0;

  const pricedProducts = products.filter((p) => p.price > 0 && p.cost != null && p.cost > 0);
  const avgMargin =
    pricedProducts.length > 0
      ? Math.round(
          (pricedProducts.reduce((sum, p) => sum + ((p.price - (p.cost || 0)) / p.price) * 100, 0) /
            pricedProducts.length) *
            10
        ) / 10
      : null;

  const webOrders = validOrders.filter((o) => o.source === 'website').length;
  const posOrders = validOrders.filter((o) => o.source === 'pos').length;
  const totalSources = webOrders + posOrders;

  const channelData = [
    { name: 'Site Web E-commerce', value: totalSources > 0 ? Math.round((webOrders / totalSources) * 100) : 0, color: '#0c87eb', sideColor: '#075a9e', orders: webOrders },
    { name: 'Caisse Point de Vente (POS)', value: totalSources > 0 ? Math.round((posOrders / totalSources) * 100) : 0, color: '#10b981', sideColor: '#087652', orders: posOrders },
  ];

  const activeChannelData = channelData.filter((channel) => channel.orders > 0);

  const outOfStockProducts = products.filter((product) => product.stock <= 0);
  const lowStockProducts = products.filter((product) => product.stock > 0 && product.stock <= product.minStockAlert);
  const topProducts = [...products].sort((a, b) => (b.totalSold || 0) - (a.totalSold || 0)).slice(0, 4);

  const communeTotals = new Map<string, number>();
  for (const o of validOrders) {
    const location = locations.find((item) => item.id === o.locationId);
    const c = location?.name || o.deliveryCommune || business.commune || 'Non spécifié';
    communeTotals.set(c, (communeTotals.get(c) || 0) + (o.total || 0));
  }
  const salesByCommune =
    communeTotals.size > 0
      ? Array.from(communeTotals.entries()).map(([name, sales]) => ({ name, sales }))
      : [{ name: business.commune || 'Boutique', sales: 0 }];

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Analytique & Décisionnel (BI)
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Analyse approfondie de la rentabilité, fidélisation client et ventilation géographique de vos ventes.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <Activity className="h-4 w-4 text-[#00209F]" />
            Données en temps réel
          </div>
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            <CalendarDays className="h-4 w-4 text-[#00209F]" />
            <span className="sr-only">Période d’analyse</span>
            <select value={analysisPeriod} onChange={(event) => setAnalysisPeriod(event.target.value as typeof analysisPeriod)} className="bg-transparent outline-none">
              <option value="all">Toutes les périodes</option>
              <option value="today">Aujourd’hui</option>
              <option value="week">7 derniers jours</option>
              <option value="month">Ce mois-ci</option>
              <option value="quarter">Ce trimestre</option>
              <option value="year">Cette année</option>
            </select>
          </label>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="absolute right-4 top-4 rounded-xl bg-blue-50 p-2 text-[#00209F] dark:bg-blue-950/40"><ShoppingCart className="h-4 w-4" /></div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Panier moyen</span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {formatMoney(averageOrderValue)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {validOrders.length > 0 ? formatMoney(totalRevenue) + ' de ventes ÷ ' + validOrders.length + ' commandes validées' : 'Aucune commande validée pour le moment'}
          </p>
        </div>

        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="absolute right-4 top-4 rounded-xl bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/40"><Users className="h-4 w-4" /></div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Taux de clients récurrents</span>
          <h3 className="text-2xl font-extrabold text-blue-600 mt-1">
            {retentionRate} %
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{repeatCustomers} client(s) ayant fait plusieurs achats sur {customers.length} client(s) enregistré(s)</p>
        </div>

        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="absolute right-4 top-4 rounded-xl bg-rose-50 p-2 text-rose-600 dark:bg-rose-950/40"><DollarSign className="h-4 w-4" /></div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Part MonCash / NatCash</span>
          <h3 className="text-2xl font-extrabold text-rose-600 mt-1">
            {mobileMoneyShare} %
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{validOrders.length > 0 ? mobileMoneyOrders + ' sur ' + validOrders.length + ' commandes payées par MonCash ou NatCash' : 'Aucune commande enregistrée'}</p>
        </div>

        <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="absolute right-4 top-4 rounded-xl bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-950/40"><TrendingUp className="h-4 w-4" /></div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Marge Brute Moyenne</span>
          <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">
            {avgMargin === null ? '—' : avgMargin + ' %'}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{pricedProducts.length > 0 ? 'Marge moyenne sur ' + pricedProducts.length + ' produit(s) avec coût renseigné' : 'Saisissez le coût du produit pour calculer la marge'}</p>
        </div>
      </div>

      {/* 2-Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Haitian Communes */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Ventes par succursale</h3>
            <p className="text-xs text-slate-400">Chiffre d’affaires cumulé par point de vente</p>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByCommune} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} interval={0} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(value) => `$${value}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  formatter={(v: any) => [formatMoney(Number(v)), 'Ventes']}
                />
                <Bar dataKey="sales" fill="#2563eb" radius={[7, 7, 0, 0]} barSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Breakdown */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Ventilation par Canal de Vente</h3>
            <p className="text-xs text-slate-400">Part des commandes enregistrées par canal de vente</p>
          </div>

          {totalSources > 0 ? (
            <>
              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={activeChannelData} cx="50%" cy="50%" innerRadius={54} outerRadius={84} paddingAngle={activeChannelData.length > 1 ? 3 : 0} dataKey="value" stroke="#fff" strokeWidth={3} isAnimationActive={false}>
                      {activeChannelData.map((entry, index) => <Cell key={`top-${index}`} fill={entry.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {channelData.map((channel) => (
                  <div key={channel.name} className="flex items-center gap-3 rounded-xl bg-slate-50 px-3.5 py-3 dark:bg-slate-800/70">
                    <span className="h-3 w-3 shrink-0 rounded-full ring-4 ring-white dark:ring-slate-700" style={{ backgroundColor: channel.color }} />
                    <span className="min-w-0 flex-1">{channel.name}</span>
                    <span className="shrink-0 text-right font-bold text-slate-900 dark:text-slate-100">{channel.value}% <span className="font-normal text-slate-500">· {channel.orders} commande(s)</span></span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex h-64 items-center justify-center text-center text-sm text-slate-500">
              Aucune commande attribuée à un canal de vente pour le moment.
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Produits les plus performants</h3>
              <p className="text-xs text-slate-400">Classement selon les unités vendues</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {topProducts.length ? topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-500 dark:bg-slate-800">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{product.name}</p>
                  <p className="text-xs text-slate-400">{product.stock} en stock</p>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{product.totalSold || 0} vendu(s)</span>
              </div>
            )) : <p className="text-sm text-slate-500">Aucun produit enregistré.</p>}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">État du stock</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-rose-50 px-4 py-3 dark:bg-rose-950/30">
              <span className="text-sm text-rose-700 dark:text-rose-300">En rupture</span>
              <span className="font-bold text-rose-700 dark:text-rose-300">{outOfStockProducts.length}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-3 dark:bg-amber-950/30">
              <span className="text-sm text-amber-700 dark:text-amber-300">Stock faible</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{lowStockProducts.length}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3 dark:bg-blue-950/30">
              <span className="text-sm text-blue-700 dark:text-blue-300">Produits au total</span>
              <span className="font-bold text-blue-700 dark:text-blue-300">{products.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
