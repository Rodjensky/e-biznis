'use client';

import React from 'react';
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
  Cell
} from 'recharts';

export const AnalyticsDashboard: React.FC = () => {
  const { formatMoney, products, orders, customers, business } = useBusiness();

  const validOrders = orders.filter((o) => o.status !== 'cancelled');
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

  const communeTotals = new Map<string, number>();
  for (const o of validOrders) {
    const c = o.deliveryCommune || business.commune || 'Non spécifié';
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
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Panier moyen</span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {formatMoney(averageOrderValue)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {validOrders.length > 0 ? formatMoney(totalRevenue) + ' de ventes ÷ ' + validOrders.length + ' commandes validées' : 'Aucune commande validée pour le moment'}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Taux de clients récurrents</span>
          <h3 className="text-2xl font-extrabold text-blue-600 mt-1">
            {retentionRate} %
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{repeatCustomers} client(s) ayant fait plusieurs achats sur {customers.length} client(s) enregistré(s)</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Part MonCash / NatCash</span>
          <h3 className="text-2xl font-extrabold text-rose-600 mt-1">
            {mobileMoneyShare} %
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{validOrders.length > 0 ? mobileMoneyOrders + ' sur ' + validOrders.length + ' commandes payées par MonCash ou NatCash' : 'Aucune commande enregistrée'}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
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
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Répartition par Zone Géographique</h3>
            <p className="text-xs text-slate-400">Volume de vente cumulé par commune ($ USD)</p>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByCommune} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  formatter={(v: any) => [formatMoney(Number(v)), 'Ventes']}
                />
                <Bar dataKey="sales" fill="#0c87eb" radius={[6, 6, 0, 0]} />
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
                    <Pie data={activeChannelData} cx="50%" cy="56%" outerRadius={82} paddingAngle={activeChannelData.length > 1 ? 2 : 0} dataKey="value" isAnimationActive={false}>
                      {activeChannelData.map((entry, index) => <Cell key={`side-${index}`} fill={entry.sideColor} stroke="none" />)}
                    </Pie>
                    <Pie data={activeChannelData} cx="50%" cy="46%" outerRadius={82} paddingAngle={activeChannelData.length > 1 ? 2 : 0} dataKey="value" stroke={activeChannelData.length > 1 ? '#fff' : 'none'} strokeWidth={2} isAnimationActive={false}>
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
    </div>
  );
};
