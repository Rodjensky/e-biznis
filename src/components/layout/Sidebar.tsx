'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useBusiness, NavigationTab } from '../../context/BusinessContext';
import {
  Globe,
  LayoutDashboard,
  ReceiptText,
  Package,
  Tags,
  Warehouse,
  ClipboardCheck,
  ContactRound,
  ChartNoAxesCombined,
  UserRoundCog,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  Check,
  X,
  Store,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    canAccessTab,
    business,
    websiteConfig,
    currentUser,
    updateBusiness,
    isSidebarOpen,
    setIsSidebarOpen,
    products,
    orders,
    appMode,
    setAppMode,
    formatMoney
  } = useBusiness();

  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  useEffect(() => {
    setIsSidebarOpen(!(appMode === 'business' && activeTab === 'website'));
  }, [activeTab, appMode, setIsSidebarOpen]);

  const pendingOrdersCount = orders.filter((o) => o.status === 'pending' || o.status === 'preparing').length;
  const lowStockCount = products.filter((p) => p.stock <= p.minStockAlert).length;

  const currentPlan = business.plan || 'standard';
  const isPremium = currentPlan === 'premium' || currentPlan === 'enterprise';

  type SidebarMenuItem = {
    id: NavigationTab;
    label: string;
    icon: React.ElementType;
    badge?: number | string;
    badgeColor?: string;
    section?: 'core' | 'premium';
  };

  // Standard Plan ($40): POS + Website + Operations + Team (No duplicates, no AI/Multi-Store/Score)
  const standardMenuItems: SidebarMenuItem[] = [
    { id: 'website', label: 'Site Web', icon: Globe, badge: websiteConfig.published ? undefined : 'M', badgeColor: 'bg-amber-400 text-slate-950', section: 'core' },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'core' },
    { id: 'pos', label: 'Ventes (POS)', icon: ReceiptText, section: 'core' },
    { id: 'orders', label: 'Commandes', icon: ClipboardCheck, badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined, badgeColor: 'bg-amber-500', section: 'core' },
    { id: 'products', label: 'Produits', icon: Package, section: 'core' },
    { id: 'categories', label: 'Catégories', icon: Tags, section: 'core' },
    { id: 'inventory', label: 'Stock & Inventaire', icon: Warehouse, badge: lowStockCount > 0 ? `!${lowStockCount}` : undefined, section: 'core' },
    { id: 'analytics', label: 'Rapports', icon: ChartNoAxesCombined, section: 'core' },
    { id: 'customers', label: 'Clients (Customers)', icon: ContactRound, section: 'core' },
    { id: 'employees', label: 'Équipe (Staff)', icon: UserRoundCog, section: 'core' },
    { id: 'multi-store', label: 'Succursales', icon: Store, section: 'core' },
    { id: 'settings', label: 'Paramètres (Admin)', icon: Settings, section: 'core' },
  ];

  // Exclusive Premium ($70) Modules: Multi-Store ERP & Community Score
  const premiumExclusiveItems: SidebarMenuItem[] = [
    { id: 'community-score', label: 'Score Communautaire', icon: Award, badge: business.communityScore || 0, badgeColor: 'bg-amber-500 text-slate-950', section: 'premium' },
  ];

  // Specific menu for Basic Plan ($20) without POS: Website, E-Commerce Products, Customers & Admin/Settings
  const basicMenuItems: SidebarMenuItem[] = [
    { id: 'website', label: 'Site Web', icon: Globe, section: 'core' },
    { id: 'products', label: 'Produits', icon: Package, section: 'core' },
    { id: 'categories', label: 'Catégories', icon: Tags, section: 'core' },
    { id: 'customers', label: 'Clients (Customers)', icon: ContactRound, section: 'core' },
    { id: 'settings', label: 'Paramètres (Admin)', icon: Settings, section: 'core' },
  ];

  const menuItems =
    currentPlan === 'basic'
      ? basicMenuItems
      : isPremium
      ? [...standardMenuItems, ...premiumExclusiveItems]
      : standardMenuItems;
  const visibleMenuItems = menuItems.filter((item) => canAccessTab(item.id));

  const plansList = [
    {
      id: 'basic' as const,
      name: 'Basic',
      price: 20,
      period: '/mois',
      desc: 'Site Web, Clients & Admin (Sans POS ni Dashboard)',
      features: ['Site Web E-commerce sous .ebiznis.ht', 'Gestion des Clients (CRM)', 'Paramètres & Espace Admin', 'Paiements MonCash / NatCash'],
      color: 'border-zinc-700',
    },
    {
      id: 'standard' as const,
      name: 'Standard',
      price: 40,
      period: '/mois',
      isPopular: true,
      desc: 'Site Web + Caisse POS complète + Dashboard',
      features: ['Tout le plan Basic inclus', 'Point de Vente (POS) Caisse Tactile', 'Tableau de bord & Ventes en direct', 'Gestion Équipe (Staff) & Multi-caisses'],
      color: 'border-amber-500 ring-2 ring-amber-500/50',
    },
    {
      id: 'premium' as const,
      name: 'Premium',
      price: 70,
      period: '/mois',
      desc: 'Croissance & Multi-sites ERP',
      features: ['Tout le plan Standard inclus', 'Jusqu’à 4 succursales', 'CRM avancé', 'Export comptable & Audit'],
      color: 'border-purple-500',
    },
  ];

  const handleSwitchPlan = (newPlan: 'basic' | 'standard' | 'premium' | 'enterprise') => {
    updateBusiness({ plan: newPlan });
    if (newPlan === 'basic' && activeTab === 'dashboard') {
      setActiveTab('website');
    }
    setIsPlanModalOpen(false);
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (e) {}
  };

  return (
    <>
      <aside
        className={`relative flex flex-col bg-[#070e24] text-slate-200 border-r border-[#152347] transition-all duration-300 z-30 select-none shadow-2xl ${
          isSidebarOpen ? 'w-64 min-w-[16rem]' : 'w-20 min-w-[5rem]'
        }`}
      >
        {/* Top Brand Header: Business Logo & Name */}
        <div
          className={`h-16 flex items-center border-b border-[#152347] bg-[#04091a] ${
            isSidebarOpen ? 'justify-between px-4' : 'justify-center px-2 relative'
          }`}
        >
          <div
            className="flex items-center gap-2.5 cursor-pointer group min-w-0 flex-1 mr-2"
            onClick={() => {
              setAppMode('business');
              setActiveTab(business.plan === 'basic' ? 'website' : 'dashboard');
            }}
          >
            {/* Logo of the Enterprise with universal white background for maximum contrast on any logo color */}
            <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 p-0.5 overflow-hidden flex items-center justify-center flex-shrink-0 shadow-md">
              {business.logo ? (
                <img
                  src={business.logo}
                  alt={business.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                    const parent = (e.target as HTMLElement).parentElement;
                    if (parent) {
                      const fallback = parent.querySelector('.fallback-initials');
                      if (fallback) fallback.classList.remove('hidden');
                    }
                  }}
                />
              ) : null}
              <span className={`font-black text-slate-900 text-xs uppercase select-none ${business.logo ? 'hidden fallback-initials' : ''}`}>
                {business.name.slice(0, 2).toUpperCase() || 'EB'}
              </span>
            </div>

            {isSidebarOpen && (
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-extrabold text-sm text-white tracking-tight truncate" title={business.name}>
                  {business.name || 'Mon Entreprise'}
                </span>
                <span className="text-[10px] text-slate-400 tracking-wider uppercase font-bold truncate">
                  {business.category || 'Système Commercial'}
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            className={`p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#132042] transition-colors flex items-center justify-center flex-shrink-0 ${
              !isSidebarOpen ? 'absolute -right-3 top-5 bg-[#0b1636] border border-[#1e3366] shadow-md rounded-full p-1 z-20' : ''
            }`}
            title={isSidebarOpen ? 'Réduire la barre latérale' : 'Agrandir la barre latérale'}
          >
            {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-3.5 h-3.5 text-white" />}
          </button>
        </div>

        {/* Navigation Items List */}
        <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1 custom-scrollbar">
          {visibleMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = appMode === 'business' && activeTab === item.id;
            return (
              <React.Fragment key={item.id}>
                <button
                  onClick={() => {
                    setAppMode('business');
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-150 relative group border border-transparent ${
                    isActive
                      ? 'bg-[#1e293b] text-white shadow-sm border-[#334155] font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/10 font-semibold'
                  } ${!isSidebarOpen ? 'justify-center px-0' : ''}`}
                  title={!isSidebarOpen ? item.label : undefined}
                >
                  <Icon
                    className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${
                      isActive
                        ? 'text-white'
                        : item.section === 'premium'
                        ? 'text-purple-400 group-hover:text-purple-300'
                        : 'text-slate-400 group-hover:text-white'
                    }`}
                  />

                  {isSidebarOpen && (
                    <span className="flex-1 text-left truncate">
                      {item.label}
                    </span>
                  )}

                  {isSidebarOpen && item.badge !== undefined && (
                    <span
                      title={item.id === 'website' && !websiteConfig.published ? 'Modifications non publiées' : undefined}
                      className={`text-[10px] font-black ${
                        item.id === 'inventory'
                          ? 'text-red-400'
                          : `px-1 py-0.5 rounded-full ${item.id === 'website' && !websiteConfig.published
                          ? 'bg-transparent text-amber-400'
                          : isActive
                          ? 'bg-slate-900 text-white'
                          : item.badgeColor || 'bg-[#0d1a3d] text-blue-200 border border-[#1d3875]'}`
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom Profile Bar */}
        <div className="p-3 border-t border-[#152347] bg-[#04091a]">
          <div
            className={`flex items-center gap-3 p-2 rounded-xl bg-[#0b1636] border border-[#162750] ${
              !isSidebarOpen ? 'justify-center p-1.5' : ''
            }`}
          >
            {/* User Initial Avatar */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1d4ed8] to-[#0f2868] border border-[#3b82f6]/30 text-white font-black text-sm flex items-center justify-center flex-shrink-0 shadow-sm">
              {(currentUser?.name || business.name || 'E').charAt(0).toUpperCase()}
            </div>

            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs text-white truncate">
                  {currentUser?.name || business.name || 'Mon Entreprise'}
                </div>
                <div className="text-[10px] font-black text-amber-400 tracking-wider uppercase truncate">
                  {currentUser?.role === 'owner' ? 'PROPRIÉTAIRE' : (currentUser?.role || 'ADMIN').toUpperCase()} • {(business.plan || 'standard').toUpperCase()}
                </div>
              </div>
            )}

            {isSidebarOpen && (
              <button
                onClick={() => {
                  if (confirm('Voulez-vous vous déconnecter ?')) {
                    window.location.reload();
                  }
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-[#132042] transition-colors"
                title="Déconnexion"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* QUICK PLAN SWITCHER MODAL */}
      {isPlanModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in"
          onClick={() => setIsPlanModalOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 md:p-8 space-y-6 overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Changer de Forfait pour</span>
                  <span className="text-[#D21034]">{business.name}</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Passez instantanément d'un plan à un autre pour débloquer les fonctionnalités souhaitées.
                </p>
              </div>
              <button
                onClick={() => setIsPlanModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 3 Plan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {plansList.map((plan) => {
                const isCurrent = currentPlan === plan.id;

                return (
                  <div
                    key={plan.id}
                    className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
                      isCurrent
                        ? 'border-[#D21034] ring-2 ring-[#D21034]/30 bg-red-50/20 shadow-md'
                        : 'border-slate-200 hover:border-slate-300 hover:shadow-md bg-white'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-sm text-slate-900 uppercase">
                          {plan.name}
                        </span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full bg-[#D21034] text-white text-[9px] font-bold uppercase">
                            Actif
                          </span>
                        )}
                        {plan.isPopular && !isCurrent && (
                          <span className="px-2 py-0.5 rounded-full bg-red-100 text-[#D21034] text-[9px] font-bold uppercase">
                            Recommandé
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="text-2xl font-black text-slate-900">
                          {formatMoney(plan.price)}
                        </div>
                        <p className="text-[11px] text-slate-400">{plan.period}</p>
                      </div>

                      <p className="text-[11px] text-slate-500">{plan.desc}</p>

                      <div className="space-y-1.5 pt-2 border-t border-slate-100 text-[11px]">
                        {plan.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-slate-600">
                            <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span className="leading-tight">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5">
                      {isCurrent ? (
                        <div className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-500 font-bold text-xs text-center">
                          Forfait Actuel
                        </div>
                      ) : (
                        <button
                          onClick={() => handleSwitchPlan(plan.id)}
                          className="w-full py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 active:scale-95"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Basculer sur ce Plan</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
              <span className="text-slate-500">
                Paiement direct en Gourdes (HTG) via MonCash ou NatCash à 135 HTG / 1$.
              </span>
              <button
                onClick={() => {
                  setIsPlanModalOpen(false);
                  setActiveTab('subscription');
                }}
                className="font-bold text-[#00209F] hover:underline"
              >
                Voir la page complète d'Abonnement →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

