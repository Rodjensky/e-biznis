'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  DollarSign,
  ShoppingCart,
  Users,
  Star,
  Boxes,
  TrendingUp,
  Globe,
  AlertTriangle,
  ArrowUpRight,
  Plus,
  Store,
  ChevronRight,
  Eye,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  Bot,
  Lock
} from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

export const DashboardOverview: React.FC = () => {
  const {
    business,
    products,
    orders,
    customers,
    formatMoney,
    setActiveTab,
    locationFilterId
  } = useBusiness();

  const [metricView, setMetricView] = useState<'revenue' | 'orders'>('revenue');

  const dashboardOrders = locationFilterId === 'all'
    ? orders
    : orders.filter((order) => order.locationId === locationFilterId);

  // Calculate actual dynamic metrics
  const totalRevenue = dashboardOrders.reduce((sum, o) => sum + (o.status !== 'cancelled' ? o.total : 0), 0);
  const totalOrdersCount = dashboardOrders.length;
  const locationCustomerPhones = new Set(dashboardOrders.map((order) => order.customerPhone).filter(Boolean));
  const totalCustomersCount = locationFilterId === 'all'
    ? customers.length
    : customers.filter((customer) => locationCustomerPhones.has(customer.phone)).length;
  const communityScore = business.communityScore ?? 0;

  // Plan permissions
  const plan = business.plan || 'standard';
  const isPosAllowed = plan !== 'basic';

  // Real activity for the last seven days (rather than estimated weekly splits).
  const today = new Date();
  const chartData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const dayOrders = dashboardOrders.filter((order) => order.createdAt?.slice(0, 10) === dateKey);
    return {
      time: new Intl.DateTimeFormat('fr-FR', { weekday: 'short' }).format(date).replace('.', ''),
      dateLabel: date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }),
      revenue: dayOrders.reduce((sum, order) => sum + (order.status !== 'cancelled' ? order.total : 0), 0),
      orders: dayOrders.filter((order) => order.status !== 'cancelled').length,
    };
  });
  const weeklyTotal = chartData.reduce((sum, day) => sum + day[metricView], 0);
  const hasActivity = chartData.some(day => day[metricView] !== 0);
  const formatMetric = (value: number) => metricView === 'revenue' ? formatMoney(value) : String(value);
  const isFreshBusiness = dashboardOrders.length === 0;

  // KPIs
  const totalInventoryValue = products.reduce((sum, p) => sum + p.cost * p.stock, 0);
  const lowStockProducts = products.filter((p) => p.stock <= p.minStockAlert);
  const topSellers = [...products].sort((a, b) => b.totalSold - a.totalSold).slice(0, 4);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fade-in max-w-7xl mx-auto font-sans">
      {/* Top Greeting & Plan Context */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Bonjour, {business.name}
            </h1>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            {locationFilterId === 'all'
              ? "Vue d'ensemble des performances de toutes les succursales"
              : 'Performances de la succursale sélectionnée'}
          </p>
        </div>

        {/* Quick Action Bar with Plan Permissions */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* POS Button */}
          {isPosAllowed ? (
            <button
              onClick={() => setActiveTab('pos')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Store className="w-4 h-4" />
              Vente Caisse POS
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('subscription')}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold border border-slate-200 hover:text-slate-700"
              title="Disponible à partir du forfait Standard ($40/mois)"
            >
              <Lock className="w-3.5 h-3.5" />
              POS (Plan Standard)
            </button>
          )}

          {/* Add Product Button */}
          <button
            onClick={() => setActiveTab('products')}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-all border border-slate-200 shadow-xs"
          >
            <Plus className="w-4 h-4 text-[#D21034]" />
            Ajouter Produit
          </button>
        </div>
      </div>

      {/* KPI Cards Grid — ALL AT ZERO FOR NEW BUSINESS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Chiffre d'affaires</span>
            <DollarSign className="w-5 h-5 text-slate-900" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {formatMoney(totalRevenue)}
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-slate-400">
              <span>{isFreshBusiness ? 'En attente de premières ventes' : '+100%'}</span>
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Commandes Totales</span>
            <ShoppingCart className="w-5 h-5 text-slate-900" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {totalOrdersCount}
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-slate-400">
              <span>MonCash & NatCash connectés</span>
            </div>
          </div>
        </div>

        {/* Customers */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clients Enregistrés</span>
            <Users className="w-5 h-5 text-slate-900" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {totalCustomersCount}
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-slate-400">
              <span>Base CRM & carnet d'adresses</span>
            </div>
          </div>
        </div>

        {/* Community Score */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Community Score</span>
            <ShieldCheck className="w-5 h-5 text-slate-900" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {communityScore} <span className="text-xs font-bold text-slate-400">/ 1000</span>
            </h3>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-slate-500">
              <Star className="w-3.5 h-3.5 fill-slate-900 text-slate-900" />
              <span>Nouveau Profil Certifié</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts & Activity Area */}
      <div className="grid grid-cols-1 gap-6">
        {/* Sales Trends Chart */}
        <section aria-label="Évolution des ventes" className="min-w-0 rounded-2xl bg-white p-4 sm:p-6 ring-1 ring-slate-200 shadow-sm space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">Évolution des ventes</h3>
              <p className="mt-1 text-xs text-slate-600">Site web · Caisse POS · Marketplace</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                <button
                  aria-pressed={metricView === 'revenue'}
                  onClick={() => setMetricView('revenue')}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    metricView === 'revenue' ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Chiffre d’affaires
                </button>
                <button
                  aria-pressed={metricView === 'orders'}
                  onClick={() => setMetricView('orders')}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    metricView === 'orders' ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Commandes
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <strong aria-live="polite" className="text-2xl tracking-tight tabular-nums text-slate-900">{formatMetric(weeklyTotal)}</strong>
            <span className="text-xs font-medium text-slate-600">7 derniers jours · {chartData[0].dateLabel} – {chartData[6].dateLabel}</span>
          </div>
          {!hasActivity ? (
            <div className="rounded-xl bg-slate-50 px-3 py-5 text-center">
              <p className="text-sm font-medium text-slate-700">
                {metricView === 'revenue' ? 'Aucun chiffre d’affaires sur cette période' : 'Aucune commande sur cette période'}
              </p>
              <div className="mt-5 grid grid-cols-7 gap-2 text-xs text-slate-600">
                {chartData.map(day => (
                  <div key={day.time} className="space-y-2">
                    <div className="h-1 rounded-full bg-slate-200" />
                    <div>{day.time}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barCategoryGap="35%">
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e8eef7" />
                <XAxis dataKey="time" stroke="#475569" fontSize={11} tickMargin={8} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#475569"
                  allowDecimals={metricView === 'revenue'}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={metricView === 'revenue' ? 86 : 48}
                  tickFormatter={formatMetric}
                />
                <Tooltip
                  cursor={{ fill: '#eff6ff', radius: 8 }}
                  labelFormatter={(label, items) => `${label} ${items[0]?.payload.dateLabel ?? ''}`}
                  formatter={(val) => [formatMetric(Number(val)), metricView === 'revenue' ? 'Chiffre d’affaires' : 'Commandes']}
                  contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: 12, fontSize: 12, padding: '10px 14px' }}
                  labelStyle={{ color: '#cbd5e1', textTransform: 'capitalize' }}
                  itemStyle={{ color: '#fff', fontWeight: 600, paddingBottom: 0 }}
                />
                <Bar dataKey={metricView} radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {chartData.map((entry, index) => (
                    <Cell key={entry.time} fill={index === 6 ? '#1d4ed8' : '#6085ed'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          )}
        </section>

      </div>
    </div>
  );
};

